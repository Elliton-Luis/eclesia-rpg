import { DUNGEONS, CRYSTAL_SITES } from '../data/dungeons.js';
import { hash2 } from './noise.js';

const VOID = 0, WALL = 1, FLOOR = 2, PATH = 3; // PATH nunca recebe obstáculo
const HALF = 2; // metade da largura do corredor
const plans = new Map();
const chance = (x, y, k) => ((hash2(x * 31 + k * 101, y * 17 + k * 57) >>> 0) % 1000) / 1000;

// O centro do cristal da falha fica na divisa de dois tiles; por isso ele ocupa um número par deles.
const riftTiles = ({ gate, exit }) => [...[-2, -1, 0, 1].map(dx => `${gate.x + dx},${gate.y}`), ...[-1, 0].map(dx => `${exit.x + dx},${exit.y}`)];
const crystalTiles = new Set([
  ...CRYSTAL_SITES.flatMap(s => [-1, 0, 1].map(dx => `${s.x + dx},${s.y}`)),
  ...DUNGEONS.flatMap(riftTiles)
]);
export const isCrystalTile = (gx, gy) => crystalTiles.has(`${gx},${gy}`);

function carveRoom(grid, d, [rx, ry, w, h]) {
  for (let y = ry; y < ry + h; y++) {
    for (let x = rx; x < rx + w; x++) {
      const edge = x === rx || y === ry || x === rx + w - 1 || y === ry + h - 1;
      if (d.rough && edge && chance(d.x + x, d.y + y, 1) < 0.45) continue; // caverna: parede irregular
      grid[y * d.w + x] = FLOOR;
    }
  }
}

// Corredor de 5 tiles entre os centros das duas salas, em forma de L.
function carveCorridor(grid, d, a, b) {
  const mid = ([x, y, w, h]) => [x + (w >> 1), y + (h >> 1)];
  const [ax, ay] = mid(a), [bx, by] = mid(b);
  const dig = (x, y) => { for (let dy = -HALF; dy <= HALF; dy++) for (let dx = -HALF; dx <= HALF; dx++) grid[(y + dy) * d.w + x + dx] = PATH; };
  for (let x = Math.min(ax, bx); x <= Math.max(ax, bx); x++) dig(x, ay);
  for (let y = Math.min(ay, by); y <= Math.max(ay, by); y++) dig(bx, y);
}

function raiseWalls(grid, d) {
  const open = (x, y) => x >= 0 && y >= 0 && x < d.w && y < d.h && grid[y * d.w + x] >= FLOOR;
  for (let y = 0; y < d.h; y++) {
    for (let x = 0; x < d.w; x++) {
      if (grid[y * d.w + x] !== VOID) continue;
      const near = [-1, 0, 1].some(dy => [-1, 0, 1].some(dx => open(x + dx, y + dy)));
      if (near) grid[y * d.w + x] = WALL;
    }
  }
}

function planOf(d) {
  if (!plans.has(d.id)) {
    const grid = new Uint8Array(d.w * d.h);
    for (const room of d.rooms) carveRoom(grid, d, room);
    for (const [a, b] of d.links) carveCorridor(grid, d, d.rooms[a], d.rooms[b]);
    raiseWalls(grid, d);
    plans.set(d.id, grid);
  }
  return plans.get(d.id);
}

const ARENA_CLEAR = 6;
export function dungeonTile(id, gx, gy) {
  const d = DUNGEONS.find(e => e.id === id), cell = planOf(d)[(gy - d.y) * d.w + gx - d.x];
  if (cell === VOID) return 'V';
  if (cell === WALL) return 'v';
  if (isCrystalTile(gx, gy)) return 'M';
  const nearEntry = Math.hypot(gx - d.entry.x, gy - d.entry.y) < 4, nearBoss = Math.hypot(gx - d.bossAt.x, gy - d.bossAt.y) < ARENA_CLEAR;
  const nearVault = Math.hypot(gx - d.vaultAt.x, gy - d.vaultAt.y) < 3;
  if (cell === PATH || nearEntry || nearBoss || nearVault) return 'c';
  const p = chance(gx, gy, 2);
  if (p < 0.045) return 'm';
  if (d.lava && p < 0.13) return 'l';
  return p < 0.2 ? 'x' : 'c';
}
