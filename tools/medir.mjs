// Mede o jogo no Edge sem janela e grava um JSON.
// Uso: node tools/medir.mjs <saida.json> [pasta-do-jogo]
// Outro navegador Chromium: defina a variável NAVEGADOR com o caminho do executável.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [saida, pasta = '.'] = process.argv.slice(2);
if (!saida) { console.error('Informe o arquivo de saída.'); process.exit(1); }
const raiz = path.resolve(pasta);
const NAVEGADOR = process.env.NAVEGADOR || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const QUADROS = 60;
const TIPOS = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png' };
const espera = ms => new Promise(r => setTimeout(r, ms));

const rede = { requisicoes: 0, bytes: 0 };
const servidor = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  const arquivo = path.join(raiz, url === '/' ? 'index.html' : url);
  if (!arquivo.startsWith(raiz + path.sep) || !fs.existsSync(arquivo)) { res.writeHead(404); res.end(); return; }
  const corpo = fs.readFileSync(arquivo);
  rede.requisicoes++; rede.bytes += corpo.length;
  res.writeHead(200, { 'content-type': TIPOS[path.extname(arquivo)] || 'application/octet-stream' });
  res.end(corpo);
});
await new Promise(r => servidor.listen(0, '127.0.0.1', r));

const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'eclesia-'));
const navegador = spawn(NAVEGADOR, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', '--enable-precise-memory-info', 'about:blank']);
const arquivoPorta = path.join(perfil, 'DevToolsActivePort');
while (!fs.existsSync(arquivoPorta)) await espera(100);
await espera(200);
const porta = fs.readFileSync(arquivoPorta, 'utf8').split('\n')[0];
const abas = await (await fetch(`http://127.0.0.1:${porta}/json`)).json();
const ws = new WebSocket(abas.find(a => a.type === 'page').webSocketDebuggerUrl);
await new Promise(r => { ws.onopen = r; });
let id = 0; const pendentes = {}; const erros = [];
ws.onmessage = e => {
  const m = JSON.parse(e.data);
  if (m.id) pendentes[m.id](m);
  else if (m.method === 'Runtime.exceptionThrown') erros.push(m.params.exceptionDetails.exception?.description?.split('\n')[0]);
};
const cmd = (method, params = {}) => new Promise(r => { pendentes[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const rodar = async codigo => {
  const { result } = await cmd('Runtime.evaluate', { expression: `(async()=>{${codigo}})()`, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception.description);
  return result.result.value;
};

await cmd('Runtime.enable'); await cmd('Page.enable');
await cmd('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await cmd('Page.navigate', { url: `http://127.0.0.1:${servidor.address().port}/` });
await espera(2500);
const carga = await rodar(`return Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)`);
const cargaRede = { ...rede };

const regioes = await rodar(`
  window.G = (await import('/js/game.js')).GAME;
  const { REGIONS } = await import('/js/data/regions.js');
  G.sfx.muted = true; G.startGame('guerreiro', true); G.loop = () => {}; G.cheats.hp = true;
  const css = document.createElement('style'); css.textContent = '.overlay{display:none!important}'; document.head.append(css);
  const proto = CanvasRenderingContext2D.prototype, nomes = ['fill', 'stroke', 'fillRect', 'strokeRect', 'fillText', 'strokeText', 'drawImage'];
  const r1 = v => +v.toFixed(1), pos = (v, k) => r1(v.sort((a, b) => a - b)[Math.floor((v.length - 1) * k)]);
  const saida = [];
  for (const r of REGIONS) {
    const p = G.player; p.x = (r.x + r.w / 2) * 32; p.y = (r.y + r.h / 2) * 32;
    G.cam.x = p.x - G.cw / 2; G.cam.y = p.y - G.ch / 2;
    for (let i = 0; i < 60; i++) { G.state = 'play'; G.update(1 / 60); }
    G.state = 'play'; G.render();
    const logica = [], desenho = [], quadro = []; let antes = 0;
    for (let i = 0; i < ${QUADROS}; i++) {
      const ts = await new Promise(requestAnimationFrame);
      if (antes) quadro.push(ts - antes); antes = ts;
      let t = performance.now(); G.time += 1 / 60; G.state = 'play'; G.update(1 / 60); G.state = 'play'; logica.push(performance.now() - t);
      t = performance.now(); G.render(); desenho.push(performance.now() - t);
    }
    let n = 0; const orig = {};
    for (const k of nomes) { orig[k] = proto[k]; proto[k] = function (...a) { n++; return orig[k].apply(this, a); }; }
    G.render(); for (const k of nomes) proto[k] = orig[k];
    const q = pos(quadro, 0.5);
    saida.push({ regiao: r.name, fps: r1(1000 / q), quadroMs: q, quadroP95Ms: pos(quadro, 0.95), logicaMs: pos(logica, 0.5), desenhoMs: pos(desenho, 0.5), desenhosPorQuadro: n, monstros: G.monsters.length });
  }
  return saida;`);
const memoria = await rodar(`let px = 0; for (const c of G.world.chunks.values()) if (c.image) px += c.image.width * c.image.height;
  return { heapMB: +(performance.memory.usedJSHeapSize / 1048576).toFixed(1), imagensCenarioMB: +(px * 4 / 1048576).toFixed(1) }`);
const conteudo = await rodar(`const d = async f => import('/js/data/' + f + '.js'); const n = o => Object.keys(o).length;
  const { SUBCLASSES } = await d('classes'), { MONSTERS } = await d('monsters'), { REGIONS } = await d('regions');
  return { classes: n(SUBCLASSES), monstros: n(MONSTERS), chefes: Object.values(MONSTERS).filter(m => m.boss).length, regioes: REGIONS.length,
    regioesComMonstroInexistente: REGIONS.filter(r => r.monsters.some(m => !MONSTERS[m[0]])).length,
    bencaos: n((await d('blessings')).BLESSINGS), reliquias: n((await d('relics')).RELICS), habilidadesExtras: (await d('skills')).EXTRA_SKILLS.length };`);

const arquivosJs = fs.readdirSync(path.join(raiz, 'js'), { recursive: true }).filter(f => f.endsWith('.js'))
  .map(f => ({ arquivo: 'js/' + f.replaceAll('\\', '/'), linhas: fs.readFileSync(path.join(raiz, 'js', f), 'utf8').trimEnd().split('\n').length }))
  .sort((a, b) => b.linhas - a.linhas);
const media = k => +(regioes.reduce((s, r) => s + r[k], 0) / regioes.length).toFixed(1);
const dados = {
  data: new Date().toISOString().slice(0, 10), tela: '1920x1080', quadrosPorRegiao: QUADROS,
  media: Object.fromEntries(['fps', 'quadroMs', 'quadroP95Ms', 'logicaMs', 'desenhoMs', 'desenhosPorQuadro'].map(k => [k, media(k)])),
  piorRegiaoFps: regioes.reduce((a, b) => (b.fps < a.fps ? b : a)).fps,
  carga: { ms: carga, requisicoes: cargaRede.requisicoes, kB: Math.round(cargaRede.bytes / 1024) },
  memoria, codigo: { arquivos: arquivosJs.length, linhas: arquivosJs.reduce((s, a) => s + a.linhas, 0), acimaDe500Linhas: arquivosJs.filter(a => a.linhas > 500).length, maiores: arquivosJs.slice(0, 5) },
  conteudo, erros, regioes
};
fs.writeFileSync(saida, JSON.stringify(dados, null, 2) + '\n');
console.log(JSON.stringify({ ...dados, regioes: undefined }, null, 1));
await cmd('Browser.close'); servidor.close(); await espera(500);
fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
process.exit(0);
