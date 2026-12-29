import { INK, part, flat, stroke, shape, oval, limb, glow, shard, eyes, EVIL, EVIL_HALO } from './kit.js';

const rock = (ctx, d, color, depth = 4) => part(ctx, shape(d), color, { depth });

function veins(ctx, d) {
  stroke(ctx, shape(d), '#7a30d8', 3);
  stroke(ctx, shape(d), '#d6a4ff', 1.1);
}

function stoneBody(ctx, { step, bob }, ROCK, DARK) {
  for (const [x, s] of [[-11, -step], [11, step]]) {
    const lift = Math.max(0, s) * 3, fx = x + s * 4;
    rock(ctx, `M${x - 7} -22 h14 l${fx - x + 3} ${16 - lift} l3 6 h-22 l${fx - x + 2} -7 z`, DARK);
  }
  ctx.translate(0, bob);
  rock(ctx, `M-20 -52 L-33 -46 L-37 -30 L-39 ${-15 + step * 2} L-31 ${-7 + step * 2} L-22 ${-13 + step * 2} L-24 -32 L-15 -40 Z`, DARK);
}

export const golem = {
  box: { left: 48, right: 48, top: 88, bottom: 5 }, height: 66,
  paint(ctx, pose) {
    const ROCK = '#4d4d58', DARK = '#3a3a46';
    stoneBody(ctx, pose, ROCK, DARK);
    for (const [x, l, a] of [[-15, 20, -0.5], [-6, 27, -0.2], [13, 18, 0.45]]) shard(ctx, x, -51, l, a);
    rock(ctx, 'M-21 -51 L-8 -58 L12 -57 L23 -49 L20 -28 L11 -16 L-11 -16 L-21 -30 Z', ROCK, 6);
    veins(ctx, 'M-13 -45 L-7 -37 L-10 -29 L-3 -22 M15 -42 L9 -35 L13 -27');
    rock(ctx, 'M-6 -52 L-5 -64 L4 -69 L15 -65 L17 -53 L9 -47 L0 -47 Z', ROCK, 3.4);
    flat(ctx, shape('M-2 -60 L15 -59 L14 -54 L-1 -54 Z'), INK);
    eyes(ctx, 7, -57, 9, EVIL, EVIL_HALO, 1.3);
    rock(ctx, `M18 -52 L31 -47 L36 -31 L40 ${-16 - pose.step * 2} L32 ${-6 - pose.step * 2} L21 ${-11 - pose.step * 2} L24 -31 L14 -41 Z`, ROCK, 4.6);
    stroke(ctx, shape(`M27 ${-9 - pose.step * 2} v-6 M32 ${-8 - pose.step * 2} v-6`), INK, 1.5);
    ctx.fillStyle = '#4c5a34';
    ctx.fill(shape('M-20 -51 L-9 -57 L-3 -56 Q-8 -50 -13 -51 Q-15 -47 -20 -51 Z'));
  }
};

export const stoneGiant = {
  box: { left: 60, right: 60, top: 116, bottom: 5 }, height: 84,
  paint(ctx, pose) {
    const ROCK = '#57504f', DARK = '#3f3a40';
    ctx.scale(1.15, 1.15);
    stoneBody(ctx, pose, ROCK, DARK);
    for (const [x, l, a] of [[-19, 26, -0.7], [-11, 38, -0.4], [-2, 32, -0.1], [14, 30, 0.35], [21, 20, 0.7]]) shard(ctx, x, -50, l, a);
    rock(ctx, 'M-26 -50 L-12 -60 L14 -59 L27 -48 L22 -26 L13 -14 L-13 -14 L-24 -28 Z', ROCK, 7);
    glow(ctx, 0, -34, 22, 'rgba(150,60,255,0.6)');
    flat(ctx, shape('M-9 -42 L2 -46 L11 -38 L8 -26 L-4 -23 L-11 -31 Z'), INK);
    shard(ctx, 0, -25, 19, 0, 10);
    veins(ctx, 'M-11 -31 L-18 -26 M11 -38 L19 -42 M-9 -42 L-16 -48 M8 -26 L12 -19');
    rock(ctx, 'M-9 -52 L-9 -66 L2 -73 L14 -69 L18 -55 L10 -46 L-1 -46 Z', ROCK, 4);
    rock(ctx, 'M-10 -62 L4 -65 L18 -60 L17 -56 L4 -59 L-9 -57 Z', DARK, 1.6);
    eyes(ctx, 6, -54.6, 11, EVIL, EVIL_HALO, 1.5);
    stroke(ctx, shape('M-1 -49.6 L4 -51 L11 -49.6'), INK, 2);
    rock(ctx, `M20 -52 L36 -47 L42 -30 L46 ${-14 - pose.step * 2} L37 ${-3 - pose.step * 2} L23 ${-9 - pose.step * 2} L27 -30 L15 -40 Z`, ROCK, 5);
    veins(ctx, 'M33 -40 L36 -30 L33 -22');
  }
};
