import { TILE } from '../data/constants.js';
import { REGIONS } from '../data/regions.js';
import { SUBCLASSES } from '../data/classes.js';
import { MONSTERS } from '../data/monsters.js';
import { BLESSINGS } from '../data/blessings.js';
import { EXTRA_SKILLS } from '../data/skills.js';
import { GIFTS } from '../data/chests.js';
import { RELICS } from '../data/relics.js';
import { SHOP } from '../data/shop.js';
import { byId } from '../dom.js';

const plain = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const names = table => Object.fromEntries(Object.entries(table).map(([id, v]) => [id, v.name]));

const LISTS = {
  classes: () => names(SUBCLASSES),
  monstros: () => names(MONSTERS),
  bencaos: () => names(BLESSINGS),
  habilidades: () => Object.fromEntries(EXTRA_SKILLS.map(s => [s.id, s.name])),
  reliquias: () => names(RELICS),
  dons: () => names(GIFTS),
  itens: () => names(SHOP),
  regioes: () => Object.fromEntries(REGIONS.map(r => [r.id, r.name]))
};

// Tile livre mais perto do centro da região.
export function freeSpot(world, region) {
  const cx = region.x + (region.w >> 1), cy = region.y + (region.h >> 1), half = 22;
  for (let r = 0; r < Math.max(region.w, region.h); r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = (cx + dx + 0.5) * TILE, y = (cy + dy + 0.5) * TILE;
        if (!world.solidBox({ x: x - half, y: y - half, w: half * 2, h: half * 2 })) return { x, y };
      }
    }
  }
  return null;
}

// Cheats no console do navegador (F12). Cada comando do painel F3 também existe aqui.
export function installCheatConsole(game) {
  const run = line => { game.runCheat(line); return byId('banner').textContent; };
  const needsGame = action => (...args) => (game.player ? action(...args) : 'Inicie o jogo primeiro.');
  const commands = {
    classe: ['classe("bispo")', 'recomeça com outra classe', id => run(`personagem ${id}`)],
    liberaTudo: ['liberaTudo()', 'libera todas as classes (liga e desliga)', () => run('libera_tudo')],
    vidaInfinita: ['vidaInfinita()', 'liga e desliga', () => run('vidainfinita')],
    ouroInfinito: ['ouroInfinito()', 'liga e desliga', () => run('ouroinfinito')],
    fantasma: ['fantasma()', 'atravessa paredes e não morre (liga e desliga)', () => run('fantasma')],
    curar: ['curar()', 'enche a vida', () => run('curar')],
    vida: ['vida(500)', 'muda a vida máxima', n => run(`stats vida ${n}`)],
    forca: ['forca(80)', 'muda a força', n => run(`stats forca ${n}`)],
    int: ['int(80)', 'muda a inteligência', n => run(`stats int ${n}`)],
    vel: ['vel(400)', 'muda a velocidade', n => run(`stats vel ${n}`)],
    ouro: ['ouro(5000)', 'muda o ouro', n => run(`stats ouro ${n}`)],
    dano: ['dano(200)', 'muda o dano da arma', n => run(`stats dano ${n}`)],
    tier: ['tier(8)', 'muda o nível da arma', n => run(`stats tier ${n}`)],
    dar: ['dar("bencao_suprema", 1)', 'dá bênção, habilidade, relíquia ou item', (id, n = 1) => run(`get ${id} x${n}`)],
    monstro: ['monstro("lobo", 3)', 'cria monstros ou chefes perto de você', (id, n = 1) => run(`monstro ${id} x${n}`)],
    matar: ['matar("lobo")', 'mata uma espécie; sem nome, mata todos', (id = '') => run(`matar ${id}`)],
    dom: ['dom("asas_coruja")', 'dá o dom de um baú, com o visual', needsGame(id => {
      if (!Object.hasOwn(GIFTS, id)) return `Dom não encontrado: "${id}". Use cheats.lista("dons").`;
      game.player.receiveGift(id);
      return GIFTS[id].name;
    })],
    papa: ['papa()', 'faz o Papa surgir no mapa', () => run('papa')],
    painel: ['painel()', 'abre o painel de atributos', () => run('stats')],
    nivel: ['nivel(3)', 'muda o Nível de Batalha e abre os portais', needsGame(n => {
      game.addProgression(Number(n) - game.progressLevel);
      return `Nível de Batalha ${game.progressLevel}`;
    })],
    ir: ['ir("floresta")', 'leva você a uma região', needsGame(id => {
      const region = REGIONS.find(r => r.id === id || plain(r.name).includes(plain(id)));
      const spot = region && freeSpot(game.world, region);
      if (!spot) return `Região não encontrada: "${id}". Use cheats.lista("regioes").`;
      game.arrive({ x: spot.x / TILE - 0.5, y: spot.y / TILE - 0.5 });
      return region.name;
    })],
    tudo: ['tudo()', 'liga vida infinita, ouro infinito e todas as classes', () => {
      Object.assign(game.cheats, { hp: true, gold: true, libera_tudo: true });
      game.buildMenu();
      return 'Vida infinita, ouro infinito e classes liberadas.';
    }],
    lista: ['lista("monstros")', `mostra os nomes aceitos: ${Object.keys(LISTS).join(', ')}`, what => {
      if (!LISTS[what]) return `Use uma destas listas: ${Object.keys(LISTS).join(', ')}`;
      console.table(LISTS[what]());
      return undefined;
    }],
    ajuda: ['ajuda()', 'mostra esta tabela', () => {
      console.table(Object.values(commands).map(([use, what]) => ({ comando: `cheats.${use}`, 'o que faz': what })));
      return undefined;
    }]
  };
  window.cheats = Object.fromEntries(Object.entries(commands).map(([name, [, , action]]) => [name, action]));
  console.info('Eclésia: digite cheats.ajuda() para ver os cheats.');
}
