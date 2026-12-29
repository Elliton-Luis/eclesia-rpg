import { INK, part, flat, stroke, shape, oval, limb, poly, glow } from '../engine/ink.js';
import { SKIN, BONE, IRON, cross, hand } from './clergy-parts.js';

const LEATHER = '#4a3226', APRON = '#60402a', BRASS = '#9a6d35', STEEL = '#626a7c', LENS = '#8fe8ff', GLOVE = '#2f2422';

function leg(ctx, x, step) {
  const lift = Math.max(0, step) * 3.2, fx = x + step * 5;
  part(ctx, limb(x, -19, fx, -6 - lift, 4.8, 4), '#33303a');
  part(ctx, shape(`M${fx - 5} ${-11 - lift} h9 v4.4 l5 6 h-14 z`), LEATHER, { depth: 1.8 });
  part(ctx, shape(`M${fx + 2} ${-6 - lift} q6 0 7 5.4 h-7 z`), IRON, { depth: 1 });
}

// Caldeira nas costas: a fornalha que move os engenhos dele.
function boiler(ctx, bob) {
  part(ctx, shape(`M-23 ${-52 + bob} h6 v12 h-6 z`), IRON, { depth: 1.6 });
  part(ctx, shape(`M-25 ${-54 + bob} h10 v3.4 h-10 z`), BRASS, { depth: 1 });
  part(ctx, shape(`M-27 ${-40 + bob} Q-17 ${-46 + bob} -7 ${-40 + bob} V${-18 + bob} Q-17 ${-13 + bob} -27 ${-18 + bob} Z`), BRASS, { depth: 4 });
  stroke(ctx, shape(`M-27 ${-35 + bob} Q-17 ${-39 + bob} -7 ${-35 + bob} M-27 ${-21 + bob} Q-17 ${-17 + bob} -7 ${-21 + bob}`), INK, 1.4);
  glow(ctx, -20, -28 + bob, 11, 'rgba(255,130,30,0.7)');
  flat(ctx, oval(-20, -28 + bob, 4.2), INK);
  flat(ctx, shape(`M-23 ${-29 + bob} h6 v1.6 h-6 z M-23 ${-26 + bob} h6 v1.6 h-6 z`), '#ff9a3c');
}

function head(ctx) {
  part(ctx, shape('M-7 -45 Q-8 -61 4 -62 Q15 -61 14.6 -50 Q14 -40 6 -38 Q-2 -38 -7 -45 Z'), SKIN, { depth: 3 });
  // barba curta, chamuscada
  part(ctx, shape('M-8 -51 L-4 -46 L2 -45.4 L14 -46.6 L14 -40 L10 -34 L6 -36 L3 -32 L-1 -36 L-6 -38 Z'), '#3d2a24', { depth: 2.2 });
  part(ctx, shape('M13 -52 l4 4.4 l-4 1.4 z'), SKIN, { depth: 0.8, line: 0.9 });
  part(ctx, shape('M-10 -53 Q-12 -69 4 -70 Q18 -69 16 -55 L10 -57 L-3 -56 L-5 -44 Q-10 -44 -10 -53 Z'), LEATHER, { depth: 3.2 });
  stroke(ctx, shape('M3 -70 Q-1 -63 1 -57'), INK, 1);
  part(ctx, shape('M-10 -57 L16 -58 L16 -53 L-9 -52 Z'), '#2a1d1a', { depth: 1 });
  for (const [x, r] of [[2, 5.4], [11.4, 4.6]]) {
    glow(ctx, x, -54, r * 2, 'rgba(90,210,255,0.6)');
    part(ctx, oval(x, -54, r), BRASS, { depth: 1.4 });
    flat(ctx, oval(x, -54, r * 0.62), '#1d5a72');
    flat(ctx, oval(x - 0.8, -54.8, r * 0.36), LENS);
  }
}

function gear(ctx, x, y, r) {
  let d = '';
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2, k = i % 4 < 2 ? r : r * 0.76;
    d += `${i ? 'L' : 'M'}${x + Math.cos(a) * k} ${y + Math.sin(a) * k} `;
  }
  part(ctx, shape(`${d}Z`), BRASS, { depth: 1.8 });
  flat(ctx, oval(x, y, r * 0.3), INK);
}

export const inventor = {
  box: { left: 38, right: 32, top: 84, bottom: 5 },
  portrait: { y: 110, scale: 1.45 },
  paint(ctx, { bob, step }) {
    boiler(ctx, bob);
    leg(ctx, -5.6, -step);
    leg(ctx, 5.6, step);
    ctx.save();
    ctx.translate(0, bob);
    part(ctx, shape('M-12 -41 Q0 -45 13 -41 L12 -19 Q0 -14 -11 -19 Z'), '#4d4650', { depth: 3.4 });
    part(ctx, shape('M-7.6 -38 H9 L11 -12 L6 -10 L1 -12 L-4 -9.6 L-10 -12 Z'), APRON, { depth: 3 });
    part(ctx, shape('M-4 -36 H6 V-25 H-4 Z'), BONE, { depth: 1.4 });
    cross(ctx, 1, -30, 8.4, '#7a1a24');
    part(ctx, shape('M-11.6 -23 Q0 -20 12.4 -23 L12 -19 Q0 -16 -11.4 -19 Z'), '#2a1d1a', { depth: 1 });
    for (const x of [-7.6, 6]) part(ctx, shape(`M${x - 2.6} -20.6 h5.6 v6 h-5.6 z`), LEATHER, { depth: 1.2 });
    stroke(ctx, shape('M-9 -40 Q-6 -30 -9 -24'), INK, 3.6);
    stroke(ctx, shape('M-9 -40 Q-6 -30 -9 -24'), BRASS, 1.8);
    part(ctx, limb(-11, -37, -15, -24, 4.6, 4), '#4d4650', { depth: 1.8 });
    part(ctx, limb(-15, -25, -15.4, -19, 4.8, 4.4), GLOVE, { depth: 1.6 });
    part(ctx, shape('M8 -43 Q20 -47 21 -33 Q14 -29 8 -34 Z'), STEEL, { depth: 2.6 });
    gear(ctx, 14, -37, 5);
    part(ctx, limb(13, -32, 16, -25, 4.4, 4), GLOVE, { depth: 1.6 });
    head(ctx);
    ctx.restore();
  }
};

export const hammer = {
  box: { left: 22, right: 72, top: 28, bottom: 28 },
  paint(ctx) {
    part(ctx, limb(-14, 0, 44, 0, 2.6), LEATHER, { depth: 1.2 });
    for (const x of [-12, 8, 26]) part(ctx, shape(`M${x} -3.6 h4 v7.2 h-4 z`), IRON, { depth: 1 });
    part(ctx, shape('M35 -17 H59 L62 -14 V14 L59 17 H35 L32 14 V-14 Z'), BRASS, { depth: 5 });
    part(ctx, shape('M31 -23 H63 L61 -14 H33 Z'), STEEL, { depth: 2.4 });
    part(ctx, shape('M33 14 H61 L63 23 H31 Z'), STEEL, { depth: 2.4 });
    // brasa presa na cabeça do martelo
    glow(ctx, 47, 0, 13, 'rgba(255,130,30,0.75)');
    flat(ctx, oval(47, 0, 6.6), INK);
    flat(ctx, shape('M42.4 -3 h9.2 v1.8 h-9.2 z M41.6 0.2 h10.8 v1.8 h-10.8 z M43 3.4 h8 v1.6 h-8 z'), '#ff9a3c');
    for (const [x, y] of [[37, -10], [57, -10], [37, 10], [57, 10]]) flat(ctx, oval(x, y, 1.5), INK);
    part(ctx, poly(62, -4, 70, 0, 62, 4), STEEL, { depth: 1.2 });
    part(ctx, oval(0, 0, 4.6, 5), GLOVE, { depth: 1.6 });
  }
};
