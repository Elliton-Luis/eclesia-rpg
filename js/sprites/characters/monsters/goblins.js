import { INK, part, flat, stroke, shape, oval, limb, glow, shard, EVIL, EVIL_HALO } from './kit.js';

const SKIN = '#566b34', LEATHER = '#4a3226', IRON = '#5a6070', BONE = '#b3a88c';

function foot(ctx, x, step) {
  const lift = Math.max(0, step) * 3, fx = x + step * 4;
  part(ctx, limb(x, -10, fx, -4 - lift, 3, 2.4), SKIN, { depth: 1.6 });
  part(ctx, shape(`M${fx - 3} ${-4 - lift} h5 q5 1 4.5 4 h-9.5 z`), SKIN, { depth: 1.4 });
}

function head(ctx) {
  part(ctx, shape('M-7 -30 Q-17 -39 -23 -36 Q-20 -28 -8 -23 Z'), SKIN, { depth: 2 });
  flat(ctx, shape('M-10 -28.4 Q-16 -34 -19.6 -33.6 Q-17 -29 -10 -26 Z'), '#7a3a38');
  part(ctx, shape('M10 -29 Q17 -38 23 -36 Q21 -28 12 -23 Z'), SKIN, { depth: 2 });
  part(ctx, shape('M-10 -26 Q-11 -37 2 -38 Q14 -37 14 -27 Q13 -18 4 -17 Q-7 -17 -10 -26 Z'), SKIN, { depth: 3.4 });
}

function face(ctx) {
  glow(ctx, 6.6, -28, 10, EVIL_HALO);
  flat(ctx, oval(3, -28, 2.7, 2), EVIL);
  flat(ctx, oval(10.4, -28, 2.2, 2), EVIL);
  stroke(ctx, shape('M-1 -32.4 L6 -30.4 M13.6 -32 L8.6 -30.4'), INK, 1.8);
  part(ctx, shape('M6 -27 Q13 -25 12.4 -22.4 Q8 -21.4 5.6 -23.4 Z'), SKIN, { depth: 1.2 });
  stroke(ctx, shape('M0 -20.6 Q6 -18.4 11 -20.6'), INK, 1.3);
  flat(ctx, shape('M2 -20 l1 -3 l1.4 3.3 z M8 -19.8 l1.2 -3 l1 2.7 z'), BONE);
}

function torso(ctx, cloth) {
  part(ctx, shape('M-8 -21 Q1 -25 9 -21 Q11 -12 8 -8 Q0 -5 -8 -8 Q-10 -14 -8 -21 Z'), SKIN, { depth: 2.6 });
  part(ctx, shape('M-8 -21 L-2 -23 L9 -11 L8 -7 L4 -8 Z'), cloth, { depth: 1.4 });
  part(ctx, shape('M-9 -12 Q0 -9 9.4 -12 L10 -4 L6 -6 L3 -2 L-1 -6 L-5 -2 L-10 -5 Z'), cloth, { depth: 2 });
}

const box = { left: 32, right: 34, top: 50, bottom: 5 };

export const goblin = {
  box,
  paint(ctx, { bob, step }) {
    foot(ctx, -4, -step);
    foot(ctx, 4, step);
    ctx.save();
    ctx.translate(0, bob);
    part(ctx, limb(-8, -18, -13, -10 + step, 3, 2.6), SKIN, { depth: 1.4 });
    shard(ctx, -7, -20, 15, -0.7);
    torso(ctx, LEATHER);
    part(ctx, shape('M-10 -23 Q-4 -27 0 -22 Q-4 -17 -11 -18 Z'), IRON, { depth: 1.8 });
    head(ctx);
    face(ctx);
    // faca serrilhada
    ctx.save();
    ctx.translate(14, -11 - step);
    ctx.rotate(-0.75 + step * 0.12);
    part(ctx, shape('M2 -3 L20 -4.6 L25 -1 L19 1 L17 3 L14 1.4 L12 3.4 L9 1.6 L2 3 Z'), '#737c8e', { depth: 1.8 });
    part(ctx, shape('M0 -5 h3 v10 h-3 z'), IRON, { depth: 1 });
    ctx.restore();
    part(ctx, limb(8, -18, 13, -11 - step, 3, 3), SKIN, { depth: 1.4 });
    ctx.restore();
  }
};

export const archer = {
  box,
  paint(ctx, { bob, step }) {
    const HOOD = '#33422e';
    foot(ctx, -4, -step);
    foot(ctx, 4, step);
    ctx.save();
    ctx.translate(0, bob);
    // aljava
    part(ctx, limb(-9, -12, -13, -26, 3.6), LEATHER, { depth: 1.6 });
    stroke(ctx, shape('M-12 -28 L-15 -35 M-14 -28 L-19 -33'), BONE, 1.4);
    flat(ctx, shape('M-13 -38 l-4 1 l1 4 z M-17 -36 l-5 0 l2 4 z'), '#c0392b');
    torso(ctx, HOOD);
    head(ctx);
    part(ctx, shape('M-12 -21 Q-15 -36 -3 -42 Q-7 -46 -12 -47 Q3 -48 11 -40 Q15 -36 15 -32 Q8 -37 1 -34 Q-5 -30 -5 -21 Q-8 -18 -12 -21 Z'), HOOD, { depth: 3 });
    face(ctx);
    // arco
    ctx.save();
    ctx.translate(17, -15);
    stroke(ctx, shape('M0 -15 L-4 0 L0 15'), '#a89f8a', 0.9);
    stroke(ctx, shape('M-1 -16 Q9 -9 8 0 Q9 9 -1 16'), INK, 5);
    stroke(ctx, shape('M-1 -16 Q9 -9 8 0 Q9 9 -1 16'), '#6b452c', 2.8);
    stroke(ctx, shape('M-6 0 H13'), BONE, 1.3);
    flat(ctx, shape('M12 -2.6 l6 2.6 l-6 2.6 z'), IRON);
    ctx.restore();
    part(ctx, limb(7, -18, 22, -15, 3, 2.8), SKIN, { depth: 1.4 });
    ctx.restore();
  }
};
