import { INK, part, flat, stroke, shape, oval, limb, glow } from '../../engine/ink.js';

const ROBE = '#2f2547', HOOD = '#241c3a', FLESH = '#6d5a80', MAW = '#7a1f45', TOOTH = '#cfc4b0', GOLD = '#94713c', EYE = '#d9a6ff', HALO = 'rgba(170,80,255,0.7)';

function shard(ctx, x, y, size, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  glow(ctx, 0, 0, size * 1.7, 'rgba(160,80,255,0.5)');
  part(ctx, shape(`M0 ${-size} L${size * 0.45} ${-size * 0.2} L${size * 0.2} ${size} L${-size * 0.4} ${size * 0.3} Z`), '#8450d6', { depth: 3 });
  ctx.restore();
}

function claw(ctx, sx, sy, ex, ey, hx, hy, spread) {
  part(ctx, limb(sx, sy, ex, ey, 7, 5), FLESH, { depth: 3 });
  part(ctx, limb(ex, ey, hx, hy, 5.4, 4.4), FLESH, { depth: 2.4 });
  part(ctx, limb((ex * 2 + hx) / 3, (ey * 2 + hy) / 3, (ex + hx) / 2, (ey + hy) / 2, 7.4), GOLD, { depth: 2 });
  const a = Math.atan2(hy - ey, hx - ex);
  for (const k of [-0.8, -0.27, 0.27, 0.8]) {
    const f = a + k * spread, mx = hx + Math.cos(f) * 11, my = hy + Math.sin(f) * 11;
    part(ctx, limb(hx, hy, mx, my, 3, 2.4), FLESH, { depth: 1.2 });
    part(ctx, limb(mx, my, mx + Math.cos(a + k * 0.3) * 11, my + Math.sin(a + k * 0.3) * 11, 2.4, 0.6), '#221a30', { depth: 1 });
  }
  part(ctx, oval(hx, hy, 5.8), FLESH, { depth: 2 });
}

function eye(ctx, x, y, r) {
  flat(ctx, oval(x, y, r + 1.4, r), INK);
  glow(ctx, x, y, r * 3, HALO);
  flat(ctx, oval(x, y, r, r * 0.72), EYE);
  flat(ctx, oval(x + r * 0.15, y, r * 0.24, r * 0.7), INK);
}

// A boca do Devorador ocupa o tronco inteiro.
function maw(ctx, open) {
  ctx.save();
  ctx.translate(1, -66);
  ctx.scale(1, open);
  part(ctx, shape('M0 -40 Q27 -30 27 2 Q24 34 0 42 Q-24 34 -27 2 Q-27 -30 0 -40 Z'), MAW, { depth: 5 });
  flat(ctx, shape('M0 -31 Q18 -22 18 2 Q16 26 0 33 Q-16 26 -18 2 Q-18 -22 0 -31 Z'), '#0a0510');
  glow(ctx, 0, 4, 30, 'rgba(190,90,255,0.85)');
  flat(ctx, oval(0, 4, 6, 9), '#f1dcff');
  for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const y = -25 + i * 10, w = 21 - Math.abs(i - 2.5) * 3.4;
    part(ctx, shape(`M${side * w} ${y - 4.4} L${side * (w - 13)} ${y + 1} L${side * w} ${y + 5} Z`), TOOTH, { depth: 1.4 });
  }
  ctx.restore();
}

function hood(ctx) {
  part(ctx, shape('M-26 -100 Q-34 -132 -12 -150 Q-14 -162 -30 -168 Q0 -174 18 -152 Q36 -134 29 -100 Q14 -90 2 -91 Q-14 -90 -26 -100 Z'), HOOD, { depth: 7 });
  flat(ctx, shape('M-15 -104 Q-20 -128 3 -142 Q25 -128 20 -104 Q3 -92 -15 -104 Z'), '#08050f');
  stroke(ctx, shape('M-15 -104 Q-20 -128 3 -142 Q25 -128 20 -104'), GOLD, 2.4);
  eye(ctx, 2.6, -126, 5);
  eye(ctx, -5.6, -113, 4);
  eye(ctx, 11, -113, 4);
  eye(ctx, 2.6, -103, 2.6);
}

export const devourer = {
  box: { left: 122, right: 122, top: 206, bottom: 12 },
  height: 166,
  paint(ctx, { bob, step, pose }) {
    const up = pose === 'raise' ? 1 : 0, s = step * 4;
    ctx.save();
    ctx.translate(0, bob * 2 - 8);
    shard(ctx, -74, -132 + step * 4, 14, -0.3);
    shard(ctx, 78, -140 - step * 4, 16, 0.35);
    shard(ctx, 52, -168 + step * 3, 10, 0.1);
    // par de braços de trás
    claw(ctx, -26, -96, -62, -110 - up * 18, -82, -90 - up * 58, 1);
    claw(ctx, 30, -96, 66, -110 - up * 18, 86, -90 - up * 58, 1);
    // manto vazio que termina em tentáculos
    part(ctx, shape(`M-30 -98 Q-50 -54 ${-46 + s} -22 Q-52 -6 ${-62 + s} 0 Q-42 2 -34 -14 Q-32 -2 ${-38 - s} 6 Q-20 4 -17 -12 Q-10 2 ${-8 + s} 8 Q4 0 3 -12 Q10 2 ${22 - s} 7 Q26 -2 23 -13 Q34 2 ${50 + s} 2 Q44 -8 ${45 + s} -22 Q52 -54 34 -98 Z`), ROBE, { depth: 9 });
    stroke(ctx, shape('M-34 -74 Q-42 -42 -36 -20 M38 -74 Q46 -42 39 -20'), '#15102a', 2.4);
    maw(ctx, pose === 'slam' ? 0.7 : 1);
    // ombros com olhos
    part(ctx, shape('M-14 -92 L-30 -108 L-50 -96 L-54 -76 L-42 -82 L-36 -70 L-26 -80 Z'), HOOD, { depth: 4 });
    part(ctx, shape('M18 -92 L34 -108 L54 -96 L58 -76 L46 -82 L40 -70 L30 -80 Z'), HOOD, { depth: 4 });
    eye(ctx, -36, -92, 4.4);
    eye(ctx, 40, -92, 4.4);
    hood(ctx);
    part(ctx, shape('M-22 -98 Q2 -84 25 -98 L23 -90 Q2 -76 -20 -90 Z'), GOLD, { depth: 2 });
    // braços da frente
    claw(ctx, -36, -80, -58, -58, -42 - up * 26, -36 - up * 44, 1);
    claw(ctx, 40, -80, 62, -58, 46 + up * 26, -36 - up * 44, 1);
    ctx.restore();
  }
};
