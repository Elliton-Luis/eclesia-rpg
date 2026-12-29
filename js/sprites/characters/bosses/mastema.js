import { INK, part, flat, stroke, shape, oval, limb, glow } from '../../engine/ink.js';

const ASH = '#4a2f36', DARK_ASH = '#33222b', WING = '#571a22', HORN = '#a5834a', BONE = '#c2b490', IRON = '#444858', FIRE = '#ffb347', HALO = 'rgba(255,90,20,0.7)';

function ember(ctx, d, width = 2) {
  stroke(ctx, shape(d), '#d63a12', width + 2);
  stroke(ctx, shape(d), FIRE, width);
}

function wing(ctx, side, lift) {
  ctx.save();
  ctx.translate(side * 24, -96);
  ctx.scale(side, 1);
  ctx.rotate(-lift);
  part(ctx, shape('M0 4 Q22 -46 52 -62 L62 -78 L66 -58 Q92 -46 98 -8 L88 -18 L86 12 L74 -6 L66 26 L54 2 L42 34 L32 8 L18 32 Z'), WING, { depth: 7 });
  stroke(ctx, shape('M2 2 Q26 -44 62 -60 M62 -60 Q82 -30 86 10 M62 -60 Q68 -20 66 24 M60 -58 Q46 -14 42 32'), INK, 4.4);
  stroke(ctx, shape('M2 2 Q26 -44 62 -60 M62 -60 Q82 -30 86 10 M62 -60 Q68 -20 66 24 M60 -58 Q46 -14 42 32'), '#7d3036', 2);
  flat(ctx, shape('M72 -30 l6 8 l-5 6 z M50 -14 l5 5 l-6 7 z'), INK);
  ctx.restore();
}

function leg(ctx, x, step) {
  const lift = Math.max(0, step) * 5, fx = x + step * 6;
  part(ctx, limb(x, -42, fx + 5, -25 - lift, 14, 9), ASH, { depth: 5 });
  part(ctx, limb(fx + 5, -25 - lift, fx - 2, -10 - lift, 8.4, 6.4), DARK_ASH, { depth: 3 });
  part(ctx, shape(`M${fx - 11} ${-12 - lift} h17 l9 12 h-9 l-3 -4 l-3 4 h-15 z`), '#2a2329', { depth: 3 });
}

function claw(ctx, x, y) {
  for (const [dx, dy, a] of [[-8, 8, 0.3], [-1, 11, 0], [7, 9, -0.35]]) {
    ctx.save();
    ctx.translate(x + dx, y + dy);
    ctx.rotate(a);
    part(ctx, shape('M-3.4 -4 h6.8 L1 13 Z'), BONE, { depth: 1.4 });
    ctx.restore();
  }
  part(ctx, oval(x, y, 12, 11), ASH, { depth: 4 });
}

function arm(ctx, sx, sy, ex, ey, hx, hy) {
  part(ctx, limb(sx, sy, ex, ey, 15, 11), ASH, { depth: 5 });
  part(ctx, limb(ex, ey, hx, hy, 11.4, 9.6), ASH, { depth: 4 });
  const mx = (ex + hx) / 2, my = (ey + hy) / 2;
  part(ctx, limb(mx, my, mx + (hx - mx) * 0.5, my + (hy - my) * 0.5, 12.6), IRON, { depth: 3 });
  claw(ctx, hx, hy);
}

// Anjo caído: a auréola partida ainda flutua sobre os chifres.
function brokenHalo(ctx) {
  glow(ctx, 3, -156, 32, 'rgba(255,150,40,0.45)');
  for (const d of ['M-24 -154 Q-20 -164 0 -164', 'M10 -163 Q28 -161 30 -153 Q24 -146 6 -145', 'M-4 -145 Q-19 -147 -23 -151']) {
    stroke(ctx, shape(d), INK, 6.4);
    stroke(ctx, shape(d), '#c98a2e', 3.6);
    stroke(ctx, shape(d), '#ffdf8f', 1.2);
  }
}

function head(ctx) {
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.translate(3, -120);
    ctx.scale(s, 1);
    part(ctx, shape('M9 -4 Q30 -10 34 -28 Q35 -42 26 -52 Q50 -44 49 -22 Q46 4 14 12 Z'), HORN, { depth: 4 });
    stroke(ctx, shape('M24 -4 L20 -12 M35 -10 L28 -18 M43 -22 L34 -26'), '#6a4c25', 1.6);
    ctx.restore();
  }
  // crinas
  part(ctx, shape('M-22 -122 L-34 -106 L-26 -106 L-34 -88 L-20 -92 L-19 -76 L-8 -86 L4 -74 L13 -86 L24 -76 L25 -92 L39 -88 L31 -106 L39 -106 L27 -122 Z'), '#1f1820', { depth: 4 });
  // rosto de crânio de bode
  part(ctx, shape('M-16 -118 Q-15 -134 3 -135 Q21 -134 21 -118 L16 -104 L13 -86 L4 -80 L-5 -86 L-10 -104 Z'), BONE, { depth: 5 });
  flat(ctx, shape('M-12 -116 L0 -110 L-3 -103 L-10 -106 Z M18 -116 L7 -110 L10 -103 L16 -106 Z'), INK);
  for (const x of [-5.4, 12.4]) { glow(ctx, x, -109, 11, HALO); flat(ctx, oval(x, -109, 2.8, 2.2), '#ffd98a'); }
  flat(ctx, shape('M0 -94 l2.6 5 h-4 z M8 -94 l-2.6 5 h4 z'), INK);
  stroke(ctx, shape('M3.6 -128 L2 -118 L5 -112'), '#6b5f49', 1.6);
}

const SWING = {
  move: { elbow: [60, -62], hand: [62, -34] },
  raise: { elbow: [66, -112], hand: [62, -146] },
  slam: { elbow: [62, -52], hand: [70, -22] }
};

export const mastema = {
  box: { left: 142, right: 142, top: 200, bottom: 16 },
  height: 168,
  paint(ctx, { bob, step, pose }) {
    const { elbow, hand } = SWING[pose];
    ctx.save();
    ctx.translate(0, bob);
    const lift = pose === 'raise' ? 0.22 : step * 0.07;
    wing(ctx, -1, lift);
    wing(ctx, 1, lift);
    // cauda
    const tail = shape('M-14 -36 Q-48 -30 -56 -12 Q-60 2 -76 -4');
    stroke(ctx, tail, INK, 11);
    stroke(ctx, tail, DARK_ASH, 7.4);
    part(ctx, shape('M-73 4 L-94 -8 L-76 -15 L-79 -5 Z'), '#7a1f22', { depth: 2 });
    ctx.restore();
    leg(ctx, -22, -step);
    leg(ctx, 22, step);
    ctx.save();
    ctx.translate(0, bob);
    part(ctx, shape('M-47 -100 Q0 -120 50 -100 Q50 -74 34 -56 Q32 -40 25 -32 Q0 -23 -24 -32 Q-31 -40 -32 -56 Q-48 -74 -47 -100 Z'), ASH, { depth: 11 });
    stroke(ctx, shape('M2 -100 L1 -42 M-36 -80 Q-16 -68 0 -77 Q18 -68 38 -80 M-17 -60 Q1 -54 19 -60 M-15 -48 Q1 -42 17 -48'), '#20151c', 2.4);
    // a pele rachada deixa ver a brasa
    glow(ctx, 2, -76, 36, 'rgba(255,90,20,0.4)');
    ember(ctx, 'M2 -98 L-5 -86 L4 -78 L-2 -64 L5 -54');
    ember(ctx, 'M4 -78 L17 -82 L24 -74 M-5 -86 L-18 -89 L-25 -80', 1.4);
    part(ctx, shape('M-27 -40 Q0 -31 29 -40 L31 -14 L22 -20 L16 -4 L8 -16 L1 1 L-7 -16 L-15 -4 L-21 -20 L-30 -14 Z'), '#2e1c22', { depth: 4 });
    part(ctx, shape('M-29 -43 Q0 -33 31 -43 L31 -34 Q0 -24 -29 -34 Z'), IRON, { depth: 2.4 });
    for (const x of [-17, 1, 19]) {
      const y = x === 1 ? -31 : -34;
      part(ctx, shape(`M${x - 7} ${y - 1} Q${x - 7} ${y - 9} ${x} ${y - 9} Q${x + 7} ${y - 9} ${x + 7} ${y - 1} L${x + 4} ${y + 2} V${y + 6} H${x - 4} V${y + 2} Z`), BONE, { depth: 2 });
      flat(ctx, oval(x - 2.8, y - 1.6, 1.9, 2.2), INK);
      flat(ctx, oval(x + 2.8, y - 1.6, 1.9, 2.2), INK);
    }
    arm(ctx, -47, -90, -62, -62, -61 - step * 3, -34);
    head(ctx);
    brokenHalo(ctx);
    arm(ctx, 49, -90, elbow[0], elbow[1], hand[0], hand[1]);
    for (const [x, d] of [[-48, -1], [50, 1]]) {
      part(ctx, oval(x, -96, 19, 17), ASH, { depth: 6 });
      ember(ctx, `M${x - d * 6} -106 L${x + d * 3} -98 L${x - d * 3} -90 L${x + d * 6} -83`, 1.5);
      for (const k of [-6, 4, 13]) part(ctx, shape(`M${x + d * k - 4} -108 L${x + d * (k + 6)} -125 L${x + d * k + 5} -107 Z`), HORN, { depth: 1.6 });
    }
    ctx.restore();
  }
};
