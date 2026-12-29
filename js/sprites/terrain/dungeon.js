import { TILE } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';
import { INK, part, stroke, shape, oval, glow } from '../engine/ink.js';

// Cada masmorra tem a própria pedra, a própria luz e o próprio entulho.
const THEMES = {
  catacumbas: { floor: ['#34323d', '#393742', '#302e39'], wall: '#4b4856', cap: '#1d1a26', light: '#8affc0', debris: 'bones' },
  gruta: { floor: ['#3a322c', '#403730', '#352d28'], wall: '#584839', cap: '#211a18', light: '#ffb85a', debris: 'stones' },
  cova: { floor: ['#36211f', '#3d2523', '#301c1d'], wall: '#532c2a', cap: '#1e0f13', light: '#ff6a3a', debris: 'bones' },
  forte: { floor: ['#3b3c42', '#414248', '#36373d'], wall: '#55565f', cap: '#1d1d25', light: '#ffa64a', debris: 'stones' },
  torre: { floor: ['#2d2946', '#322d4d', '#28243f'], wall: '#453f6b', cap: '#17132a', light: '#8fa0ff', debris: 'stones' }
};
const RUIN = { floor: ['#6a4a3c', '#704f40', '#634538'], debris: 'stones' };
const WALLS = new Set(['v', 'V']);
const TORCH_EVERY = 7;
const rnd = (tx, ty, k) => ((hash2(tx * 23 + k * 91, ty * 41 + k * 37) >>> 0) % 1000) / 1000;

function slab(ctx, x, y, tx, ty, colors) {
  ctx.fillStyle = colors[Math.floor(rnd(tx, ty, 1) * 3)];
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = 'rgba(255,240,255,0.045)';
  ctx.fillRect(x + 1, y + 1, TILE - 2, 2);
  ctx.fillRect(x + 1, y + 1, 2, TILE - 2);
  ctx.fillStyle = 'rgba(6,3,12,0.42)';
  ctx.fillRect(x, y + TILE - 2, TILE, 2);
  ctx.fillRect(x + TILE - 2, y, 2, TILE);
}

export function dungeonFloor(ctx, { x, y, tx, ty, region }, world) {
  const theme = THEMES[region] || RUIN;
  slab(ctx, x, y, tx, ty, theme.floor);
  const v = rnd(tx, ty, 2);
  if (v < 0.1) {
    stroke(ctx, shape(`M${x + 6} ${y + 4} l5 8 l-3 6 l7 9`), 'rgba(6,3,12,0.6)', 1.5);
  } else if (v < 0.125) {
    // veio de pedra negra sob o piso
    glow(ctx, x + 16, y + 16, 24, 'rgba(130,50,255,0.3)');
    stroke(ctx, shape(`M${x + 3} ${y + 24} l8 -7 l6 3 l11 -13`), INK, 4);
    stroke(ctx, shape(`M${x + 3} ${y + 24} l8 -7 l6 3 l11 -13`), '#9a4ff0', 1.5);
  }
  if (WALLS.has(world.tileAt(tx, ty - 1))) {
    for (const [h, a] of [[4, 0.4], [9, 0.24], [15, 0.14]]) { ctx.fillStyle = `rgba(4,2,10,${a})`; ctx.fillRect(x, y, TILE, h); }
  }
}

function bricks(ctx, x, y, tx, ty, color) {
  ctx.fillStyle = INK;
  ctx.fillRect(x, y, TILE, TILE);
  for (let row = 0; row < 3; row++) {
    const top = y + 4 + row * 9.4, shift = (row + ty) % 2 ? -8 : 0;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, top, TILE, 8.4);
    ctx.clip();
    for (let i = 0; i < 3; i++) part(ctx, shape(`M${x + shift + i * 16 + 0.6} ${top} h14.8 v8.4 h-14.8 z`), color, { depth: 1.8, line: 0 });
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(4,2,10,0.35)';
  ctx.fillRect(x, y + TILE - 7, TILE, 7);
}

export function dungeonWall(ctx, { x, y, tx, ty, region }, world) {
  const theme = THEMES[region] || THEMES.catacumbas;
  if (!WALLS.has(world.tileAt(tx, ty + 1))) {
    bricks(ctx, x, y, tx, ty, theme.wall);
    ctx.fillStyle = theme.cap;
    ctx.fillRect(x, y, TILE, 4);
    return;
  }
  ctx.fillStyle = theme.cap;
  ctx.fillRect(x, y, TILE, TILE);
  // fio de luz na borda que dá para uma sala
  ctx.fillStyle = theme.wall;
  if (!WALLS.has(world.tileAt(tx, ty - 1))) ctx.fillRect(x, y, TILE, 3);
  if (!WALLS.has(world.tileAt(tx - 1, ty))) ctx.fillRect(x, y, 3, TILE);
  if (!WALLS.has(world.tileAt(tx + 1, ty))) ctx.fillRect(x + TILE - 3, y, 3, TILE);
}

export function dungeonVoid(ctx, { x, y }) {
  ctx.fillStyle = '#08050d';
  ctx.fillRect(x, y, TILE + 0.5, TILE + 0.5);
}

// Tocha presa na face da parede. Vai com os objetos, porque a luz passa do tile.
export function wallTorch(ctx, { x, y, tx, ty, region }, world) {
  const theme = THEMES[region];
  if (!theme || tx % TORCH_EVERY || WALLS.has(world.tileAt(tx, ty + 1))) return;
  glow(ctx, x + 16, y + 14, 74, `${theme.light}55`);
  part(ctx, shape(`M${x + 14} ${y + 13} h4 l-1 13 h-2 z`), '#4a3226', { depth: 1 });
  part(ctx, shape(`M${x + 11} ${y + 12} h10 l-2 5 h-6 z`), '#5a6070', { depth: 1.2 });
  const fire = shape(`M${x + 16} ${y - 3} q7 8 4 14 q-4 4 -8 0 q-3 -6 4 -14 z`);
  stroke(ctx, fire, INK, 2.4);
  ctx.fillStyle = theme.light;
  ctx.fill(fire);
  ctx.fillStyle = '#fff8e8';
  ctx.fill(oval(x + 16, y + 8.5, 1.8, 3));
}

const BONES = 'M8 20 l13 -7 M7 17 l2 6 M20 10 l3 5 M13 25 l11 1';
export function rubble(ctx, cell, world) {
  const { x, y, tx, ty, region } = cell, theme = THEMES[region] || RUIN;
  dungeonFloor(ctx, cell, world);
  if (theme.debris === 'bones') {
    ctx.save();
    ctx.translate(x, y);
    stroke(ctx, shape(BONES), INK, 5);
    stroke(ctx, shape(BONES), '#a89f8a', 2.6);
    part(ctx, shape('M19 24 q-1 -8 5 -8 q6 0 5 7 l-2 2 v2 h-5 v-2 z'), '#a89f8a', { depth: 1.6 });
    ctx.restore();
    return;
  }
  const stone = theme === RUIN ? '#7d5c4a' : theme.wall;
  for (let i = 0; i < 3; i++) {
    const px = x + 3 + i * 9 + rnd(tx, ty, 5 + i) * 4, py = y + 13 + rnd(tx, ty, 9 + i) * 12, s = 5 + rnd(tx, ty, 13 + i) * 3;
    part(ctx, shape(`M${px} ${py} l${s * 0.6} ${-s} l${s} ${s * 0.3} l${s * 0.2} ${s * 0.8} z`), stone, { depth: 1.8, line: 1.6 });
  }
}

export function gravestone(ctx, { x, y, tx, ty }) {
  ctx.save();
  ctx.translate(x + 16, y + 27);
  ctx.fillStyle = 'rgba(12,8,24,0.35)';
  ctx.fill(oval(1, 1, 15, 4.5));
  ctx.rotate((rnd(tx, ty, 3) - 0.5) * 0.24);
  const cross = rnd(tx, ty, 4) < 0.4;
  const d = cross ? 'M-3.4 0 V-13 H-10 V-19 H-3.4 V-27 H3.4 V-19 H10 V-13 H3.4 V0 Z' : 'M-10 0 V-17 Q-10 -27 0 -27 Q10 -27 10 -17 V0 Z';
  stroke(ctx, shape(d), INK, 3.6);
  part(ctx, shape(d), '#6b6a72', { depth: 3 });
  if (!cross) stroke(ctx, shape('M0 -21 V-9 M-4 -17 H4 M5 -6 l3 -5'), INK, 1.5);
  ctx.restore();
}
