import { SURFACE_H, TILE } from '../data/constants.js';
import { DUNGEONS } from '../data/dungeons.js';
import { MONSTERS } from '../data/monsters.js';
import { rand, randint } from '../data/utils.js';
import { Monster } from '../entities/monster.js';
import { weightedPick } from '../world/noise.js';

const REACH = 32, SIDE = REACH * 2 + 1; // tiles em volta do herói que os monstros sabem percorrer
const FIELD_EVERY = 0.35, ROUTE_EVERY = 0.2; // segundos
const UNSEEN = 64;          // px além da borda da tela
const NEAR_SPREAD = 10;     // tiles a mais que o ponto escondido mais próximo
const TIGHT_COST = 4;       // passo colado na parede: corpo grande prende na quina
const STEPS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const ELITE_CHANCE = 0.09;
const DEEP_SPEED = 1.25;

// Força dos monstros dentro das masmorras: [vida, dano], pelo perigo.
const DEPTH = { 3: [1.7, 1.25], 4: [2.4, 1.45], 5: [3.2, 1.6] };
const defs = new Map();
function deepDef(def, danger) {
  const key = `${def.id}-${danger}`;
  if (!defs.has(key)) {
    const [life, hurt] = DEPTH[danger];
    defs.set(key, { ...def, hp: Math.round(def.hp * life), dmg: Math.round(def.dmg * hurt), gold: def.gold.map(g => Math.round(g * 1.5)) });
  }
  return defs.get(key);
}
const inside = (r, x, y) => x >= r.x * TILE && x < (r.x + r.w) * TILE && y >= r.y * TILE && y < (r.y + r.h) * TILE;
export const dungeonAt = (x, y) => (y < SURFACE_H * TILE ? null : DUNGEONS.find(d => inside(d, x, y)));

export const hunt = {
  // Monstro comum com a força do lugar. Alguns nascem possuídos: mais fortes e com prêmio melhor.
  createFoe(def, x, y) {
    const d = dungeonAt(x, y), m = new Monster(d ? deepDef(def, d.danger) : def, x, y, this);
    if (d) m.speedJit *= DEEP_SPEED;
    if (def.rare || Math.random() > (d ? ELITE_CHANCE : ELITE_CHANCE / 3)) return m;
    m.elite = true;
    m.def = { ...m.def, dmg: Math.round(m.def.dmg * 1.4), gold: m.def.gold.map(g => g * 4) };
    m.maxHp = m.hp = m.def.hp * 3;
    return m;
  },

  huntTick(dt) {
    const p = this.player, d = dungeonAt(p.x, p.y);
    this.dungeon = d;
    if (!d) { this.field = null; return; }
    this.fieldT = (this.fieldT || 0) - dt;
    if (!this.field || this.fieldT <= 0) { this.fieldT = FIELD_EVERY; this.buildField(); }
    this.waveT = (this.waveT ?? 6) - dt;
    if (this.waveT > 0) return;
    const fighting = this.bossAggroed;
    this.waveT = fighting ? rand(8, 11) : rand(5, 8);
    if (inside(d.entryRoom, p.x, p.y)) return; // a primeira sala é o descanso
    const crowd = this.monsters.filter(m => !m.isBoss && !m.dying && m.aggro > 0).length;
    const room = (fighting ? 4 : 6 + d.danger) - crowd;
    if (room > 0) this.sendWave(d, Math.min(room, randint(2, 4)));
  },

  // Distância a pé de cada tile até o herói.
  buildField() {
    const p = this.player, x0 = Math.floor(p.x / TILE) - REACH, y0 = Math.floor(p.y / TILE) - REACH;
    const solid = Uint8Array.from({ length: SIDE * SIDE }, (_, i) => (this.world.isSolid(x0 + i % SIDE, y0 + ((i / SIDE) | 0)) ? 1 : 0));
    const start = REACH * SIDE + REACH, dist = new Int16Array(SIDE * SIDE).fill(-1), queue = [], steps = [[start]];
    for (let cost = 0; cost < steps.length; cost++) for (const at of steps[cost] || []) {
      if (dist[at] >= 0) continue;
      dist[at] = cost;
      queue.push(at);
      const cx = at % SIDE, cy = (at / SIDE) | 0;
      for (const [dx, dy] of STEPS) {
        const nx = cx + dx, ny = cy + dy, n = ny * SIDE + nx;
        if (nx < 1 || ny < 1 || nx >= SIDE - 1 || ny >= SIDE - 1 || dist[n] >= 0 || solid[n]) continue;
        const tight = solid[n - 1] || solid[n + 1] || solid[n - SIDE] || solid[n + SIDE] || solid[n - SIDE - 1] || solid[n - SIDE + 1] || solid[n + SIDE - 1] || solid[n + SIDE + 1];
        (steps[cost + (tight ? TIGHT_COST : 1)] ||= []).push(n);
      }
    }
    this.field = { x0, y0, dist, queue };
  },

  // O bando nasce no chão escondido mais próximo: fora da tela e com caminho até o herói.
  sendWave(d, count) {
    const { x0, y0, dist, queue } = this.field, { cam } = this, spots = [];
    let limit = Infinity;
    for (const at of queue) {
      if (dist[at] > limit) break;
      const x = (x0 + at % SIDE + 0.5) * TILE, y = (y0 + ((at / SIDE) | 0) + 0.5) * TILE;
      const seen = x > cam.x - UNSEEN && x < cam.x + cam.w + UNSEEN && y > cam.y - UNSEEN && y < cam.y + cam.h + UNSEEN;
      if (seen || inside(d.lair, x, y)) continue;
      if (limit === Infinity) limit = dist[at] + NEAR_SPREAD;
      spots.push([x, y]);
    }
    for (let i = 0; i < count && spots.length; i++) {
      const [[x, y]] = spots.splice(randint(0, spots.length - 1), 1);
      const m = this.createFoe(MONSTERS[weightedPick(d.monsters, randint(0, 1e6))], x, y);
      if (this.world.solidBox(m.box())) continue;
      m.hunter = m.summoned = true;
      this.monsters.push(m);
    }
  },

  // Para onde o monstro deve andar: direto ao herói ou pelo próximo trecho do corredor.
  routeTo(m, dt) {
    const p = this.player;
    if (!this.field) return p;
    m.routeT = (m.routeT || 0) - dt;
    if (m.routeT > 0) return m.route || p;
    m.routeT = ROUTE_EVERY;
    m.route = this.clearLine(m, p) ? null : this.nextStep(m);
    return m.route || p;
  },

  clearLine(m, p) {
    const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy) || 1, off = m.w * 0.4, sx = -dy / d * off, sy = dx / d * off;
    for (let k = 24; k < d; k += 24) {
      const x = m.x + dx * k / d, y = m.y + dy * k / d;
      if (this.world.solidPixel(x + sx, y + sy) || this.world.solidPixel(x - sx, y - sy)) return false;
    }
    return true;
  },

  nextStep(m) {
    const { x0, y0, dist } = this.field;
    let cx = Math.floor(m.x / TILE) - x0, cy = Math.floor(m.y / TILE) - y0;
    const at = (x, y) => (x < 0 || y < 0 || x >= SIDE || y >= SIDE ? -1 : dist[y * SIDE + x]);
    let here = at(cx, cy);
    for (let step = 0; step < 2; step++) {
      const best = STEPS.map(([dx, dy]) => [at(cx + dx, cy + dy), cx + dx, cy + dy]).filter(([v]) => v >= 0 && (here < 0 || v < here)).sort((a, b) => a[0] - b[0])[0];
      if (!best) break;
      [here, cx, cy] = best;
    }
    return here < 0 ? null : { x: (x0 + cx + 0.5) * TILE, y: (y0 + cy + 0.5) * TILE };
  }
};
