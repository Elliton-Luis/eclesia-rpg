import { TILE } from '../../data/constants.js';
import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';
import { seeded } from '../buildings/parts.js';
import { cross, GOLD } from '../characters/clergy-parts.js';

const WALL = '#3b3748', PILLAR = '#4e4a5c', FLOOR = ['#2d2936', '#332e3d', '#292532'], CRIMSON = '#6a1420';
export const WALL_HEIGHT = 118;
const GLASS = ['#8f2430', '#2f4a8c', '#b58a3c', '#4d2f78', '#2f6a5a'];

function floor(ctx, half, top) {
  const rnd = seeded(97);
  flat(ctx, shape(`M${-half} 0 V${top} H${half} V0 Z`), FLOOR[0]);
  for (let y = top; y < 0; y += TILE) {
    for (let x = -half; x < half; x += TILE) {
      flat(ctx, shape(`M${x + 1} ${y + 1} h30 v30 h-30 z`), FLOOR[Math.floor(rnd() * 3)]);
      if (rnd() < 0.16) stroke(ctx, shape(`M${x + 6} ${y + 8 + rnd() * 10} l8 5 l3 8`), 'rgba(10,6,18,0.5)', 1.2);
    }
  }
}

function carpet(ctx, top) {
  part(ctx, shape(`M-21 2 V${top} H21 V2 Z`), CRIMSON, { depth: 2, shine: false });
  stroke(ctx, shape(`M-17 1 V${top + 2} M17 1 V${top + 2}`), GOLD, 1.8);
  for (let y = top + 22; y < -8; y += 36) cross(ctx, 0, y, 14, 'rgba(181,138,60,0.5)');
}

function dais(ctx, half, top) {
  const w = half - 46;
  part(ctx, shape(`M${-w} ${top + 104} V${top} H${w} V${top + 104} Z`), '#46414f', { depth: 3, shine: false });
  part(ctx, shape(`M${-w + 14} ${top + 90} V${top} H${w - 14} V${top + 90} Z`), '#524c5c', { depth: 3, shine: false });
  for (const [y, k] of [[104, 0], [90, 14]]) flat(ctx, shape(`M${-w + k} ${top + y - 6} H${w - k} V${top + y} H${-w + k} Z`), 'rgba(12,8,22,0.45)');
}

// Vitral em ogiva: cacos coloridos presos por chumbo.
function stainedGlass(ctx, x, base, w, h, seed) {
  const rnd = seeded(seed), arch = (k = 0) => shape(`M${x - w / 2 - k} ${base + k} V${base - h * 0.62} Q${x - w / 2 - k} ${base - h * 0.88} ${x} ${base - h - k * 1.4} Q${x + w / 2 + k} ${base - h * 0.88} ${x + w / 2 + k} ${base - h * 0.62} V${base + k} Z`);
  glow(ctx, x, base - h / 2, h * 0.95, 'rgba(150,120,255,0.28)');
  part(ctx, arch(4), PILLAR, { depth: 2 });
  ctx.save();
  ctx.clip(arch());
  for (let y = base - h; y < base; y += 11) {
    for (let px = x - w / 2; px < x + w / 2; px += w / 3) {
      const c = shape(`M${px} ${y} h${w / 3} v11 h${-w / 3} z`);
      flat(ctx, c, GLASS[Math.floor(rnd() * GLASS.length)]);
      if (rnd() < 0.45) flat(ctx, c, 'rgba(255,235,190,0.28)');
      stroke(ctx, c, INK, 1.5);
    }
  }
  ctx.restore();
  cross(ctx, x, base - h * 0.52, w * 1.05, '#f0d28a');
  stroke(ctx, arch(), INK, 1.8);
}

function drape(ctx, x, top, w, h) {
  part(ctx, shape(`M${x - w / 2} ${top} H${x + w / 2} V${top + h} L${x} ${top + h - 12} L${x - w / 2} ${top + h} Z`), CRIMSON, { depth: 3 });
  stroke(ctx, shape(`M${x - w / 2 + 3} ${top + 3} V${top + h - 8} M${x + w / 2 - 3} ${top + 3} V${top + h - 8}`), GOLD, 1.3);
  cross(ctx, x, top + h * 0.42, w * 0.7, GOLD);
}

function backWall(ctx, half, base) {
  const top = base - WALL_HEIGHT, rnd = seeded(41);
  part(ctx, shape(`M${-half} ${base} V${top + 34} Q${-half * 0.5} ${top - 6} 0 ${top - 12} Q${half * 0.5} ${top - 6} ${half} ${top + 34} V${base} Z`), WALL, { depth: 5, shine: false });
  for (let i = 0; i < 60; i++) {
    const w = 12 + rnd() * 12, x = -half + 6 + rnd() * (half * 2 - w - 12), y = top + 40 + rnd() * (WALL_HEIGHT - 54);
    stroke(ctx, shape(`M${x} ${y} h${w} v8 h${-w} z`), 'rgba(14,8,26,0.35)', 1.1);
  }
  for (const s of [-1, 1]) {
    stainedGlass(ctx, s * 62, base - 20, 26, 76, 11 + s);
    stainedGlass(ctx, s * 134, base - 20, 22, 60, 21 + s);
    drape(ctx, s * 98, top + 26, 20, 78);
  }
  flat(ctx, shape(`M${-half} ${base - 9} H${half} V${base} H${-half} Z`), 'rgba(12,8,22,0.5)');
}

// Retábulo dourado atrás do altar, com o vitral maior.
function retable(ctx, base) {
  part(ctx, shape(`M-40 ${base} V${base - 78} Q-38 ${base - 112} 0 ${base - 134} Q38 ${base - 112} 40 ${base - 78} V${base} Z`), '#5f4726', { depth: 4 });
  stainedGlass(ctx, 0, base - 26, 34, 88, 5);
  for (const s of [-1, 1]) {
    part(ctx, shape(`M${s * 31 - 5} ${base} V${base - 84} L${s * 31} ${base - 98} L${s * 31 + 5} ${base - 84} V${base} Z`), GOLD, { depth: 2 });
    flat(ctx, oval(s * 31, base - 102, 3), GOLD);
  }
  cross(ctx, 0, base - 143, 24, INK);
  cross(ctx, 0, base - 143, 20, '#d9ad55');
}

function pillar(ctx, x, y) {
  flat(ctx, oval(x, y, 17, 6), 'rgba(8,4,16,0.5)');
  part(ctx, shape(`M${x - 13} ${y} V${y - 9} H${x + 13} V${y} Z`), PILLAR, { depth: 2 });
  part(ctx, shape(`M${x - 9} ${y - 9} V${y - 78} H${x + 9} V${y - 9} Z`), PILLAR, { depth: 4 });
  stroke(ctx, shape(`M${x - 3} ${y - 12} V${y - 74} M${x + 3} ${y - 12} V${y - 74}`), 'rgba(14,8,26,0.45)', 1.3);
  part(ctx, shape(`M${x - 13} ${y - 78} L${x - 15} ${y - 88} H${x + 15} L${x + 13} ${y - 78} Z`), PILLAR, { depth: 2 });
}

// Luz colorida dos vitrais no chão da nave.
function lightShafts(ctx, half, top) {
  for (const [x, c] of [[-134, '90,110,220'], [-62, '190,60,80'], [62, '120,80,200'], [134, '210,160,70']]) {
    const g = ctx.createLinearGradient(0, top, 0, top + 190);
    g.addColorStop(0, `rgba(${c},0.24)`);
    g.addColorStop(1, `rgba(${c},0)`);
    flat(ctx, shape(`M${x - 11} ${top} H${x + 11} L${x * 0.86 + 34} ${top + 190} H${x * 0.86 - 34} Z`), g);
  }
}

// Origem no meio da fachada, no chão. `w` e `h` são o tamanho da planta.
export function paintInterior(ctx, w, h) {
  const half = w / 2, top = -h + TILE;
  floor(ctx, half, top);
  dais(ctx, half, top);
  carpet(ctx, top + 34);
  backWall(ctx, half, top);
  retable(ctx, top + 2);
  for (const s of [-1, 1]) {
    part(ctx, shape(`M${s * half} 4 V${top - 82} H${s * (half - 22)} V4 Z`), '#26222f', { depth: 3, shine: false });
    for (let y = top + 34; y <= 0; y += 78) pillar(ctx, s * (half - 26), y);
  }
  lightShafts(ctx, half, top);
}

// Mureta da frente: mostra onde a parede acaba quando o telhado some.
export function paintFrontWall(ctx, w) {
  const half = w / 2;
  for (const s of [-1, 1]) {
    part(ctx, shape(`M${s * half} 4 V-20 H${s * 25} V4 Z`), WALL, { depth: 3 });
    part(ctx, shape(`M${s * (half + 2)} -18 V-25 H${s * 23} V-18 Z`), PILLAR, { depth: 1.6 });
  }
}
