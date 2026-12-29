import { TILE } from '../../data/constants.js';
import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';
import { STONE, SLATE, IRON, LIGHT, LIGHT_HALO, shingles, masonry, footing, door, lantern, moss } from './parts.js';

const GOLD = '#a98242';

function ironCross(ctx, x, y, size) {
  const d = `M${x} ${y} V${y - size} M${x - size * 0.32} ${y - size * 0.68} H${x + size * 0.32}`;
  stroke(ctx, shape(d), INK, 6);
  stroke(ctx, shape(d), GOLD, 3.2);
}

function lancet(ctx, x, y, w, h) {
  glow(ctx, x, y - h / 2, h * 0.8, LIGHT_HALO);
  part(ctx, shape(`M${x - w / 2 - 3} ${y} V${y - h * 0.6} Q${x} ${y - h * 1.24} ${x + w / 2 + 3} ${y - h * 0.6} V${y} Z`), '#6a6876', { depth: 1.8 });
  flat(ctx, shape(`M${x - w / 2} ${y - 3} V${y - h * 0.58} Q${x} ${y - h * 1.06} ${x + w / 2} ${y - h * 0.58} V${y - 3} Z`), LIGHT);
  flat(ctx, shape(`M${x - w / 2} ${y - 3} V${y - h * 0.4} L${x + w / 2} ${y - h * 0.52} V${y - 3} Z`), '#b8433a');
  stroke(ctx, shape(`M${x} ${y - h * 0.86} V${y - 3} M${x - w / 2} ${y - h * 0.44} H${x + w / 2}`), INK, 1.7);
}

function rose(ctx, x, y, r) {
  glow(ctx, x, y, r * 2.6, LIGHT_HALO);
  part(ctx, oval(x, y, r + 6), '#6a6876', { depth: 3 });
  flat(ctx, oval(x, y, r), LIGHT);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    flat(ctx, oval(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.24), i % 2 ? '#a8332f' : '#5b3f8c');
    stroke(ctx, shape(`M${x} ${y} L${x + Math.cos(a + 0.39) * r} ${y + Math.sin(a + 0.39) * r}`), INK, 1.8);
  }
  part(ctx, oval(x, y, r * 0.25), GOLD, { depth: 1 });
}

function belfry(ctx, x, w, top, seed) {
  part(ctx, shape(`M${x - w / 2} 2 V${top} H${x + w / 2} V2 Z`), STONE, { depth: 9, shine: false });
  masonry(ctx, x - w / 2 + 4, top + 14, x + w / 2 - 4, -8, seed);
  for (const y of [-74, top + 6]) part(ctx, shape(`M${x - w / 2 - 5} ${y} H${x + w / 2 + 5} V${y + 9} H${x - w / 2 - 5} Z`), '#686674', { depth: 2.4 });
  lancet(ctx, x, -92, 13, 48);
  // sino
  part(ctx, shape(`M${x - 14} ${top + 62} V${top + 32} Q${x} ${top + 8} ${x + 14} ${top + 32} V${top + 62} Z`), '#15101c', { depth: 0 });
  part(ctx, shape(`M${x - 9} ${top + 54} Q${x - 6} ${top + 34} ${x} ${top + 32} Q${x + 6} ${top + 34} ${x + 9} ${top + 54} Z`), GOLD, { depth: 3 });
  const spire = shape(`M${x - w / 2 - 8} ${top + 6} L${x} ${top - 96} L${x + w / 2 + 8} ${top + 6} Z`);
  shingles(ctx, spire, [x - w / 2 - 8, top - 96, x + w / 2 + 8, top + 6], SLATE, seed);
  flat(ctx, shape(`M${x} ${top - 96} L${x + w / 2 + 8} ${top + 6} H${x + 4} Z`), 'rgba(12,6,26,0.3)');
  ironCross(ctx, x, top - 92, 26);
}

function nave(ctx, half, wall, depth, seed) {
  const apex = -wall - half * 0.8, eave = -wall + 12, w = half + 10, back = Math.max(40, depth + 20 + apex);
  for (const s of [-1, 1]) {
    const plane = shape(`M${s * w} ${eave} L0 ${apex - 10} V${apex - 10 - back} L${s * w} ${apex - back} Z`);
    shingles(ctx, plane, [Math.min(0, s * w), apex - 10 - back, Math.max(0, s * w), eave], SLATE, seed + s);
    if (s > 0) flat(ctx, plane, 'rgba(12,6,26,0.34)');
  }
  stroke(ctx, shape(`M0 ${apex - 10} V${apex - 10 - back}`), INK, 8);
  stroke(ctx, shape(`M0 ${apex - 10} V${apex - 10 - back}`), IRON, 5);
  part(ctx, shape(`M${-half} 0 V${-wall + 6} L0 ${apex} L${half} ${-wall + 6} V0 Z`), STONE, { depth: 9, shine: false });
  masonry(ctx, -half + 6, -wall + 6, half - 6, -8, seed + 9);
  const coping = shape(`M${-w} ${eave + 4} L0 ${apex - 9} L${w} ${eave + 4}`);
  stroke(ctx, coping, INK, 12);
  stroke(ctx, coping, '#686674', 8.6);
  return apex;
}

// Portal aberto: a luz de dentro convida a entrar.
function portal(ctx, w, h) {
  glow(ctx, 0, -h * 0.4, 90, 'rgba(255,170,70,0.5)');
  for (const [k, c] of [[10, '#686674'], [5, '#4c4a58']]) part(ctx, shape(`M${-w / 2 - k} 0 V${-h * 0.58} Q0 ${-h * 1.2 - k} ${w / 2 + k} ${-h * 0.58} V0 Z`), c, { depth: 2.4 });
  flat(ctx, shape(`M${-w / 2} 0 V${-h * 0.58} Q0 ${-h * 1.14} ${w / 2} ${-h * 0.58} V0 Z`), '#3b1d1a');
  flat(ctx, shape(`M${-w * 0.36} 0 V${-h * 0.5} Q0 ${-h * 0.98} ${w * 0.36} ${-h * 0.5} V0 Z`), '#a85a28');
  flat(ctx, shape(`M${-w * 0.2} 0 V${-h * 0.42} Q0 ${-h * 0.76} ${w * 0.2} ${-h * 0.42} V0 Z`), '#ffcf7a');
  part(ctx, shape(`M${-w / 2 - 16} -4 H${w / 2 + 16} L${w / 2 + 20} 5 H${-w / 2 - 20} Z`), '#686674', { depth: 2 });
}

function banner(ctx, x, y) {
  part(ctx, shape(`M${x - 10} ${y} H${x + 10} V${y + 44} L${x} ${y + 35} L${x - 10} ${y + 44} Z`), '#5a1420', { depth: 3 });
  flat(ctx, shape(`M${x - 1.8} ${y + 8} h3.6 v6 h5 v3.4 h-5 v12 h-3.6 v-12 h-5 v-3.4 h5 z`), '#c5a868');
}

export function paintChurch(ctx, b) {
  const half = b.w * TILE / 2, depth = b.h * TILE, seed = b.x + b.y;
  // naves laterais: telhados baixos que cobrem o resto da planta
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -half - 4 : half - 66;
    shingles(ctx, shape(`M${x0} -150 V${-depth - 14} H${x0 + 70} V-150 Z`), [x0, -depth - 14, x0 + 70, -150], '#2f3444', seed + 7);
  }
  const apex = nave(ctx, half - 48, 104, depth, seed);
  belfry(ctx, -half + 34, 62, -196, seed + 2);
  belfry(ctx, half - 34, 62, -196, seed + 4);
  footing(ctx, -half + 4, half - 4, seed);
  rose(ctx, 0, -128, 26);
  banner(ctx, -62, -84);
  banner(ctx, 62, -84);
  portal(ctx, 44, 72);
  ironCross(ctx, 0, apex - 8, 34);
  lantern(ctx, -36, -48);
  lantern(ctx, 44, -48);
  moss(ctx, -half * 0.42, -104, 14);
}

export function paintChapel(ctx, b) {
  const half = b.w * TILE / 2 - 6, depth = b.h * TILE, seed = b.x + b.y;
  const apex = nave(ctx, half, 58, depth, seed);
  footing(ctx, -half, half, seed);
  rose(ctx, 0, -84, 15);
  lancet(ctx, -58, -14, 14, 38);
  lancet(ctx, 58, -14, 14, 38);
  door(ctx, 0, 28, 40);
  ironCross(ctx, 0, apex - 8, 28);
  lantern(ctx, -26, -40);
}
