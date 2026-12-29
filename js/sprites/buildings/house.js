import { TILE } from '../../data/constants.js';
import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';
import { WOOD, CLAY, SLATE, THATCH, IRON, LIGHT_HALO, beam, window, door, plasterWall, stoneWall, footing, shingles, chimney, moss, lantern } from './parts.js';

const WALL = 48;      // altura da fachada
const RISE = 26;      // quanto o telhado sobe além da planta
const EAVE = 8;       // beiral

function doorX(b) { return b.door ? (Math.floor(b.w / 2) + 0.5 - b.w / 2) * TILE : 0; }

function facadeWindows(ctx, b, half, dx) {
  for (const x of [-half + 21, half - 21]) if (Math.abs(x - dx) > 30) window(ctx, x, -24);
}

// Telhado de uma água só, virado para a rua, com a cumeeira arqueada pelo tempo.
function sideRoof(ctx, half, depth, color, seed) {
  const top = -depth - RISE, eave = -WALL + 10, w = half + EAVE;
  const area = shape(`M${-w} ${eave} Q${-w + 5} ${(eave + top) / 2} ${-w + 12} ${top + 3} Q0 ${top + 9} ${w - 12} ${top} Q${w - 5} ${(eave + top) / 2} ${w} ${eave - 2} Q0 ${eave + 5} ${-w} ${eave} Z`);
  shingles(ctx, area, [-w, top, w, eave + 4], color, seed);
  beam(ctx, `M${-w + 10} ${top + 3} Q0 ${top + 9} ${w - 10} ${top}`, 5.5);
  beam(ctx, `M${-w} ${eave} Q0 ${eave + 6} ${w} ${eave - 2}`, 3.6);
  return top;
}

function sideHouse(ctx, b, seed, { roof, stone }) {
  const half = b.w * TILE / 2 - 4, depth = b.h * TILE, dx = doorX(b);
  if (stone) stoneWall(ctx, -half, half, -WALL, seed);
  else {
    plasterWall(ctx, -half, half, -WALL);
    beam(ctx, `M${-half + 2} 0 V${-WALL} M${half - 2} 0 V${-WALL} M${-half} -26 H${half}`, 4.6);
    beam(ctx, `M${-half + 4} -2 L${-half + 20} -25 M${half - 4} -2 L${half - 20} -25`, 3.4);
  }
  footing(ctx, -half, half, seed + 3);
  facadeWindows(ctx, b, half, dx);
  door(ctx, dx);
  const top = sideRoof(ctx, half, depth, roof, seed);
  // água-furtada com luz
  const mx = b.w > 3 ? -half * 0.42 : -4, my = -depth * 0.62;
  part(ctx, shape(`M${mx - 13} ${my + 16} V${my - 5} L${mx} ${my - 19} L${mx + 13} ${my - 5} V${my + 16} Z`), '#6b5e4c', { depth: 3 });
  window(ctx, mx, my + 4, 10, 13);
  beam(ctx, `M${mx - 18} ${my} L${mx} ${my - 20} L${mx + 18} ${my}`, 5);
  chimney(ctx, half - 20, top - 12);
  moss(ctx, half * 0.45, -WALL - 4, 11);
  moss(ctx, half * 0.1, top + 22, 8);
  lantern(ctx, dx + 25, -36);
}

// Casa de empena: o triângulo de madeira fica de frente e o telhado corre para trás.
function gableHouse(ctx, b, seed, { roof }) {
  const half = b.w * TILE / 2 - 4, dx = doorX(b), w = half + EAVE;
  const apex = -WALL - half * 0.86, eave = -WALL + 9, back = Math.max(26, b.h * TILE + RISE + apex);
  const left = shape(`M${-w} ${eave} L0 ${apex - 9} V${apex - 9 - back} L${-w} ${apex - back} Z`);
  const right = shape(`M${w} ${eave} L0 ${apex - 9} V${apex - 9 - back} L${w} ${apex - back} Z`);
  shingles(ctx, left, [-w, apex - 9 - back, 0, eave], roof, seed);
  shingles(ctx, right, [0, apex - 9 - back, w, eave], roof, seed + 5);
  flat(ctx, right, 'rgba(12,6,26,0.34)');
  beam(ctx, `M0 ${apex - 8} V${apex - 9 - back}`, 5);
  chimney(ctx, -half * 0.5, apex - back * 0.5 - 12);
  const front = shape(`M${-half} 0 V${-WALL + 4} L0 ${apex} L${half} ${-WALL + 4} V0 Z`);
  part(ctx, front, '#7d6f5a', { depth: 5, shine: false });
  beam(ctx, `M${-half} ${-WALL + 4} H${half} M${-half + 2} 0 V${-WALL + 4} M${half - 2} 0 V${-WALL + 4}`, 4.8);
  beam(ctx, `M0 ${apex + 6} V${-WALL + 4} M${-half * 0.62} ${-WALL + 2} L0 ${apex + half * 0.52} L${half * 0.62} ${-WALL + 2}`, 3.6);
  window(ctx, 0, (apex - WALL) / 2 + 9, 11, 14);
  footing(ctx, -half, half, seed + 3);
  facadeWindows(ctx, b, half, dx);
  door(ctx, dx);
  beam(ctx, `M${-w} ${eave + 2} L0 ${apex - 9} L${w} ${eave + 2}`, 7);
  moss(ctx, -half * 0.55, eave - back * 0.55, 10);
  lantern(ctx, dx - 21, -36);
}

function tavern(ctx, b, seed) {
  sideHouse(ctx, b, seed, { roof: '#5b2a2c', stone: false });
  // placa do bar: madeira, caneca e corrente
  const x = -46, y = -50;
  beam(ctx, `M${x - 20} ${y} H${x + 20}`, 4);
  stroke(ctx, shape(`M${x - 13} ${y + 2} v8 M${x + 13} ${y + 2} v8`), INK, 2.4);
  part(ctx, shape(`M${x - 19} ${y + 9} L${x + 18} ${y + 8} L${x + 19} ${y + 31} L${x - 18} ${y + 32} Z`), '#5a3c28', { depth: 3 });
  part(ctx, shape(`M${x - 7} ${y + 14} h12 v13 h-12 z`), '#c08f3e', { depth: 2 });
  stroke(ctx, shape(`M${x + 6} ${y + 17} q6 3 0 7`), '#c08f3e', 2.4);
  flat(ctx, shape(`M${x - 8} ${y + 15} q3 -5 6 -2 q4 -4 8 1 v3 h-14 z`), '#e6dcc4');
  // barris ao lado da porta
  for (const [bx, r] of [[38, 11], [57, 10]]) {
    part(ctx, shape(`M${bx - r} 2 Q${bx - r - 3} -12 ${bx - r + 1} -24 H${bx + r - 1} Q${bx + r + 3} -12 ${bx + r} 2 Z`), '#5a3c28', { depth: 3.4 });
    stroke(ctx, shape(`M${bx - r - 1} -7 H${bx + r + 1} M${bx - r - 1} -17 H${bx + r + 1}`), IRON, 2.4);
    part(ctx, oval(bx, -24, r - 1, 3.4), '#6d4c34', { depth: 1 });
  }
}

function tower(ctx, b, seed) {
  const half = b.w * TILE / 2 - 4, top = -178;
  part(ctx, shape(`M${-half - 6} 4 L${-half + 4} ${top} H${half - 4} L${half + 6} 4 Z`), '#4c4a5c', { depth: 12, shine: false });
  ctx.save();
  ctx.clip(shape(`M${-half - 4} 2 L${-half + 5} ${top} H${half - 5} L${half + 4} 2 Z`));
  for (let i = 0; i < 5; i++) stoneSpeckle(ctx, half, top + i * 36, seed + i);
  ctx.restore();
  for (const y of [-62, -122]) part(ctx, shape(`M${-half - 4} ${y} Q0 ${y + 9} ${half + 4} ${y} V${y + 7} Q0 ${y + 16} ${-half - 4} ${y + 7} Z`), '#5d5b70', { depth: 2 });
  door(ctx, 0, 24, 36);
  for (const [x, y] of [[0, -88], [-20, -150], [20, -150]]) {
    glow(ctx, x, y, 28, 'rgba(160,90,255,0.6)');
    part(ctx, shape(`M${x - 8} ${y + 11} V${y - 5} Q${x} ${y - 17} ${x + 8} ${y - 5} V${y + 11} Z`), '#c79bff', { depth: 2.4 });
    stroke(ctx, shape(`M${x} ${y - 10} V${y + 11} M${x - 8} ${y + 2} H${x + 8}`), INK, 1.8);
  }
  const roof = shape(`M${-half - 14} ${top + 8} Q${-half * 0.4} ${top - 44} 4 ${top - 104} Q${half * 0.5} ${top - 44} ${half + 14} ${top + 8} Q0 ${top + 24} ${-half - 14} ${top + 8} Z`);
  shingles(ctx, roof, [-half - 14, top - 104, half + 14, top + 18], '#3f2f63', seed);
  stroke(ctx, shape(`M4 ${top - 102} V${top - 116}`), INK, 4);
  glow(ctx, 4, top - 119, 24, 'rgba(180,110,255,0.8)');
  part(ctx, shape(`M4 ${top - 130} l7 10 l-7 11 l-7 -11 z`), '#b583ff', { depth: 2 });
}

function stoneSpeckle(ctx, half, y, seed) {
  for (let i = 0; i < 6; i++) {
    const x = -half + ((seed * 37 + i * 53) % 97) / 97 * half * 1.8;
    part(ctx, shape(`M${x} ${y + (i * 13) % 30} h13 l1 7 h-15 z`), '#5d5b70', { depth: 1.4, line: 0.9 });
  }
}

const STYLES = {
  timber: (ctx, b, seed) => sideHouse(ctx, b, seed, { roof: CLAY, stone: false }),
  stone: (ctx, b, seed) => sideHouse(ctx, b, seed, { roof: SLATE, stone: true }),
  gable: (ctx, b, seed) => gableHouse(ctx, b, seed, { roof: seed % 2 ? THATCH : CLAY }),
  tavern,
  tower
};

export function paintHouse(ctx, b) { STYLES[b.style](ctx, b, b.x * 31 + b.y * 17); }
