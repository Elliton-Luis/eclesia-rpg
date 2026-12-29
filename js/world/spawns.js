import { CHURCH_BARRIER, TILE, CHUNK, MONSTER_DENSITY, MONSTER_RESPAWN } from '../data/constants.js';
import { MONSTERS, BOSS_LEVEL_REQ } from '../data/monsters.js';
import { DUNGEONS } from '../data/dungeons.js';
import { REGIONS } from '../data/regions.js';
import { Monster } from '../entities/monster.js';
import { rand } from '../data/utils.js';
import { mulberry32, hash2, weightedPick } from './noise.js';
import { WALK_SPAWN, WILD_MONSTERS } from './tiles.js';

const VIEW_MARGIN = 48; // folga para o monstro não surgir na borda da tela

function inView(d, cam) {
  return d.x > cam.x - VIEW_MARGIN && d.x < cam.x + cam.w + VIEW_MARGIN
    && d.y > cam.y - VIEW_MARGIN && d.y < cam.y + cam.h + VIEW_MARGIN;
}

function inChurchBarrier(d) {
  return Math.hypot(d.x - CHURCH_BARRIER.x, d.y - CHURCH_BARRIER.y) <= CHURCH_BARRIER.r;
}

export const worldSpawns = {
  genSpawns(cx, cy) {
    const o = cx * CHUNK, ot = cy * CHUNK;
    const reg = this.regionOfChunk(cx, cy);
    const defs = [];
    const density = reg ? reg.density : 1;
    const rnd = mulberry32(hash2(cx * 91, cy * 17));
    // a parte quebrada vira sorteio: 1,5 dá às vezes 1 e às vezes 2
    const n = Math.floor((density + ((hash2(cx, cy) >>> 0) % 2)) * MONSTER_DENSITY + rnd());
    const table = reg && reg.monsters.length ? reg.monsters : WILD_MONSTERS;

    // escolhe pontos de spawn em tiles caminháveis
    const candidates = [];
    for (let ly = 0; ly < CHUNK; ly++) {
      for (let lx = 0; lx < CHUNK; lx++) {
        const gx = o + lx, gy = ot + ly;
        // Igrejas são solo consagrado: nada nasce dentro delas.
        if (this.churchAt(gx, gy)) continue;
        if (WALK_SPAWN.has(this.charFor(gx, gy))) candidates.push([gx, gy]);
      }
    }
    const popPoints = [];
    for (let k = 0; k < n && candidates.length; k++) {
      const idx = Math.floor(rnd() * candidates.length);
      const [gx, gy] = candidates[idx];
      candidates.splice(idx, 1);
      popPoints.push([gx, gy]);
    }
    for (const [gx, gy] of popPoints) {
      defs.push({
        kind: weightedPick(table, hash2(gx * 13, gy * 29)),
        x: (gx + 0.5) * TILE, y: (gy + 0.5) * TILE,
        monster: null, cool: Math.random() * 4, bossRoom: false
      });
    }
    // monstro raro em regiões perigosas
    if (reg && reg.rares && reg.rares.length && reg.danger >= 3) {
      const chance = reg.danger >= 4 ? 26 : 12;
      if ((hash2(cx, cy) >>> 0) % 100 < chance && popPoints.length) {
        const [gx, gy] = popPoints[0];
        defs.push({
          kind: reg.rares[Math.floor(((hash2(cx * 3, cy * 7)) >>> 0) % reg.rares.length)],
          x: (gx + 0.5) * TILE, y: (gy + 0.5) * TILE,
          monster: null, cool: Math.random() * 6, bossRoom: false, rare: true
        });
      }
    }
    // Procura em todas as regiões: o chunk do chefe pode começar na região vizinha.
    for (const { boss } of REGIONS) {
      if (!boss || Math.floor(boss.x / CHUNK) !== cx || Math.floor(boss.y / CHUNK) !== cy) continue;
      defs.push({
        kind: boss.kind,
        x: (boss.x + 0.5) * TILE, y: (boss.y + 0.5) * TILE,
        monster: null, cool: 0, bossRoom: true
      });
    }
    return defs;
  },

  spawnPointUpdate(d, dt, g) {
    const p = g.player;
    if (d.monster) {
      if (d.monster.dead) {
        d.cool = d.bossRoom ? 999 : rand(...MONSTER_RESPAWN);
        d.monster = null;
      }
      return;
    }
    if (d.cool > 0) { d.cool -= dt; return; }
    const dd = Math.hypot(d.x - p.x, d.y - p.y);
    if (dd > 1500) return;
    if (dd < (d.bossRoom ? 120 : 210) && !g.reopened[d.kind]) { d.cool = 1 + Math.random() * 1.5; return; } // nunca nasce em cima do jogador
    if (!d.bossRoom && (inView(d, g.cam) || inChurchBarrier(d))) { d.cool = 1; return; }

    let m;
    const def = MONSTERS[d.kind];
    if (!def) { d.cool = 999; return; }
    if (d.bossRoom) {
      // O mapa esquece este ponto quando o jogador se afasta; o chefe continua vivo.
      const alive = g.monsters.find(b => b.bossPoint === d.kind && !b.dead);
      if (alive) { d.monster = alive; return; }
      if (g.isCrystalClosed(def.id)) { d.cool = 999; return; }
      // Nível de batalha insuficiente: o chefe não aparece até o requisito ser cumprido.
      const reqLevel = BOSS_LEVEL_REQ[def.id];
      if (reqLevel !== undefined && g.progressLevel < reqLevel) { d.cool = 0.5; return; }
      const crystal = def.crystal;
      if (crystal && g.crystals[crystal] && !g.reopened[def.id]) { d.cool = 999; return; }
      m = new Monster(g.bossDef(def), d.x, d.y, g, true);
      m.introShown = !!g.reopened[def.id];
      m.bossPoint = d.kind;
      m.lair = DUNGEONS.find(e => e.boss === d.kind)?.lair;
      g.bossesActive.push(m);
    } else {
      m = g.createFoe(def, d.x, d.y);
    }
    if (g.world.solidBox(m.box())) {
      let placed = false;
      for (let r = 1; r <= 4 && !placed; r++) {
        for (let dy = -r; dy <= r && !placed; dy++) {
          for (let dx = -r; dx <= r && !placed; dx++) {
            const nx = d.x + dx * TILE, ny = d.y + dy * TILE;
            const b = { x: nx - m.w / 2, y: ny - m.h / 2, w: m.w, h: m.h };
            if (!g.world.solidBox(b)) { m.x = nx; m.y = ny; placed = true; }
          }
        }
      }
    }
    d.monster = m;
    g.monsters.push(m);
  },

  resetSpawns() {
    for (const ch of this.chunks.values()) {
      for (const d of ch.spawns) { d.monster = null; d.cool = 0; }
    }
  }
};
