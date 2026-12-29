import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';
import { seeded } from '../buildings/parts.js';
import { cross, GOLD, SKIN } from '../characters/clergy-parts.js';

const PEW = '#4a2f22', LINEN = '#c9bfa8', WAX = '#d8cdb0';
const CLOTHES = ['#4a3f38', '#3a4437', '#53383a', '#3b3f54', '#5a4c36', '#40354a'];
const HAIR = ['#3a2a22', '#5b3d28', '#77727c', '#2b2430', '#7a5636'];

export function candle(ctx, x, y, h = 14) {
  part(ctx, shape(`M${x - 2.2} ${y} v${-h} h4.4 v${h} z`), WAX, { depth: 1, line: 0.9 });
  glow(ctx, x, y - h - 4, 20, 'rgba(255,180,80,0.6)');
  flat(ctx, shape(`M${x} ${y - h - 9} Q${x + 3} ${y - h - 3} ${x} ${y - h} Q${x - 3} ${y - h - 3} ${x} ${y - h - 9} Z`), '#ffd98a');
}

export function paintAltar(ctx) {
  flat(ctx, oval(0, 0, 54, 7), 'rgba(8,4,16,0.5)');
  part(ctx, shape('M-44 0 V-26 H44 V0 Z'), '#5b5566', { depth: 4 });
  for (const x of [-30, 30]) part(ctx, shape(`M${x - 8} -3 V-17 Q${x} -26 ${x + 8} -17 V-3 Z`), '#3b3646', { depth: 1.6 });
  part(ctx, shape('M-50 -26 V-34 H50 V-26 Z'), '#726a7c', { depth: 2 });
  part(ctx, shape('M-49 -36 H49 V-29 L46 -20 L40 -28 H18 V-5 L0 1 L-18 -5 V-28 H-40 L-46 -20 L-49 -29 Z'), LINEN, { depth: 3 });
  stroke(ctx, shape('M-15 -9 L0 -3.6 L15 -9 M-47 -31 H47'), GOLD, 1.8);
  cross(ctx, 0, -18, 17, '#7a1a26');
  for (const x of [-42, -31, -20, 20, 31, 42]) candle(ctx, x, -35, 11 + Math.abs(x) * 0.16);
  // livro aberto e cálice
  part(ctx, shape('M-14 -36 L-1 -34 L12 -36 V-42 L-1 -40 L-14 -42 Z'), '#e0d6bd', { depth: 1.2 });
  part(ctx, shape('M-6 -44 h12 q0 8 -4.6 9 v5 h3.6 v2.4 h-10 v-2.4 h3.6 v-5 q-4.6 -1 -4.6 -9 z'), GOLD, { depth: 1.6 });
}

// Fiel visto de costas, voltado para o altar.
function faithful(ctx, x, rnd) {
  const cloth = CLOTHES[Math.floor(rnd() * CLOTHES.length)], kind = rnd(), tall = -rnd() * 5, bow = rnd() < 0.4 ? 3 : 0;
  part(ctx, shape(`M${x - 11} -8 V${-22 + tall} Q${x - 10} ${-31 + tall} ${x} ${-32 + tall} Q${x + 10} ${-31 + tall} ${x + 11} ${-22 + tall} V-8 Z`), cloth, { depth: 3 });
  const y = -38 + tall + bow;
  if (kind < 0.35) {
    part(ctx, shape(`M${x - 9} ${y + 9} Q${x - 11} ${y - 7} ${x} ${y - 11} Q${x + 11} ${y - 7} ${x + 9} ${y + 9} Q${x} ${y + 13} ${x - 9} ${y + 9} Z`), cloth, { depth: 2.6 });
  } else {
    part(ctx, oval(x, y, 7.6, 8.4), kind < 0.5 ? SKIN : HAIR[Math.floor(rnd() * HAIR.length)], { depth: 2.4 });
    if (kind > 0.8) part(ctx, shape(`M${x - 8} ${y - 2} Q${x - 9} ${y + 12} ${x - 5} ${y + 14} H${x + 5} Q${x + 9} ${y + 12} ${x + 8} ${y - 2} Z`), HAIR[Math.floor(rnd() * HAIR.length)], { depth: 2 });
    else part(ctx, shape(`M${x - 8} ${y + 7} Q${x} ${y + 12} ${x + 8} ${y + 7} L${x + 9} ${y + 11} Q${x} ${y + 16} ${x - 9} ${y + 11} Z`), cloth, { depth: 1.4 });
  }
}

// Banco de 3 tiles. A origem é o meio, no chão.
export function paintPew(ctx, seed) {
  const rnd = seeded(seed);
  for (let i = 0; i < 20; i++) rnd();
  flat(ctx, oval(0, 0, 50, 5), 'rgba(8,4,16,0.5)');
  for (const x of [-33, -11, 11, 33]) if (rnd() < 0.8) faithful(ctx, x + (rnd() - 0.5) * 4, rnd);
  part(ctx, shape('M-46 0 V-19 H46 V0 Z'), PEW, { depth: 3 });
  stroke(ctx, shape('M-23 -14 V-2 M0 -14 V-2 M23 -14 V-2'), INK, 1.2);
  part(ctx, shape('M-48 -17 V-22.5 H48 V-17 Z'), '#5d3d2b', { depth: 1.6 });
  for (const s of [-1, 1]) part(ctx, shape(`M${s * 44} 1 V-24 Q${s * 47} -30 ${s * 50} -24 V1 Z`), '#5d3d2b', { depth: 1.8 });
}

// Tocheiro alto que ladeia o altar.
export function paintCandelabrum(ctx) {
  flat(ctx, oval(0, 0, 12, 4), 'rgba(8,4,16,0.5)');
  part(ctx, shape('M-8 0 L-2 -7 V-44 H2 V-7 L8 0 Z'), GOLD, { depth: 1.6 });
  part(ctx, shape('M-17 -44 Q-15 -36 0 -36 Q15 -36 17 -44 L13 -45 Q10 -41 0 -41 Q-10 -41 -13 -45 Z'), GOLD, { depth: 1.4 });
  candle(ctx, -15, -45, 9);
  candle(ctx, 0, -43, 14);
  candle(ctx, 15, -45, 9);
}
