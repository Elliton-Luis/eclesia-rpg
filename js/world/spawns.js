import { TILE, CHUNK } from '../data/constants.js';
import { MONSTERS, BOSS_LEVEL_REQ } from '../data/monsters.js';
import { Monster } from '../entities/monster.js';
import { mulberry32, hash2, weightedPick } from './noise.js';
import { WALK_SPAWN, WILD_MONSTERS } from './tiles.js';

export const worldSpawns = {
  genSpawns(cx, cy) {
    const o = cx * CHUNK, ot = cy * CHUNK;
    const reg = this.regionOfChunk(cx, cy);
    const defs = [];
    const density = reg ? reg.density : 1;
    const n = density + ((hash2(cx, cy) >>> 0) % 2);
    const rnd = mulberry32(hash2(cx * 91, cy * 17));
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
    // chefe da região
    if (reg && reg.boss) {
      const bx = reg.boss.x, by = reg.boss.y;
      if (bx >= o && bx < o + CHUNK && by >= ot && by < ot + CHUNK) {
        defs.push({
          kind: reg.boss.kind,
          x: (bx + 0.5) * TILE, y: (by + 0.5) * TILE,
          monster: null, cool: 0, bossRoom: true
        });
      }
    }
    return defs;
  },

  spawnPointUpdate(d, dt, g) {
    const p = g.player;
    if (d.monster) {
      if (d.monster.dead) {
        d.cool = d.bossRoom ? 999 : 6 + Math.random() * 6;
        if (d.bossRoom && d.monster.def && d.monster.def.crystal && d.monster.def.finalBoss) d.cool = 999;
        d.monster = null;
      }
      return;
    }
    if (d.cool > 0) { d.cool -= dt; return; }
    const dd = Math.hypot(d.x - p.x, d.y - p.y);
    if (dd > 1500) return;
    if (dd < 210) { d.cool = 1 + Math.random() * 1.5; return; } // nunca nasce em cima do jogador

    let m;
    const def = MONSTERS[d.kind];
    if (!def) { d.cool = 999; return; }
    // chefe final: só deixa de surgir quando a partida termina (os três chefes
    // finais derrotados). Derrotar um NÃO impede o spawn dos outros dois.
    if (d.bossRoom && def.finalBoss && g.finished) { d.cool = 999; return; }
    if (d.bossRoom) {
      // Nível de batalha insuficiente: o chefe não aparece até o requisito ser cumprido.
      const reqLevel = BOSS_LEVEL_REQ[def.id];
      if (reqLevel !== undefined && g.progressLevel < reqLevel) { d.cool = 0.5; return; }
      const crystal = def.crystal;
      if (crystal && g.crystals[crystal]) { d.cool = 999; return; }
      m = new Monster(def, d.x, d.y, g, true);
      g.bossesActive.push(m);
    } else {
      m = new Monster(def, d.x, d.y, g);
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
