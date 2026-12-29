import { CHUNK, WORLD_W, WORLD_H, WORLD_SEED } from '../data/constants.js';
import { REGIONS } from '../data/regions.js';
import { mulberry32 } from './noise.js';

export const worldLayout = {
  // Desgaste natural dentro da vila: grama ao redor das portas fica "pisada",
  // gerando trilhas de terra que ligam as casas à praça, como se o tráfego
  // constante de NPCs/jogadores tivesse matado a grama nas rotas mais usadas.
  buildTownWear() {
    this.wornTiles = new Set();
    for (let gy = 104; gy <= 148; gy++) {
      for (let gx = 100; gx <= 138; gx++) {
        if (this.townChar(gx, gy) !== 'd') continue;
        // trilha de até 2 tiles ao redor da porta, só sobre grama
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            if (Math.abs(dx) + Math.abs(dy) > 2) continue;
            const nx = gx + dx, ny = gy + dy;
            if (this.townChar(nx, ny) === 'g') this.wornTiles.add(nx + ',' + ny);
          }
        }
      }
    }
  },

  // Grid determinístico do bioma de cada tile. Como os chunks podem cruzar
  // bordas de regiões, o desenho consulta o tile exato (não o chunk) para
  // tintar pedras, árvores e pisos com o ambiente correto — ex.: sem fundo
  // verde em pedras dentro das masmorras.
  buildRegionGrid() {
    this.regionGrid = new Array(WORLD_W * WORLD_H);
    for (let gy = 0; gy < WORLD_H; gy++) {
      for (let gx = 0; gx < WORLD_W; gx++) {
        const r = this.regionAt(gx, gy);
        this.regionGrid[gy * WORLD_W + gx] = r ? r.id : '';
      }
    }
  },

  // --- Caminhos naturais ---
  // Trilhas de terra determinísticas que cruzam o mundo, conduzindo a regiões,
  // portões, selos ou simplesmente sumindo no mato. Sempre orgânicas: curvas,
  // largura irregular e desvios; nunca linhas retas nem corredores guiados.
  buildPaths() {
    this.pathTiles = new Set();
    // Rotas principais: saem dos arredores da vila em direção a regiões/pontos
    // importantes (portões, selos, vilarejos) e se perdem naturalmente no destino.
    const routes = [
      [104, 121, 54, 118],       // vila -> campos de trigo
      [104, 108, 62, 34],        // vila -> selo das catacumbas
      [116, 107, 168, 28],       // vila -> campo do norte
      [132, 107, 170, 56],       // vila -> bosque sagrado
      [134, 121, 202, 70],       // vila -> pântano
      [134, 128, 238, 166],      // vila -> colinas (longa trilha que serpenteia)
      [132, 135, 160, 142],      // vila -> ruínas de Aurelia
      [120, 144, 170, 196],      // vila -> várzea sul
      [107, 143, 50, 178],       // vila -> cemitério
      [120, 108, 72, 58]         // vila -> floresta dos goblins (trilha que some no mato)
    ];
    for (let i = 0; i < routes.length; i++) {
      const r = routes[i];
      // rotas alternadas serpenteiam mais; trilhas principais quase retas
      const wobble = i % 3 === 0 ? 0.55 : 0.3;
      this.walkRoute(r[0], r[1], r[2], r[3], mulberry32(WORLD_SEED * 131 + i * 9931), wobble, 700);
    }
    // Trilhas perdidas: começam perto das rotas e acabam sem destino, como
    // caminhos abandonados ou atalhos que o mundo esqueceu.
    const stubs = [
      [152, 32, 90, 0.5], [192, 122, 70, 0.6], [232, 92, 110, 0.6],
      [92, 92, 80, 0.5], [142, 152, 60, 0.5], [42, 142, 100, 0.7],
      [177, 182, 70, 0.5], [217, 42, 80, 0.6], [252, 40, 60, 0.5]
    ];
    for (let i = 0; i < stubs.length; i++) {
      const s = stubs[i];
      this.walkStub(s[0], s[1], s[2], mulberry32(WORLD_SEED * 283 + i * 1753), s[3]);
    }
  },

  // Caminha de (ax, ay) até (bx, by) com viradas suaves e ruído orgânico,
  // marcando os tiles da trilha como um bloco contínuo de 2-3 tiles de largura.
  walkRoute(ax, ay, bx, by, rnd, wobble, maxSteps) {
    let x = ax, y = ay;
    let cur = Math.atan2(by - ay, bx - ax);
    const maxTurn = 0.14 + wobble * 0.3;
    let steps = 0;
    const mark = (gx, gy, width) => {
      if (gx < 4 || gx >= WORLD_W - 4 || gy < 4 || gy >= WORLD_H - 4) return;
      // Trilha sólida: largura base 2 tiles, aleatoriamente 3
      const w = width || (rnd() < 0.35 ? 3 : 2);
      const halfW = Math.floor(w / 2);
      // Direção perpendicular ao caminho
      const perp = cur + Math.PI / 2;
      for (let i = -halfW; i <= halfW; i++) {
        const ox = Math.round(Math.cos(perp) * i);
        const oy = Math.round(Math.sin(perp) * i);
        this.pathTiles.add((gx + ox) + ',' + (gy + oy));
      }
      // Ocasionalmente alarga em trechos "batidos"
      if (rnd() < 0.12) {
        const extra = rnd() < 0.5 ? -halfW - 1 : halfW + 1;
        const ox = Math.round(Math.cos(perp) * extra);
        const oy = Math.round(Math.sin(perp) * extra);
        this.pathTiles.add((gx + ox) + ',' + (gy + oy));
      }
    };
    while (steps < maxSteps && Math.hypot(bx - x, by - y) > 1.5) {
      steps++;
      const want = Math.atan2(by - y, bx - x);
      let diff = want - cur;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      cur += Math.max(-maxTurn, Math.min(maxTurn, diff));
      cur += (rnd() - 0.5) * wobble * 1.4;
      x += Math.cos(cur);
      y += Math.sin(cur);
      mark(Math.round(x), Math.round(y));
    }
  },

  // Trilha curta sem destino: vagueia por alguns passos e simplesmente termina.
  // Também gera bloco contínuo de 2 tiles de largura.
  walkStub(ax, ay, len, rnd, wobble) {
    let x = ax, y = ay;
    let cur = Math.atan2((rnd() - 0.5) * 2, (rnd() - 0.5) * 2);
    for (let s = 0; s < len; s++) {
      cur += (rnd() - 0.5) * wobble;
      x += Math.cos(cur);
      y += Math.sin(cur);
      if (x >= 4 && x < WORLD_W - 4 && y >= 4 && y < WORLD_H - 4) {
        const gx = Math.round(x), gy = Math.round(y);
        const perp = cur + Math.PI / 2;
        for (let i = -1; i <= 1; i++) {
          const ox = Math.round(Math.cos(perp) * i);
          const oy = Math.round(Math.sin(perp) * i);
          this.pathTiles.add((gx + ox) + ',' + (gy + oy));
        }
      }
    }
  },

  // Só pode virar trilha o que for terreno natural caminhável (capim, plantação
  // ou vegetação que a trilha "limpa" ao passar). Nunca paredes, piso de masmorra
  // ou estrutura.
  canBePath(c) {
    return c === 'g' || c === 'y' || c === 't' || c === 'r';
  },

  // Garante área de luta e acesso a todos os chefes: uma clareira ao redor do chefe
  // e um corredor de 3 tiles do chefe até o ponto de acesso (entrada ou borda da região).
  buildAccess() {
    for (const r of REGIONS) {
      if (!r.boss) continue;
      const bx = r.boss.x, by = r.boss.y;
      const floor = r.decor === 'fort' ? 'z' : (r.decor === 'forest' ? 'g' : 'c');
      const add = (gx, gy) => {
        if (gx < r.x || gx >= r.x + r.w || gy < r.y || gy >= r.y + r.h) return;
        if (!this.access.has(gx + ',' + gy)) this.access.set(gx + ',' + gy, floor);
      };
      // clareira ao redor do chefe
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) add(bx + dx, by + dy);
      // corredor até o ponto de acesso
      if (r.boss.access) {
        const ax = r.boss.access.x, ay = r.boss.access.y;
        const dx = Math.sign(ax - bx), dy = Math.sign(ay - by);
        if (dx !== 0 && dy === 0) {
          const x0 = Math.min(bx, ax), x1 = Math.max(bx, ax);
          for (let gx = x0; gx <= x1; gx++) { add(gx, by - 1); add(gx, by); add(gx, by + 1); }
        } else if (dx === 0 && dy !== 0) {
          const y0 = Math.min(by, ay), y1 = Math.max(by, ay);
          for (let gy = y0; gy <= y1; gy++) { add(bx - 1, gy); add(bx, gy); add(bx + 1, gy); }
        } else {
          const x0 = Math.min(bx, ax), x1 = Math.max(bx, ax);
          const y0 = Math.min(by, ay), y1 = Math.max(by, ay);
          for (let gx = x0; gx <= x1; gx++) for (let gy = y0; gy <= y1; gy++) add(gx, gy);
        }
      }
    }
  },

  // região com maior prioridade que cobre o tile
  regionAt(gx, gy) {
    let best = null;
    for (const r of REGIONS) {
      if (gx >= r.x && gx < r.x + r.w && gy >= r.y && gy < r.y + r.h) {
        if (!best || r.priority > best.priority) best = r;
      }
    }
    return best;
  },

  regionOfChunk(cx, cy) {
    return this.regionAt(cx * CHUNK, cy * CHUNK);
  }
};
