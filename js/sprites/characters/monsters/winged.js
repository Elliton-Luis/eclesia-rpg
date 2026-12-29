import { INK, part, flat, stroke, shape, oval, limb, glow, shard, eyes, teeth, BONE, EVIL, EVIL_HALO } from './kit.js';

// Asa de penas ou de couro. `flap` vai de -1 (embaixo) a 1 (em cima).
function wing(ctx, x, y, side, flap, size, color, skin) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(side, 1);
  ctx.rotate(-flap * 0.55 - 0.12);
  if (skin) {
    part(ctx, shape(`M0 -4 Q${size * 0.4} ${-size * 0.56} ${size} ${-size * 0.3} L${size * 0.86} ${size * 0.12} L${size * 0.7} ${-size * 0.02} L${size * 0.55} ${size * 0.3} L${size * 0.38} ${size * 0.08} L${size * 0.2} ${size * 0.34} L0 6 Z`), color, { depth: 3 });
    stroke(ctx, shape(`M2 -2 Q${size * 0.4} ${-size * 0.46} ${size * 0.96} ${-size * 0.27} M${size * 0.42} ${-size * 0.38} L${size * 0.55} ${size * 0.24} M${size * 0.62} ${-size * 0.38} L${size * 0.84} ${size * 0.08}`), INK, 1.4);
  } else {
    for (const [len, a] of [[1, -0.3], [1.02, -0.08], [0.94, 0.16], [0.78, 0.42], [0.58, 0.7]]) {
      ctx.save();
      ctx.rotate(a);
      part(ctx, shape(`M0 -4 Q${size * len * 0.6} -8 ${size * len} 0 Q${size * len * 0.6} 6 0 5 Z`), color, { depth: 2 });
      ctx.restore();
    }
  }
  ctx.restore();
}

export const crow = {
  box: { left: 46, right: 46, top: 62, bottom: 5 }, height: 44, fly: true,
  paint(ctx, { wing: flap }) {
    const F = '#2a2838';
    ctx.translate(0, -26 - flap * 2);
    wing(ctx, -4, -4, -1, flap, 36, '#1f1d2c');
    part(ctx, shape('M-7 2 L-20 14 L-12 14 L-10 19 L-1 10 Z'), F, { depth: 2 });
    shard(ctx, -5, -6, 13, -0.7);
    part(ctx, shape('M-10 2 Q-10 -12 3 -13 Q14 -12 12 0 Q8 11 -1 10 Q-9 9 -10 2 Z'), F, { depth: 4 });
    wing(ctx, 0, -3, 1, flap, 36, F);
    part(ctx, shape('M2 -8 Q1 -20 12 -20 Q21 -19 20 -10 Q15 -3 8 -4 Z'), F, { depth: 3 });
    part(ctx, shape('M18 -15 L33 -8 L19 -7 Z'), '#4d4a5c', { depth: 1.6 });
    eyes(ctx, 14, -13, 6, '#ff5a4a', 'rgba(255,40,40,0.6)');
    stroke(ctx, shape('M0 10 l1 6 M5 9 l2 6'), INK, 2.2);
  }
};

export const eagle = {
  box: { left: 58, right: 60, top: 74, bottom: 5 }, height: 52, fly: true,
  paint(ctx, { wing: flap }) {
    const F = '#55402f', HEAD = '#8d8270';
    ctx.translate(0, -30 - flap * 2);
    wing(ctx, -5, -5, -1, flap, 48, '#3d2d26');
    part(ctx, shape('M-8 3 L-26 13 L-20 17 L-21 23 L-2 12 Z'), F, { depth: 2.6 });
    shard(ctx, -8, -6, 17, -0.75);
    shard(ctx, -1, -9, 12, -0.3);
    part(ctx, shape('M-13 3 Q-12 -14 4 -15 Q17 -13 15 1 Q10 14 -1 13 Q-11 11 -13 3 Z'), F, { depth: 5 });
    wing(ctx, 1, -4, 1, flap, 48, F);
    part(ctx, shape('M2 -8 L0 -14 L5 -13 Q5 -24 15 -24 Q25 -23 24 -12 Q18 -4 9 -4 Z'), HEAD, { depth: 3 });
    part(ctx, shape('M21 -19 Q35 -19 34 -6 Q29 -11 21 -10 Z'), '#a87c34', { depth: 2 });
    eyes(ctx, 17, -16, 7);
    for (const x of [0, 7]) { stroke(ctx, shape(`M${x} 11 l2 6 l-4 5 M${x + 2} 17 l5 4 M${x + 2} 17 l0 6`), INK, 4); stroke(ctx, shape(`M${x} 11 l2 6 l-4 5 M${x + 2} 17 l5 4 M${x + 2} 17 l0 6`), '#a87c34', 2); }
  }
};

export const gargoyle = {
  box: { left: 64, right: 64, top: 94, bottom: 5 }, height: 66, fly: true,
  paint(ctx, { wing: flap }) {
    const ROCK = '#4b4e5b', DARK = '#363946';
    ctx.translate(0, -8 - flap * 2);
    wing(ctx, -8, -42, -1, flap, 52, DARK, true);
    wing(ctx, 8, -42, 1, flap, 52, DARK, true);
    for (const [x, k] of [[-8, -3], [8, 3]]) { part(ctx, limb(x, -18, x + k, -7, 6, 4), ROCK, { depth: 2.4 }); part(ctx, shape(`M${x + k - 6} -6 l3 8 l3 -5 l3 5 l3 -8 z`), DARK, { depth: 1.4 }); }
    part(ctx, shape('M-15 -44 Q0 -51 15 -44 Q18 -27 10 -15 Q0 -10 -10 -15 Q-18 -27 -15 -44 Z'), ROCK, { depth: 5 });
    shard(ctx, 0, -24, 16, 0.1);
    stroke(ctx, shape('M-9 -40 L-5 -33 L-9 -27 M9 -20 L6 -26 L10 -33'), '#8a3ae0', 1.6);
    for (const s of [-1, 1]) { part(ctx, limb(s * 14, -40, s * 21, -25, 5, 4.4), ROCK, { depth: 2 }); part(ctx, shape(`M${s * 21 - 5} -25 l1.5 11 l3 -7 l2 8 l3 -9 l1 -3 z`), DARK, { depth: 1.2 }); }
    for (const s of [-1, 1]) part(ctx, shape(`M${1 + s * 7} -61 Q${1 + s * 17} -66 ${1 + s * 14} -80 Q${1 + s * 7} -72 ${1 + s * 2} -67 Z`), DARK, { depth: 2 });
    part(ctx, shape('M-12 -52 Q-13 -67 1 -68 Q15 -67 14 -52 L9 -43 Q1 -39 -7 -43 Z'), ROCK, { depth: 4 });
    flat(ctx, shape('M-7 -49 Q1 -53 10 -49 L7 -44 Q1 -42 -4 -44 Z'), INK);
    teeth(ctx, -6, 9, -49.6, 3.2);
    eyes(ctx, 1.4, -56, 10, EVIL, EVIL_HALO, 1.3);
  }
};

export const drake = {
  box: { left: 72, right: 66, top: 94, bottom: 5 }, height: 62, fly: true,
  paint(ctx, { wing: flap }) {
    const HIDE = '#5c2b2c', BELLY = '#9a6b42';
    ctx.translate(0, -18 - flap * 3);
    wing(ctx, -6, -32, -1, flap, 58, '#3d2030', true);
    part(ctx, shape('M-10 -20 Q-34 -14 -46 -30 Q-52 -36 -58 -32 Q-50 -10 -10 -6 Z'), HIDE, { depth: 4 });
    part(ctx, shape('M-56 -34 L-66 -44 L-64 -28 L-54 -26 Z'), '#3d2030', { depth: 2 });
    for (const [x, l] of [[-14, 12], [-5, 17], [4, 14]]) shard(ctx, x, -30, l, -0.4);
    part(ctx, shape('M-16 -18 Q-15 -35 4 -36 Q22 -34 20 -18 Q12 -2 -2 -4 Q-14 -6 -16 -18 Z'), HIDE, { depth: 6 });
    part(ctx, shape('M4 -34 Q19 -32 18 -18 Q11 -5 2 -6 Q10 -18 4 -34 Z'), BELLY, { depth: 2 });
    for (const x of [-6, 8]) part(ctx, limb(x, -8, x + 3, 5, 4.6, 3), HIDE, { depth: 1.8 });
    wing(ctx, 0, -30, 1, flap, 58, '#4c2636', true);
    part(ctx, shape('M6 -30 Q8 -48 20 -52 L28 -40 Q20 -34 20 -24 Z'), HIDE, { depth: 3 });
    for (const [x, y] of [[13, -60], [21, -62]]) part(ctx, shape(`M${x} ${y + 6} L${x - 11} ${y - 8} L${x + 6} ${y + 3} Z`), BONE, { depth: 1.6 });
    part(ctx, shape('M10 -50 Q12 -62 25 -60 L43 -50 Q47 -44 41 -42 L24 -38 Q11 -40 10 -50 Z'), HIDE, { depth: 4 });
    stroke(ctx, shape('M24 -43 L43 -45'), INK, 1.6);
    teeth(ctx, 28, 42, -44.6, 3);
    glow(ctx, 45, -45, 12, 'rgba(255,130,40,0.7)');
    eyes(ctx, 25, -52, 8, '#ffb040', 'rgba(255,140,30,0.7)', 1.2);
  }
};
