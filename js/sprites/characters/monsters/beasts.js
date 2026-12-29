import { INK, part, flat, stroke, shape, oval, limb, glow, shard, eyes, teeth, claws, paw, biped, rags, BONE, LEATHER, EVIL, EVIL_HALO } from './kit.js';

export const rat = {
  box: { left: 44, right: 34, top: 40, bottom: 5 }, height: 26,
  paint(ctx, { bob, step }) {
    const FUR = '#4b3f3d', SKIN = '#7a4a4c';
    stroke(ctx, shape(`M-16 -9 Q-28 ${-4 + step * 4} -38 ${-12 - step * 4}`), INK, 5);
    stroke(ctx, shape(`M-16 -9 Q-28 ${-4 + step * 4} -38 ${-12 - step * 4}`), SKIN, 2.8);
    for (const [x, s] of [[-10, step], [9, -step], [-13, -step], [12, step]]) part(ctx, limb(x, -8, x + s * 5, -2 - Math.max(0, s) * 2, 2.8, 2), SKIN, { depth: 1 });
    ctx.translate(0, bob);
    shard(ctx, -8, -18, 14, -0.4);
    part(ctx, shape('M-19 -9 Q-20 -24 -4 -24 L-1 -27 L3 -23 Q14 -22 22 -14 L29 -9 Q28 -5 20 -5 Q-2 -1 -19 -9 Z'), FUR, { depth: 4 });
    part(ctx, oval(9, -23, 5, 6), SKIN, { depth: 2 });
    eyes(ctx, 18, -14, 6);
    teeth(ctx, 22, 28, -6.5, 3);
    stroke(ctx, shape('M24 -9 L33 -12 M24 -8 L34 -7'), INK, 0.9);
  }
};

export const boar = {
  box: { left: 42, right: 48, top: 56, bottom: 5 }, height: 42,
  paint(ctx, { bob, step }) {
    const HIDE = '#4a322b', DARK = '#33232a';
    paw(ctx, -15, -16, step, DARK, 5.4);
    paw(ctx, 12, -16, -step, DARK, 5.4);
    ctx.save();
    ctx.translate(0, bob);
    for (const [x, l, a] of [[-14, 13, -0.6], [-4, 18, -0.35], [7, 15, -0.1]]) shard(ctx, x, -33, l, a);
    part(ctx, shape('M-24 -20 Q-26 -37 -8 -38 Q8 -44 18 -34 Q26 -26 20 -13 Q4 -6 -14 -10 Q-23 -11 -24 -20 Z'), HIDE, { depth: 6 });
    stroke(ctx, shape('M-16 -34 l-3 -5 M-9 -37 l-2 -6 M-1 -39 l0 -6 M7 -39 l2 -5'), INK, 2.4);
    ctx.restore();
    paw(ctx, -18, -16, -step, HIDE, 5.8);
    paw(ctx, 15, -16, step, HIDE, 5.8);
    ctx.translate(0, bob * 1.3);
    part(ctx, shape('M12 -34 L16 -43 L22 -33 Z'), HIDE, { depth: 2 });
    part(ctx, shape('M10 -30 Q18 -38 28 -31 L38 -21 Q41 -14 35 -11 L24 -9 Q12 -10 10 -30 Z'), HIDE, { depth: 4.4 });
    part(ctx, shape('M33 -22 L40 -19 L39 -11 L33 -11 Z'), '#7a4a4c', { depth: 1.6 });
    for (const x of [24, 31]) part(ctx, shape(`M${x} -13 Q${x + 7} -13 ${x + 8} -26 Q${x + 1} -21 ${x - 3} -14 Z`), BONE, { depth: 1.6 });
    eyes(ctx, 25, -25, 8);
  }
};

export const crocodile = {
  box: { left: 62, right: 58, top: 42, bottom: 5 }, height: 30,
  paint(ctx, { bob, step }) {
    const HIDE = '#36492f', BELLY = '#75704a';
    for (const [x, s] of [[-14, step], [14, -step]]) part(ctx, limb(x, -10, x + s * 6 + 4, -3, 5, 4), '#27361f', { depth: 1.6 });
    ctx.translate(0, bob * 0.6);
    part(ctx, shape(`M-14 -20 Q-36 -18 -56 ${-8 + step * 6} Q-40 -5 -14 -6 Z`), HIDE, { depth: 4 });
    for (const [x, l] of [[-24, 11], [-13, 16], [-1, 18], [11, 14]]) shard(ctx, x, -18, l, -0.25);
    part(ctx, shape('M-26 -10 Q-22 -26 2 -26 Q22 -26 26 -14 Q20 -4 0 -4 Q-20 -3 -26 -10 Z'), HIDE, { depth: 5 });
    flat(ctx, shape('M-22 -8 Q0 -12 24 -9 Q12 -4 -4 -4.6 Q-16 -4 -22 -8 Z'), BELLY);
    for (const [x, s] of [[-17, -step], [17, step]]) { part(ctx, limb(x, -11, x + s * 6 + 4, -3, 5.4, 4.4), HIDE, { depth: 2 }); claws(ctx, x + s * 6 + 7, -3, 1, 4); }
    part(ctx, shape('M18 -9 L52 -9 Q54 -5 48 -4 L22 -3 Z'), HIDE, { depth: 2 });
    part(ctx, shape('M16 -24 Q26 -32 32 -23 L50 -17 Q55 -14 52 -10 L18 -10 Z'), HIDE, { depth: 3.6 });
    teeth(ctx, 26, 51, -10.4, 4);
    teeth(ctx, 28, 48, -8, 4, true);
    eyes(ctx, 28, -21, 7);
  }
};

export const werewolf = {
  box: { left: 48, right: 50, top: 86, bottom: 5 }, height: 70,
  paint(ctx, pose) {
    const FUR = '#40343c';
    biped(ctx, pose, {
      skin: FUR, w: 15, top: -48, hip: -20, waist: 9, legW: 6, armW: 5.6, boot: '#33283a', lean: 0.12, hand: [27, -20], backHand: [-20, -16],
      behind(c) { part(c, shape('M-9 -22 Q-26 -22 -34 -34 Q-32 -16 -10 -13 Z'), FUR, { depth: 3 }); for (const [x, l, a] of [[-13, 20, -0.8], [-6, 26, -0.45], [3, 18, -0.15]]) shard(c, x, -45, l, a); },
      chest(c) { rags(c, -23, 11, '#4f1f28'); stroke(c, shape('M-4 -40 L4 -32 M0 -42 L8 -34 M4 -43 L12 -36'), '#7d2430', 1.8); },
      offhand(c, x, y) { claws(c, x, y + 3, -1, 9); },
      over(c) { claws(c, 27, -17, 1, 9); },
      head(c) {
        part(c, shape('M-9 -46 L-14 -56 L-6 -58 L-7 -68 L2 -63 L8 -74 L12 -62 Q22 -58 18 -44 L10 -38 Z'), '#33283a', { depth: 3 });
        part(c, shape('M0 -60 L1 -75 L9 -64 Z'), FUR, { depth: 2 });
        part(c, shape('M0 -50 Q0 -63 13 -62 Q20 -60 21 -54 L33 -50 Q35 -45 30 -43 L16 -40 Q3 -40 0 -50 Z'), FUR, { depth: 3.6 });
        flat(c, shape('M17 -46 L33 -47 L30 -42 L18 -41 Z'), INK);
        teeth(c, 19, 32, -47, 3);
        flat(c, oval(33, -50.5, 2.4, 2), INK);
        eyes(c, 15, -55, 8, EVIL, EVIL_HALO, 1.2);
      }
    });
  }
};

export const minotaur = {
  box: { left: 48, right: 62, top: 92, bottom: 5 }, height: 74,
  paint(ctx, pose) {
    const HIDE = '#4c3530';
    biped(ctx, pose, {
      skin: HIDE, w: 18, top: -52, hip: -21, waist: 12, legW: 7, armW: 6.6, boot: '#241c22', hand: [25, -28], backHand: [-24, -22],
      behind(c) { shard(c, -14, -48, 24, -0.6); shard(c, -5, -52, 17, -0.25); },
      chest(c) { rags(c, -24, 13, LEATHER); stroke(c, shape('M-13 -46 L12 -26'), '#2b1d18', 5); part(c, oval(0, -36, 5), '#5a6070', { depth: 1.6 }); },
      weapon(c, x, y) {
        part(c, limb(x - 6, y + 22, x + 8, y - 42, 2.8), LEATHER, { depth: 1.2 });
        part(c, shape(`M${x + 7} ${y - 42} Q${x + 30} ${y - 54} ${x + 30} ${y - 24} Q${x + 18} ${y - 30} ${x + 4} ${y - 24} Z`), '#6a7182', { depth: 4 });
        part(c, shape(`M${x + 5} ${y - 42} Q${x - 14} ${y - 50} ${x - 16} ${y - 28} Q${x - 6} ${y - 30} ${x + 2} ${y - 25} Z`), '#6a7182', { depth: 3 });
      },
      head(c) {
        for (const s of [-1, 1]) part(c, shape(`M${5 + s * 9} -62 Q${5 + s * 28} -64 ${5 + s * 27} -82 Q${5 + s * 19} -72 ${5 + s * 7} -70 Z`), BONE, { depth: 2.4 });
        part(c, shape('M-9 -52 Q-10 -72 5 -73 Q21 -72 20 -54 L23 -45 Q20 -37 8 -38 Q-4 -40 -9 -52 Z'), HIDE, { depth: 5 });
        part(c, shape('M4 -50 Q14 -54 24 -48 Q25 -38 14 -38 Q4 -38 4 -50 Z'), '#6b4c42', { depth: 2 });
        flat(c, shape('M9 -46 l3 1 l-1 2 z M20 -46 l-3 1 l1 2 z'), INK);
        stroke(c, oval(15, -41.5, 3.6, 3.2), '#b58a3c', 1.8);
        eyes(c, 9, -59, 10, '#ff6a4a', 'rgba(255,60,30,0.6)', 1.3);
      }
    });
  }
};
