import { INK, part, flat, stroke, shape, oval, limb, poly, glow } from '../engine/ink.js';

const STEEL = '#626a7c', DARK_STEEL = '#3a3f50', CLOTH = '#a3977f', BLOOD = '#6e1420', CAPE = '#4a1220';
const BRASS = '#94703a', LEATHER = '#3f2a24', EMBER = '#ff7a2e';

function leg(ctx, x, step) {
  const lift = Math.max(0, step) * 3.4, fx = x + step * 5;
  part(ctx, limb(x, -19, fx, -6 - lift, 4.6, 3.6), DARK_STEEL);
  part(ctx, shape(`M${fx - 3.6} ${-14 - lift} l4 -2.4 l4 2.4 l-1 5 h-6 z`), STEEL, { depth: 1.6 });
  part(ctx, shape(`M${fx - 4.6} ${-6 - lift} h7.4 l5.4 5.6 h-12.8 z`), STEEL, { depth: 1.8 });
}

function shield(ctx) {
  ctx.save();
  ctx.translate(-14, -22);
  ctx.rotate(0.08);
  const face = shape('M-9 -12 L0 -14.5 L9 -12 Q10 5 0 17 Q-10 5 -9 -12 Z');
  part(ctx, face, STEEL, { depth: 2.4 });
  ctx.save();
  ctx.scale(0.78, 0.8);
  part(ctx, face, '#2c2733', { depth: 3, line: 1 });
  ctx.restore();
  flat(ctx, shape('M-1.4 -9 h2.8 v5 h4 v2.8 h-4 v11 h-2.8 v-11 h-4 v-2.8 h4 z'), CLOTH);
  // talhos de batalha
  stroke(ctx, shape('M-6 -9 L1 1 M3 -11 L6.4 -5 M-5 4 L-1 9'), INK, 1.3);
  stroke(ctx, shape('M-5.4 -9.4 L1.4 0.4'), '#8f97a8', 0.5);
  ctx.restore();
}

function helm(ctx) {
  // elmo fechado, afilado, com a viseira em cruz
  part(ctx, shape('M-10 -43 L-10.4 -55 Q-8 -65 1 -67 Q11 -65 12.4 -55 L12 -44 L6 -37.5 L-3 -38 Z'), STEEL, { depth: 3.6 });
  part(ctx, shape('M-1 -67 L4 -72 L6.6 -66 L7.6 -38.6 L4.4 -37.6 Z'), DARK_STEEL, { depth: 1.2 });
  flat(ctx, shape('M-2.6 -55.4 L13 -54.6 L12.6 -50.8 L-2 -51.4 Z'), '#07050a');
  glow(ctx, 2.4, -53, 5, 'rgba(255,110,40,0.8)');
  glow(ctx, 9.6, -52.8, 5, 'rgba(255,110,40,0.8)');
  flat(ctx, shape('M0.6 -53.8 l3.6 0.8 l-3.2 0.8 z M11.6 -53.4 l-3.4 0.8 l3 0.6 z'), EMBER);
  for (const y of [-47, -43.6]) for (const x of [0.6, 9.8]) flat(ctx, oval(x, y, 0.75), '#07050a');
  stroke(ctx, shape('M-7 -61 L-4 -56 M-8 -48 L-5 -45.6'), INK, 0.9);
}

export const warrior = {
  box: { left: 32, right: 30, top: 84, bottom: 5 },
  portrait: { y: 110, scale: 1.45 },
  paint(ctx, { bob, step }) {
    // capa em farrapos
    const sway = step * 2.4;
    part(ctx, shape(`M-6 ${-42 + bob} Q-19 ${-30 + bob} ${-21 - sway} -9 L${-17 - sway} -12 L${-17 - sway} -2 L-12 -9 L-9 -3 L-6 -10 L-1 -4 L3 -11 L7 ${-40 + bob} Z`), CAPE, { depth: 3 });
    leg(ctx, -5, -step);
    leg(ctx, 5, step);
    ctx.save();
    ctx.translate(0, bob);
    // couraça e sobreveste rasgada
    part(ctx, shape('M-11 -41 Q0 -44 12 -41 L11 -20 Q0 -16 -10 -20 Z'), DARK_STEEL, { depth: 3 });
    part(ctx, shape('M-7 -40 Q1 -42 9 -40 L9 -12 L6.6 -16 L4.6 -8 L1 -15 L-2 -9 L-4 -15 L-8 -11 Z'), CLOTH, { depth: 3 });
    flat(ctx, shape('M0 -37 h2.8 v5 h4 v2.8 h-4 v8.4 h-2.8 v-8.4 h-4 v-2.8 h4 z'), BLOOD);
    flat(ctx, shape('M5 -19 q3 2 3.6 6 l-2 -3 l-1 5 l-1.6 -5 z M-7 -17 l2 4 l-2.4 2 z'), 'rgba(80,12,20,0.75)');
    part(ctx, shape('M-10.6 -25 Q0 -22 11.4 -25 L11.2 -21.6 Q0 -18.6 -10.4 -21.6 Z'), LEATHER, { depth: 1 });
    part(ctx, shape('M-0.6 -25 h4.6 v4.4 h-4.6 z'), BRASS, { depth: 1 });
    part(ctx, shape('M-9 -42 Q1 -46 11 -42 L9 -37 Q1 -35 -7 -37 Z'), '#2b2530', { depth: 1.8 });
    // ombreiras pontudas em lâminas
    part(ctx, shape('M6 -43 L17 -47 L20 -34 L15 -30 L6 -34 Z'), STEEL, { depth: 2.6 });
    part(ctx, shape('M8 -35 L19 -35 L17 -28 L10 -30 Z'), DARK_STEEL, { depth: 1.8 });
    part(ctx, shape('M-5 -43 L-18 -48 L-21 -35 L-15 -30 L-6 -34 Z'), STEEL, { depth: 2.6 });
    shield(ctx);
    helm(ctx);
    ctx.restore();
  }
};

export const sword = {
  box: { left: 16, right: 64, top: 13, bottom: 13 },
  paint(ctx) {
    // lâmina larga, com o fio lascado
    part(ctx, poly(8, -4.6, 24, -4.4, 26, -3, 28, -4.3, 47, -3.6, 60, 0, 48, 3.6, 38, 4, 36.4, 2.6, 34, 4.2, 8, 4.6), '#8b94a6', { depth: 2.8 });
    stroke(ctx, shape('M11 0 H44'), '#3b4152', 1.6);
    flat(ctx, shape('M42 -3.4 Q50 -3 55 -1.4 Q50 0.6 46 -0.6 Q44 1.6 41 0 Z'), 'rgba(110,16,28,0.85)');
    part(ctx, limb(-8, 0, 6, 0, 2.2), LEATHER, { depth: 1 });
    part(ctx, shape('M4 -11 L9 -9 L8.4 0 L9 9 L4 11 L3 0 Z'), DARK_STEEL, { depth: 1.4 });
    part(ctx, poly(-13, 0, -9.6, -3.4, -6.4, 0, -9.6, 3.4), BRASS, { depth: 1.2 });
    part(ctx, oval(0, 0, 4.4, 4.8), STEEL, { depth: 1.6 });
  }
};
