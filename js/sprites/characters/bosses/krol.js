import { INK, part, flat, stroke, shape, oval, limb } from '../../engine/ink.js';

const SKIN = '#55642f', FUR = '#6a4a34', BONE = '#cbbd98', PAINT = '#8f1f22', STONE = '#7b8090', LEATHER = '#54372a', CORD = '#c79a5a';

function leg(ctx, x, step) {
  const lift = Math.max(0, step) * 5, fx = x + step * 7;
  part(ctx, limb(x, -30, fx, -13 - lift, 11, 8.5), SKIN, { depth: 4 });
  part(ctx, shape(`M${fx - 9} ${-19 - lift} h18 l1 9 h-20 z`), FUR, { depth: 3 });
  part(ctx, shape(`M${fx - 9} ${-11 - lift} h15 q9 3 8 11 h-24 z`), SKIN, { depth: 3 });
  for (const t of [4, 8.6, 13]) flat(ctx, shape(`M${fx + t - 1.6} ${-0.4 - lift} l1.8 -4.4 l2.2 4.4 z`), BONE);
}

function club(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  part(ctx, limb(-14, 0, 44, 0, 3.4, 4.6), LEATHER, { depth: 2 });
  part(ctx, shape('M36 -14 L48 -20 L64 -15 L69 0 L62 15 L47 19 L36 12 L33 0 Z'), STONE, { depth: 6 });
  stroke(ctx, shape('M52 -16 L49 -6 L57 1 L53 12'), '#454a5e', 1.6);
  stroke(ctx, shape('M39 -14 L47 17 M46 -18 L38 13'), INK, 4.6);
  stroke(ctx, shape('M39 -14 L47 17 M46 -18 L38 13'), CORD, 2.8);
  part(ctx, shape('M62 -14 L77 -18 L68 -6 Z'), BONE, { depth: 1.6 });
  part(ctx, shape('M62 14 L76 19 L68 6 Z'), BONE, { depth: 1.6 });
  ctx.restore();
}

function fist(ctx, x, y) {
  part(ctx, oval(x, y, 9.5, 9), SKIN, { depth: 3 });
  stroke(ctx, shape(`M${x - 2} ${y + 4} l1 4 M${x + 2.6} ${y + 3.4} l1.4 4`), INK, 1.2);
}

function arm(ctx, sx, sy, ex, ey, hx, hy) {
  part(ctx, limb(sx, sy, ex, ey, 12, 9), SKIN, { depth: 4.4 });
  part(ctx, limb(ex, ey, hx, hy, 9.4, 8), SKIN, { depth: 3.6 });
  const mx = (ex + hx) / 2, my = (ey + hy) / 2;
  part(ctx, limb(mx, my, hx, hy, 9.6, 9), LEATHER, { depth: 3 });
}

// Poses do braço da clava: andando, preparando o golpe e batendo no chão.
const SWING = {
  move: { elbow: [47, -46], hand: [50, -28], angle: -1.15 },
  raise: { elbow: [43, -86], hand: [25, -104], angle: -2.5 },
  slam: { elbow: [47, -45], hand: [55, -30], angle: 0.5 }
};

export const krol = {
  box: { left: 78, right: 130, top: 182, bottom: 28 },
  paint(ctx, { bob, step, pose }) {
    const { elbow, hand, angle } = SWING[pose];
    const lean = pose === 'slam' ? 5 : pose === 'raise' ? -4 : 0;
    leg(ctx, -17, -step);
    leg(ctx, 17, step);
    ctx.save();
    ctx.translate(lean, bob);
    if (pose === 'raise') club(ctx, hand[0], hand[1], angle);
    // manto de pele nas costas
    part(ctx, shape('M-40 -80 Q-46 -46 -36 -24 L-29 -32 L-23 -20 L-15 -31 L14 -31 L22 -20 L29 -32 L37 -24 Q46 -50 40 -80 Z'), '#4a3329', { depth: 5 });
    // tronco
    part(ctx, shape('M-37 -80 Q0 -93 38 -80 Q38 -58 27 -45 Q26 -30 20 -24 Q0 -17 -20 -24 Q-26 -30 -27 -45 Q-38 -58 -37 -80 Z'), SKIN, { depth: 8 });
    stroke(ctx, shape('M1 -80 L0 -32 M-27 -61 Q-13 -51 -1 -58 Q13 -51 28 -61 M-13 -46 Q0 -42 14 -46 M-12 -37 Q0 -33 13 -37'), '#3b4a2a', 2);
    // pintura de guerra
    stroke(ctx, shape('M-26 -74 L-13 -63 M-28 -67 L-17 -58 M27 -74 L14 -63 M29 -67 L18 -58'), PAINT, 3.4);
    // cinto e tanga
    part(ctx, shape('M-22 -30 Q0 -23 23 -30 L27 -13 L19 -17 L15 -6 L7 -13 L1 -1 L-6 -13 L-14 -6 L-19 -17 L-27 -13 Z'), FUR, { depth: 4 });
    part(ctx, shape('M-24 -33 Q0 -25 25 -33 L25 -25 Q0 -17 -24 -25 Z'), LEATHER, { depth: 2.4 });
    part(ctx, shape('M-7 -32 Q1 -36 9 -32 Q11 -24 6 -21 L6 -17 H-4 L-4 -21 Q-9 -24 -7 -32 Z'), BONE, { depth: 2.4 });
    flat(ctx, oval(-2.6, -26, 2.3, 2.6), INK);
    flat(ctx, oval(4.8, -26, 2.3, 2.6), INK);
    // braço livre
    arm(ctx, -37, -72, -50, -51, -47 - step * 2, -31);
    fist(ctx, -46 - step * 2, -25);
    // cabeça baixa entre os ombros
    part(ctx, shape('M-15 -82 Q-17 -99 1 -101 Q20 -99 20 -84 Q20 -70 9 -66 Q-3 -64 -11 -70 Q-15 -75 -15 -82 Z'), SKIN, { depth: 5 });
    part(ctx, shape('M-13 -90 L-31 -97 L-27 -83 L-14 -79 Z'), SKIN, { depth: 2.4 });
    part(ctx, shape('M18 -90 L34 -97 L31 -83 L19 -79 Z'), SKIN, { depth: 2.4 });
    stroke(ctx, shape('M-25 -84 a3.4 3.4 0 1 0 3 5'), '#e0a93a', 1.8);
    flat(ctx, shape('M-9 -88 L4 -83.6 L-2 -80 Q-7 -81 -9 -88 Z M19 -88 L9 -83.6 L13 -80 Q18 -81 19 -88 Z'), '#ffcf3a');
    flat(ctx, oval(0, -83.4, 1.3, 1.8), INK);
    flat(ctx, oval(13, -83.4, 1.3, 1.8), INK);
    stroke(ctx, shape('M-11 -91 L4 -85.6 M21 -91 L9 -85.6'), INK, 3);
    part(ctx, shape('M2 -83 Q12 -83 12 -77 Q6 -74 0 -77 Z'), SKIN, { depth: 1.8 });
    part(ctx, shape('M-11 -75 Q4 -70 18 -75 Q17 -65 8 -63 Q-4 -62 -11 -75 Z'), '#47542a', { depth: 2.4 });
    stroke(ctx, shape('M-9 -73.6 Q4 -69 16 -73.6'), INK, 1.8);
    part(ctx, shape('M-8 -71 L-10 -83 L-3 -71 Z'), BONE, { depth: 1.4 });
    part(ctx, shape('M11 -71 L17 -83 L16 -72 Z'), BONE, { depth: 1.4 });
    // cocar: crânio de cervo com galhadas e penas
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(2, -101);
      ctx.scale(s, 1);
      part(ctx, shape('M9 -2 Q22 -8 25 -26 L22 -39 L29 -29 L37 -37 L32 -23 L43 -22 L31 -16 Q24 -3 11 6 Z'), BONE, { depth: 2.6 });
      ctx.restore();
    }
    part(ctx, shape('M-1 -106 L-7 -127 L1 -120 L3 -132 L7 -120 L14 -126 L7 -106 Z'), PAINT, { depth: 3 });
    part(ctx, shape('M-16 -95 Q-14 -111 3 -112 Q20 -111 21 -95 Q12 -100 8 -93 L3 -87 L-3 -93 Q-8 -100 -16 -95 Z'), BONE, { depth: 3.6 });
    flat(ctx, shape('M-8 -103 q4 -3 6 1 q-3 4 -6 -1 z M13 -103 q-4 -3 -6 1 q3 4 6 -1 z'), INK);
    // ombreira de pele com presas
    part(ctx, shape('M-24 -90 Q-49 -92 -54 -68 L-46 -71 L-43 -60 L-35 -68 L-28 -59 L-24 -69 L-16 -66 Q-15 -82 -24 -90 Z'), FUR, { depth: 5 });
    part(ctx, shape('M27 -90 Q50 -92 55 -68 L47 -71 L43 -60 L36 -68 L29 -59 L26 -69 L20 -67 Q18 -82 27 -90 Z'), FUR, { depth: 5 });
    for (const [x, y, d] of [[-49, -80, -1], [-41, -88, -1], [50, -80, 1], [42, -88, 1]]) part(ctx, shape(`M${x - 4} ${y + 3} L${x + d * 10} ${y - 11} L${x + 4} ${y + 1} Z`), BONE, { depth: 1.6 });
    // braço da clava
    if (pose !== 'raise') club(ctx, hand[0], hand[1], angle);
    arm(ctx, 38, -73, elbow[0], elbow[1], hand[0], hand[1]);
    fist(ctx, hand[0], hand[1]);
    ctx.restore();
  }
};
