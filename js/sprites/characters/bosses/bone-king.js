import { INK, part, flat, stroke, shape, oval, limb, glow } from '../../engine/ink.js';

const BONE = '#b9ad90', IRON = '#474c5e', ROBE = '#23283f', LINING = '#3d1a38', SOUL = '#8fe6ff', HALO = 'rgba(80,200,255,0.7)';

function scythe(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  part(ctx, limb(0, 40, 0, -70, 2.8), '#3a2c34', { depth: 1.6 });
  for (const k of [-52, -30, 18]) part(ctx, shape(`M-4 ${k} h8 v5 h-8 z`), BONE, { depth: 1.4 });
  glow(ctx, 26, -76, 34, 'rgba(80,200,255,0.35)');
  part(ctx, shape('M-6 -66 L-12 -80 L2 -84 Q34 -92 62 -58 Q34 -72 8 -64 Z'), '#6d778f', { depth: 4 });
  stroke(ctx, shape('M8 -66 Q34 -74 58 -61'), SOUL, 1.6);
  part(ctx, oval(-2, -73, 7, 7.6), BONE, { depth: 2.2 });
  flat(ctx, oval(-4.6, -73, 1.8, 2.2), INK);
  flat(ctx, oval(1, -73, 1.8, 2.2), INK);
  ctx.restore();
}

function boneArm(ctx, sx, sy, ex, ey, hx, hy) {
  part(ctx, limb(sx, sy, ex, ey, 4.4, 3.6), BONE, { depth: 1.8 });
  part(ctx, oval(ex, ey, 5.6), BONE, { depth: 1.8 });
  part(ctx, limb(ex, ey, hx, hy, 3.8, 3.2), BONE, { depth: 1.6 });
  part(ctx, limb((ex + hx) / 2, (ey + hy) / 2, hx, hy, 6.4, 7), IRON, { depth: 2.2 });
  part(ctx, oval(hx, hy, 6.4), BONE, { depth: 2 });
}

function ribs(ctx) {
  flat(ctx, shape('M-22 -84 Q0 -92 24 -84 L18 -44 Q0 -36 -16 -44 Z'), '#0b0d18');
  glow(ctx, 1, -62, 30, 'rgba(90,215,255,0.95)');
  flat(ctx, shape('M1 -78 Q11 -66 7 -56 Q1 -50 -5 -56 Q-9 -66 1 -78 Z'), SOUL);
  flat(ctx, shape('M1 -69 Q6 -62 3.6 -57 Q1 -54.6 -1.6 -57 Q-4 -62 1 -69 Z'), '#fff');
  for (let i = 0; i < 4; i++) {
    const y = -82 + i * 9, w = 24 - i * 2.6;
    for (const s of [-1, 1]) {
      const rib = shape(`M${s * 3} ${y} Q${s * w} ${y - 3} ${s * w} ${y + 6} Q${s * (w - 5)} ${y + 11} ${s * 7} ${y + 8}`);
      stroke(ctx, rib, INK, 5.4);
      stroke(ctx, rib, BONE, 3.2);
    }
  }
}

function skull(ctx) {
  // coroa de ferro atrás e à frente do crânio
  part(ctx, shape('M-17 -112 L-24 -142 L-13 -126 L-8 -152 L-1 -129 L5 -158 L11 -129 L18 -150 L20 -126 L31 -139 L22 -111 Z'), IRON, { depth: 4 });
  part(ctx, shape('M-18 -106 Q-19 -124 3 -125 Q25 -124 23 -106 L21 -98 L16 -95 L15 -86 L-6 -86 L-8 -95 L-15 -98 Z'), BONE, { depth: 5 });
  flat(ctx, shape('M-12 -108 L1 -104 L-1 -97 L-10 -97.6 Z M19 -108 L7 -104 L9 -97 L17 -97.6 Z'), INK);
  for (const x of [-4.6, 12]) { glow(ctx, x, -101, 9, HALO); flat(ctx, oval(x, -101, 2.2, 1.9), SOUL); }
  flat(ctx, shape('M4 -98 l3 5 h-5.6 z'), INK);
  stroke(ctx, shape('M-6 -90 H15 M-2 -93 V-87 M2.4 -93 V-87 M6.8 -93 V-87 M11.2 -93 V-87'), INK, 1.5);
  part(ctx, shape('M-5 -86 L15 -86 L12 -78 L-1 -78 Z'), BONE, { depth: 2 });
  part(ctx, shape('M-19 -116 Q2 -109 24 -116 L23.6 -108.6 Q2 -101.6 -18.6 -108.6 Z'), IRON, { depth: 2 });
  part(ctx, shape('M2.6 -115 l4 5 l-4 5 l-4 -5 z'), '#49b7e0', { depth: 1.2 });
}

const SWING = {
  move: { elbow: [46, -62], hand: [48, -40], angle: 0.08 },
  raise: { elbow: [48, -88], hand: [40, -106], angle: -0.75 },
  slam: { elbow: [52, -58], hand: [62, -42], angle: 0.95 }
};

export const boneKing = {
  box: { left: 80, right: 140, top: 205, bottom: 30 },
  height: 158,
  paint(ctx, { bob, step, pose }) {
    const { elbow, hand, angle } = SWING[pose], s = step * 4;
    // manto que se desfaz em farrapos: o rei não tem pernas visíveis
    ctx.save();
    ctx.translate(0, bob);
    part(ctx, shape(`M-34 -92 Q-56 -52 ${-52 - s} -8 L${-44 - s} -18 L${-38 - s} 0 L${-29 - s} -14 L${-20 - s} 2 L-10 -12 L0 3 L11 -12 L${20 - s} 2 L${30 - s} -14 L${38 - s} 0 L${45 - s} -18 L${53 - s} -8 Q56 -52 36 -92 Z`), ROBE, { depth: 8 });
    part(ctx, shape(`M-14 -48 L-20 -14 L-10 -20 L0 -6 L11 -20 L20 -14 L15 -48 Z`), LINING, { depth: 4 });
    ribs(ctx);
    part(ctx, limb(0, -50, 1, -36, 4), BONE, { depth: 1.8 });
    part(ctx, shape('M-19 -40 Q0 -32 20 -40 L20 -31 Q0 -23 -19 -31 Z'), IRON, { depth: 2.4 });
    part(ctx, oval(0.6, -32, 7), '#8d6d35', { depth: 2 });
    flat(ctx, oval(0.6, -32, 2.8), SOUL);
    boneArm(ctx, -32, -82, -47, -60, -44 - step * 3, -38);
    glow(ctx, -45, -30, 18, 'rgba(80,200,255,0.55)');
    // gola de pele e ombreiras de crânio
    part(ctx, shape('M-40 -80 Q-38 -98 -14 -97 L18 -97 Q42 -98 43 -80 L34 -84 L28 -74 L20 -84 L10 -76 L1 -85 L-8 -76 L-18 -84 L-27 -74 L-32 -84 Z'), '#4c4350', { depth: 4 });
    for (const x of [-37, 40]) {
      part(ctx, shape(`M${x - 13} -84 Q${x - 13} -102 ${x} -102 Q${x + 13} -102 ${x + 13} -84 L${x + 6} -80 L${x + 5} -73 H${x - 5} L${x - 6} -80 Z`), BONE, { depth: 3 });
      flat(ctx, oval(x - 5, -87, 3.4, 4), INK);
      flat(ctx, oval(x + 5, -87, 3.4, 4), INK);
    }
    skull(ctx);
    scythe(ctx, hand[0], hand[1], angle);
    boneArm(ctx, 38, -78, elbow[0], elbow[1], hand[0], hand[1]);
    ctx.restore();
  }
};
