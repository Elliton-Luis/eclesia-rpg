import { INK, part, flat, stroke, shape, oval, limb, poly, glow } from '../engine/ink.js';
import { SKIN, BONE, IRON, VOID, cross, hand } from './clergy-parts.js';

const LEATHER = '#40302a', HOOD = '#2c3728', CAPE = '#232c22', STEEL = '#626a7c', RED = '#7a1a24', AMBER = '#ffc04a';

function leg(ctx, x, step) {
  const lift = Math.max(0, step) * 3.6, fx = x + step * 5.6;
  part(ctx, limb(x, -19, fx, -6 - lift, 4, 3.2), '#2d2a30');
  part(ctx, shape(`M${fx - 4} ${-13 - lift} h7.4 l0.6 7 l5 5.6 h-13 z`), LEATHER, { depth: 1.8 });
  stroke(ctx, shape(`M${fx - 3.6} ${-10 - lift} h7 M${fx - 3.6} ${-7 - lift} h7.6`), INK, 1);
}

function quiver(ctx) {
  ctx.save();
  ctx.translate(-12, -34);
  ctx.rotate(-0.42);
  for (const [x, y] of [[-4, -15], [0, -18], [4, -14]]) {
    part(ctx, limb(x, 0, x, y, 0.9), '#8a6a48', { depth: 0.6 });
    part(ctx, shape(`M${x} ${y + 5} l-3.4 -3 v-6 l3.4 3 l3.4 -3 v6 z`), RED, { depth: 1 });
  }
  part(ctx, shape('M-7 -5 H7 L5.4 20 Q0 23 -5.4 20 Z'), LEATHER, { depth: 2.6 });
  stroke(ctx, shape('M-6.8 -1 H6.8 M-5.6 14 H5.6'), STEEL, 1.8);
  ctx.restore();
}

function head(ctx) {
  part(ctx, shape('M-6 -44 Q-8 -61 4 -62 Q15 -61 14.6 -50 Q14 -40 6 -38 Q-2 -38 -6 -44 Z'), SKIN, { depth: 3 });
  flat(ctx, shape('M-6 -47 L-7 -64 L16 -64 L15.4 -48.6 L4 -47 Z'), VOID);
  // máscara de malha do Templo
  part(ctx, shape('M-6 -48.4 L15 -49.6 L14.6 -42 L8 -36.4 L0 -37.4 L-6 -42 Z'), STEEL, { depth: 2 });
  stroke(ctx, shape('M-4 -45 L14 -45.6 M-3 -41.6 L12.6 -42 M2 -48 V-38 M7.4 -48.6 V-37.6'), INK, 0.8);
  for (const x of [3, 10]) glow(ctx, x, -52.4, 5, 'rgba(255,170,40,0.75)');
  flat(ctx, shape('M0.4 -54 L5.4 -52.2 L1.2 -51 Z M12.8 -54 L8.2 -52.2 L12 -51 Z'), AMBER);
  // capuz pontudo e a pluma vermelha
  part(ctx, shape('M-4 -64 Q-17 -84 -30 -78 Q-22 -76 -20 -69 Q-14 -62 -6 -59 Z'), RED, { depth: 2.4 });
  part(ctx, shape('M-11 -38 Q-15 -52 -10 -61 Q-2 -69 10 -67 L20 -58 L15.6 -49 Q14 -58 5 -59.4 Q-4 -59 -4.4 -48 Q-4 -42 0 -38 Q-5 -34 -11 -38 Z'), HOOD, { depth: 3.4 });
  part(ctx, oval(-6, -61, 2.8), STEEL, { depth: 1 });
}

export const archer = {
  box: { left: 40, right: 32, top: 92, bottom: 5 },
  portrait: { y: 111, scale: 1.4 },
  paint(ctx, { bob, step }) {
    const sway = step * 2.6;
    part(ctx, shape(`M-6 ${-42 + bob} Q-20 ${-28 + bob} ${-20 - sway} -12 L${-15 - sway} -16 L${-14 - sway} -8 L-8 -14 L-4 -7 L2 -14 L6 ${-40 + bob} Z`), CAPE, { depth: 3 });
    leg(ctx, -5, -step);
    leg(ctx, 5, step);
    ctx.save();
    ctx.translate(0, bob);
    quiver(ctx);
    part(ctx, shape('M-10 -41 Q0 -44 11 -41 L10 -22 L12.6 -13 L6 -16 L2 -11 L-3 -16 L-11 -12 L-9.4 -22 Z'), LEATHER, { depth: 3 });
    part(ctx, shape('M-6 -40 H8 L7.4 -19 L4.6 -14.6 L1 -19 L-2.6 -15 L-5.6 -19 Z'), BONE, { depth: 2.4 });
    cross(ctx, 1, -30, 13, RED);
    part(ctx, shape('M-10 -24.6 Q0 -21.6 10.6 -24.6 L10.8 -21 Q0 -18 -10 -21 Z'), '#2a1d1a', { depth: 1 });
    stroke(ctx, shape('M-9 -40 L10 -23'), INK, 4.4);
    stroke(ctx, shape('M-9 -40 L10 -23'), '#6b4a34', 2.4);
    part(ctx, limb(-9, -37, -14, -24, 4, 3.4), HOOD, { depth: 1.6 });
    part(ctx, limb(-13.4, -27, -14.4, -20, 3.8, 3.2), LEATHER, { depth: 1.2 });
    hand(ctx, -14.6, -18, '#3a2a26');
    part(ctx, shape('M-12 -39 Q-9 -45 1 -44 Q11 -45 14 -38 Q8 -33 1 -35 Q-6 -33 -12 -39 Z'), HOOD, { depth: 2.2 });
    part(ctx, shape('M7 -42 L16 -43 L18 -34 L12 -31 L7 -34 Z'), STEEL, { depth: 2 });
    part(ctx, limb(11, -34, 16, -25, 3.8, 3.2), LEATHER, { depth: 1.4 });
    head(ctx);
    ctx.restore();
  }
};

export const bow = {
  box: { left: 18, right: 20, top: 38, bottom: 38 },
  tips: { x: -7, y: 31 },
  paint(ctx) {
    const curve = shape('M-7 -31 Q-3 -29 2 -21 Q9 -10 6 0 Q9 10 2 21 Q-3 29 -7 31');
    stroke(ctx, curve, INK, 6.4);
    stroke(ctx, curve, '#5a3c28', 4);
    stroke(ctx, shape('M-6 -30.4 Q-2 -28 2.4 -20 M7 -9 Q7 -4 5.4 -1'), '#8a6242', 1.3);
    for (const s of [-1, 1]) {
      part(ctx, shape(`M-10 ${s * 33} L-3.6 ${s * 31} L0 ${s * 24} L-4 ${s * 25} Z`), STEEL, { depth: 1.2 });
      part(ctx, poly(0.4, s * 18, 5.6, s * 19, 4, s * 23, -0.6, s * 21), IRON, { depth: 0.8 });
    }
    part(ctx, limb(6, -5, 6, 5, 3), '#7a1a24', { depth: 1 });
    hand(ctx, 5, 0, '#3a2a26');
  }
};

export const arrow = {
  box: { left: 14, right: 40, top: 6, bottom: 6 },
  paint(ctx) {
    part(ctx, limb(-6, 0, 28, 0, 1), '#8a6a48', { depth: 0.6 });
    part(ctx, poly(27, -3.4, 36, 0, 27, 3.4, 29, 0), '#a6afc0', { depth: 1 });
    part(ctx, shape('M-10 -3.6 L-3 -3.2 L1 0 L-3 3.2 L-10 3.6 L-7 0 Z'), '#7a1a24', { depth: 1 });
  }
};
