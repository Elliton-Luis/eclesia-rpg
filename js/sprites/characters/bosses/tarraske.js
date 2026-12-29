import { INK, part, flat, stroke, shape, oval, limb, glow } from '../../engine/ink.js';

const STEEL = '#4c5650', DARK = '#303834', BRASS = '#957238', SHELL = '#3c4a34', SPIKE = '#a99c7a', CAPE = '#5a1420', EYE = '#ff5a3a', HALO = 'rgba(255,60,30,0.75)';

function leg(ctx, x, step) {
  const lift = Math.max(0, step) * 5, fx = x + step * 6;
  part(ctx, limb(x, -38, fx, -18 - lift, 13, 11), DARK, { depth: 4 });
  part(ctx, shape(`M${fx - 13} ${-30 - lift} L${fx + 1} ${-39 - lift} L${fx + 14} ${-30 - lift} L${fx + 11} ${-19 - lift} H${fx - 11} Z`), STEEL, { depth: 4 });
  part(ctx, shape(`M${fx - 14} ${-17 - lift} H${fx + 11} L${fx + 24} ${-lift} H${fx - 15} Z`), STEEL, { depth: 4 });
  stroke(ctx, shape(`M${fx + 4} ${-16 - lift} L${fx + 9} ${-1 - lift}`), INK, 1.8);
}

function mace(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  part(ctx, limb(-20, 0, 48, 0, 4), '#3a2a26', { depth: 2 });
  for (let i = 0; i < 9; i++) {
    ctx.save();
    ctx.translate(64, 0);
    ctx.rotate(i / 9 * Math.PI * 2);
    part(ctx, shape('M-6 -17 L0 -34 L6 -17 Z'), SPIKE, { depth: 2 });
    ctx.restore();
  }
  part(ctx, oval(64, 0, 20), STEEL, { depth: 7 });
  stroke(ctx, shape('M52 -15 Q64 -8 77 -15 M46 3 Q64 11 83 3'), BRASS, 2.6);
  part(ctx, shape('M38 -7 h8 v14 h-8 z'), BRASS, { depth: 2 });
  ctx.restore();
}

// Escudo de casco: o nome dele vem da fera de carapaça.
function shellShield(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  const face = shape('M-24 -44 Q0 -56 24 -44 L30 -8 Q24 30 0 46 Q-24 30 -30 -8 Z');
  for (const [px, py, a] of [[-29, -22, -1.35], [-28, 12, -1.9], [0, -52, 0], [28, -22, 1.35], [27, 12, 1.9], [0, 45, 3.14]]) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a);
    part(ctx, shape('M-6 4 L0 -15 L6 4 Z'), SPIKE, { depth: 2 });
    ctx.restore();
  }
  part(ctx, face, BRASS, { depth: 4 });
  ctx.scale(0.84, 0.85);
  part(ctx, face, SHELL, { depth: 7 });
  const plates = shape('M0 -51 L0 -34 M-12 -30 L0 -36 L13 -30 L16 -10 L0 0 L-15 -10 Z M-12 -30 L-26 -36 M13 -30 L26 -36 M-15 -10 L-30 -4 M16 -10 L30 -4 M0 0 V20 M-13 14 L0 20 L14 14 M-13 14 L-24 20 M14 14 L25 20 M0 20 V44');
  stroke(ctx, plates, INK, 3);
  glow(ctx, 0, -17, 24, 'rgba(255,60,30,0.5)');
  part(ctx, shape('M0 -28 L9 -17 L0 -6 L-9 -17 Z'), '#b3271c', { depth: 3 });
  ctx.restore();
}

function helm(ctx) {
  part(ctx, shape('M-3 -132 Q-18 -156 -42 -150 Q-34 -146 -36 -138 Q-46 -138 -50 -128 Q-38 -130 -34 -120 Q-22 -128 -10 -124 Z'), CAPE, { depth: 4 });
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.translate(3, -118);
    ctx.scale(s, 1);
    part(ctx, shape('M14 -6 Q32 -8 35 -30 Q46 -8 32 5 Q24 11 14 8 Z'), SPIKE, { depth: 3 });
    ctx.restore();
  }
  part(ctx, shape('M-17 -100 L-18 -122 Q-14 -137 3 -138 Q21 -137 24 -122 L23 -100 L12 -88 L-5 -88 Z'), STEEL, { depth: 6 });
  flat(ctx, shape('M-13 -119 L4 -114 L21 -119 L20 -110.6 L-12 -110.6 Z'), '#0a0606');
  for (const x of [-4, 12]) { glow(ctx, x, -114, 10, HALO); flat(ctx, shape(`M${x - 4} -115.4 h7.6 l-1.6 3.4 h-4.6 z`), EYE); }
  part(ctx, shape('M1 -139 h6 l2 36 l-5 13 l-5 -13 z'), BRASS, { depth: 1.8 });
  // grade em forma de mandíbula
  for (const x of [-10, -5, 13, 18]) stroke(ctx, shape(`M${x} -106 V-95`), INK, 2.2);
}

const SWING = {
  move: { elbow: [59, -62], hand: [62, -40], angle: -1.2 },
  raise: { elbow: [64, -112], hand: [46, -134], angle: -2.2 },
  slam: { elbow: [62, -58], hand: [72, -40], angle: 0.45 }
};

export const tarraske = {
  box: { left: 104, right: 172, top: 240, bottom: 42 },
  height: 152,
  paint(ctx, { bob, step, pose }) {
    const { elbow, hand, angle } = SWING[pose];
    ctx.save();
    ctx.translate(0, bob);
    if (pose === 'raise') mace(ctx, hand[0], hand[1], angle);
    const s = step * 3;
    part(ctx, shape(`M-38 -100 Q-58 -54 ${-52 - s} -8 L${-42 - s} -18 L${-34 - s} -3 L${-22 - s} -16 L20 -16 L${32 - s} -3 L${40 - s} -18 L${50 - s} -8 Q56 -54 42 -100 Z`), CAPE, { depth: 6 });
    ctx.restore();
    leg(ctx, -21, -step);
    leg(ctx, 21, step);
    ctx.save();
    ctx.translate(0, bob);
    part(ctx, shape('M-44 -100 Q0 -114 47 -100 Q48 -72 32 -54 L30 -34 Q0 -24 -28 -34 L-30 -54 Q-46 -72 -44 -100 Z'), STEEL, { depth: 10 });
    stroke(ctx, shape('M2 -104 V-56 M-34 -76 Q-14 -64 2 -72 Q20 -64 37 -76 M-29 -56 Q2 -46 32 -56'), INK, 2.2);
    stroke(ctx, shape('M-40 -92 Q-14 -78 2 -86 Q22 -78 43 -92'), BRASS, 3);
    // saiote de placas
    for (const [x, w] of [[-25, 17], [-8, 18], [10, 17]]) part(ctx, shape(`M${x} -40 h${w} l1 22 l${-w / 2 - 1} 8 l${-w / 2 - 1} -8 z`), DARK, { depth: 3 });
    part(ctx, shape('M-30 -44 Q1 -35 32 -44 L32 -35 Q1 -25 -30 -35 Z'), '#3f2a24', { depth: 2.4 });
    part(ctx, shape('M-6 -42 h14 l3 7 l-10 8 l-10 -8 z'), BRASS, { depth: 2 });
    helm(ctx);
    // ombreiras de carapaça
    for (const d of [-1, 1]) {
      ctx.save();
      ctx.translate(d === 1 ? 50 : -47, -98);
      ctx.scale(d, 1);
      for (const [px, py, a] of [[-6, -17, -0.2], [10, -15, 0.45], [22, -4, 1]]) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(a);
        part(ctx, shape('M-6 5 L0 -19 L6 5 Z'), SPIKE, { depth: 2 });
        ctx.restore();
      }
      part(ctx, shape('M-22 -6 Q-14 -23 5 -21 Q28 -17 28 12 Q10 4 -18 14 Z'), SHELL, { depth: 7 });
      part(ctx, shape('M-17 12 Q8 2 29 11 L27 23 Q8 14 -13 23 Z'), STEEL, { depth: 4 });
      stroke(ctx, shape('M-12 -16 L-6 2 M6 -20 L10 1 M-19 -3 Q4 -10 26 1'), INK, 2);
      ctx.restore();
    }
    if (pose !== 'raise') mace(ctx, hand[0], hand[1], angle);
    part(ctx, limb(52, -80, elbow[0], elbow[1], 12, 11), DARK, { depth: 4 });
    part(ctx, limb(elbow[0], elbow[1], hand[0], hand[1], 12.6, 10.6), STEEL, { depth: 4 });
    part(ctx, oval(hand[0], hand[1], 11), DARK, { depth: 4 });
    shellShield(ctx, -52 - step * 2, -50);
    ctx.restore();
  }
};
