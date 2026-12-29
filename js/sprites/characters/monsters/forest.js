import { INK, part, flat, stroke, shape, oval, limb, glow, shard, paw, EVIL, EVIL_HALO } from './kit.js';

const FUR = '#494c5e', BELLY = '#6d6f80';

export const wolf = {
  box: { left: 40, right: 40, top: 46, bottom: 5 },
  paint(ctx, { bob, step }) {
    const FAR = '#32344a';
    paw(ctx, -13, -17, step, FAR);
    paw(ctx, 11, -17, -step, FAR);
    ctx.save();
    ctx.translate(0, bob);
    part(ctx, shape(`M-17 -23 Q-29 -30 -36 ${-22 + step * 3} Q-30 -19 -27 -15 Q-21 -13 -16 -17 Z`), FUR, { depth: 2.6 });
    shard(ctx, -6, -27, 15, -0.45);
    shard(ctx, 1, -28, 11, 0.1);
    part(ctx, shape('M-19 -20 Q-19 -30 -8 -29 L-3 -32 L1 -29 L6 -34 L9 -30 Q20 -30 19 -19 Q17 -11 6 -12 Q-2 -11 -7 -13 Q-17 -9 -19 -20 Z'), FUR, { depth: 4 });
    flat(ctx, shape('M-6 -13.4 Q4 -16 13 -14 Q8 -11.6 -6 -13.4 Z'), BELLY);
    ctx.restore();
    paw(ctx, -15, -17, -step, FUR);
    paw(ctx, 13, -17, step, FUR);
    ctx.save();
    ctx.translate(1, bob * 1.4);
    // juba e cabeça
    part(ctx, shape('M6 -34 L9 -40 L13 -36 L17 -42 L20 -35 Q28 -30 24 -20 L20 -13 L16 -17 L12 -11 L9 -17 L4 -15 L6 -21 L1 -24 L6 -27 L2 -32 Z'), '#363950', { depth: 3 });
    part(ctx, shape('M13 -34 L13 -44 L20 -37 Z'), FUR, { depth: 1.8 });
    part(ctx, shape('M20 -36 L24 -44 L27 -34 Z'), FUR, { depth: 1.8 });
    part(ctx, shape('M12 -29 Q14 -37 23 -36 Q28 -34 30 -29 L37 -26 Q39 -23 36 -21 L27 -19 Q17 -17 12 -24 Z'), FUR, { depth: 3 });
    flat(ctx, shape('M24 -23.4 L37 -23 Q36 -21 33 -20.4 L26 -19.4 Z'), BELLY);
    stroke(ctx, shape('M26 -22.6 L36 -23'), INK, 1.1);
    flat(ctx, shape('M29 -22.6 l1 3 l1.4 -3.2 z M33 -22.8 l1 2.6 l1.2 -2.8 z'), '#b3a88c');
    flat(ctx, oval(37, -26, 1.9, 1.6), INK);
    glow(ctx, 24, -28, 9, EVIL_HALO);
    flat(ctx, shape('M21 -30 L27 -28 L23 -26.8 Z'), EVIL);
    stroke(ctx, shape('M20 -31.6 L27.4 -29'), INK, 1.4);
    ctx.restore();
  }
};

export const bat = {
  box: { left: 34, right: 34, top: 50, bottom: 5 },
  paint(ctx, { wing }) {
    const FUR_DARK = '#3a3056', SKIN = '#5e2c4c';
    ctx.translate(0, -22 + wing * -2);
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      const tip = -10 - wing * 13, mid = 2 - wing * 7;
      part(ctx, shape(`M4 -4 Q14 ${tip - 6} 29 ${tip} Q27 ${mid - 2} 25 ${mid + 7} Q21 ${mid + 1} 17 ${mid + 9} Q13 ${mid + 3} 9 9 Q5 7 4 4 Z`), SKIN, { depth: 3 });
      stroke(ctx, shape(`M6 -3 Q15 ${tip - 2} 28 ${tip + 1} M14 ${tip * 0.8 - 1} L17 ${mid + 7} M20 ${tip - 1} L25 ${mid + 5}`), '#2e1530', 1.3);
      ctx.restore();
    }
    part(ctx, shape('M-7 -8 L-9 -18 L-2 -12 L3 -12 L9 -18 L8 -8 Q11 2 5 9 Q0 12 -4 9 Q-10 2 -7 -8 Z'), FUR_DARK, { depth: 3.4 });
    glow(ctx, 0.7, -5, 11, EVIL_HALO);
    flat(ctx, oval(-3, -5, 2.4, 2.4), EVIL);
    flat(ctx, oval(4.4, -5, 2.4, 2.4), EVIL);
    stroke(ctx, shape('M-6 -9 L-1 -7 M8 -9 L3 -7'), INK, 1.5);
    flat(ctx, shape('M-3 0 H5 L3.4 4.6 L2 1.4 L0 1.4 L-1.4 4.6 Z'), '#b3a88c');
  }
};

export const bomber = {
  box: { left: 26, right: 26, top: 52, bottom: 5 },
  paint(ctx, { bob, step, pulse }) {
    const SHELL = '#2f2740';
    for (const [x, s] of [[-6, -step], [6, step]]) {
      const lift = Math.max(0, s) * 3;
      part(ctx, limb(x, -8, x + s * 4, -3 - lift, 3, 2.6), '#4c3460', { depth: 1.4 });
      part(ctx, shape(`M${x + s * 4 - 4} ${-3.6 - lift} h6 q4 1 3.5 3.6 h-9.5 z`), '#3d2a24', { depth: 1.2 });
    }
    ctx.translate(0, bob);
    part(ctx, oval(0, -20, 15, 14.5), SHELL, { depth: 4.4 });
    // rachaduras acesas
    const crack = shape('M-13 -21 L-8 -18 L-9 -13 L-4 -9 M-3 -34 L-5 -29 L0 -27 M13 -13 L9 -11 L8 -7');
    stroke(ctx, crack, '#8a3ae0', 2.6);
    stroke(ctx, crack, '#d9a8ff', 1.1);
    flat(ctx, shape('M-5 -25 L4 -21.6 L-2 -19 Z M13 -25 L6 -21.6 L11 -19 Z'), EVIL);
    flat(ctx, shape('M-3 -15 Q5 -11 12 -15.4 L10 -9.4 Q4 -6.6 -1 -9.6 Z'), INK);
    flat(ctx, shape('M-1 -14.4 l2 3 l2 -2.4 l2 2.8 l2 -2.8 l2 2.6 l1.6 -3 z'), '#b060ff');
    // pavio
    part(ctx, shape('M-5 -33 h10 l1 -5 h-12 z'), '#5a6070', { depth: 1.6 });
    stroke(ctx, shape('M0 -38 Q1 -44 7 -44'), INK, 3.4);
    stroke(ctx, shape('M0 -38 Q1 -44 7 -44'), '#8a7850', 1.8);
    glow(ctx, 8, -44, 5 + pulse * 3, 'rgba(190,100,255,0.95)');
    flat(ctx, oval(8, -44, 1.8 + pulse), '#f0dcff');
  }
};
