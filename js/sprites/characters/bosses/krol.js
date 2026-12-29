import { INK, part, flat, stroke, shape, oval, limb, glow } from '../../engine/ink.js';

const FEATHER = '#6b3529', DARK = '#43222a', PALE = '#a3805c', BONE = '#cbbd98', GOLD = '#b08a3a', TALON = '#3a323c', EYE = '#ff4a30';

// Fileiras de penas sobrepostas, de baixo para cima.
function plumage(ctx, x0, x1, yTop, yBottom, size, colors, bulge = 0) {
  const rows = Math.round((yBottom - yTop) / (size * 0.72));
  for (let r = rows; r >= 0; r--) {
    const y = yTop + r * size * 0.72, k = 1 - Math.abs(r / rows - 0.45) * bulge;
    const mid = (x0 + x1) / 2, half = (x1 - x0) / 2 * k, n = Math.max(2, Math.round(half * 2 / size));
    for (let i = 0; i <= n; i++) {
      const x = mid - half + (i + (r % 2) * 0.5 - 0.25) * (half * 2 / n);
      if (x < mid - half - 2 || x > mid + half + 2) continue;
      part(ctx, shape(`M${x - size * 0.52} ${y - 3} H${x + size * 0.52} Q${x + size * 0.5} ${y + size * 0.6} ${x} ${y + size} Q${x - size * 0.5} ${y + size * 0.6} ${x - size * 0.52} ${y - 3} Z`), colors[(r + i) % colors.length], { depth: 1.8, line: 1 });
    }
  }
}

function talons(ctx, x, step) {
  const lift = Math.max(0, step) * 5, fx = x + step * 7;
  part(ctx, limb(x, -30, fx, -12 - lift, 12, 7), DARK, { depth: 4 });
  for (const [dx, len] of [[-9, -9], [0, 1], [9, 10]]) {
    part(ctx, limb(fx + dx * 0.4, -8 - lift, fx + dx + len * 0.3, -3 - lift, 4.4, 3.6), GOLD, { depth: 1.8 });
    part(ctx, shape(`M${fx + dx + len * 0.3 - 3} ${-5 - lift} L${fx + dx + len * 0.3 + 3.4} ${-5 - lift} L${fx + dx + len * 0.7 + 1} ${2 - lift} Z`), TALON, { depth: 1 });
  }
}

// Asa: ombro no ponto de origem, penas longas para baixo.
function wing(ctx, x, y, side, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(side, 1);
  ctx.rotate(angle);
  const quills = [[4, 74, -0.02], [14, 76, -0.12], [23, 70, -0.24], [30, 60, -0.38], [34, 47, -0.55]];
  for (const [qx, len, a] of quills) {
    ctx.save();
    ctx.translate(qx, 10);
    ctx.rotate(a);
    part(ctx, shape(`M-7 0 H8 Q10 ${len * 0.7} 1 ${len} Q-9 ${len * 0.7} -7 0 Z`), DARK, { depth: 3 });
    stroke(ctx, shape(`M0 6 V${len - 9}`), '#744636', 1.3);
    ctx.restore();
  }
  for (const [qx, len, a] of [[4, 44, 0], [15, 44, -0.16], [25, 36, -0.36]]) {
    ctx.save();
    ctx.translate(qx, 4);
    ctx.rotate(a);
    part(ctx, shape(`M-8 0 H9 Q10 ${len * 0.7} 1 ${len} Q-9 ${len * 0.7} -8 0 Z`), FEATHER, { depth: 3 });
    ctx.restore();
  }
  part(ctx, shape('M-12 6 Q-10 -15 11 -17 Q34 -14 37 11 Q26 23 12 21 Q-6 22 -12 6 Z'), FEATHER, { depth: 5 });
  ctx.restore();
}

function totemClub(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  part(ctx, limb(-24, 0, 46, 0, 3.6, 4.6), '#4d3529', { depth: 2 });
  for (const k of [-10, 4]) stroke(ctx, shape(`M${k} -5 l5 10`), GOLD, 2.6);
  part(ctx, shape('M34 -13 L50 -19 L66 -15 L74 0 L66 15 L50 19 L34 13 L31 0 Z'), '#5c5a66', { depth: 6 });
  for (const [px, py, a] of [[48, -17, -0.2], [66, -11, 0.7], [73, 2, 1.6], [64, 13, 2.4], [47, 17, 3.3]]) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a);
    part(ctx, shape('M-5 3 L0 -15 L5 3 Z'), BONE, { depth: 1.6 });
    ctx.restore();
  }
  // olho talhado no totem
  part(ctx, oval(52, 0, 7.6), BONE, { depth: 2 });
  flat(ctx, oval(52, 0, 3.4), '#8f1f22');
  for (const dy of [9, 14]) part(ctx, shape(`M-22 ${dy - 9} q-5 8 -2 17 q6 -6 5 -16 z`), dy === 9 ? '#8f1f22' : PALE, { depth: 1.4 });
  ctx.restore();
}

function eye(ctx, x, y) {
  part(ctx, oval(x, y, 18.5), PALE, { depth: 4 });
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2;
    stroke(ctx, shape(`M${x + Math.cos(a) * 13} ${y + Math.sin(a) * 13} L${x + Math.cos(a) * 17.4} ${y + Math.sin(a) * 17.4}`), DARK, 1.5);
  }
  flat(ctx, oval(x, y, 12.6), INK);
  flat(ctx, oval(x, y, 11), '#e8dcc0');
  glow(ctx, x, y, 19, 'rgba(255,60,30,0.65)');
  flat(ctx, oval(x, y, 7.4), EYE);
  flat(ctx, oval(x, y, 3.6), INK);
  flat(ctx, oval(x - 3, y - 3.2, 1.6), '#fff');
}

function head(ctx) {
  // tufos em forma de orelha
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.translate(2, -112);
    ctx.scale(s, 1);
    part(ctx, shape('M12 -8 L36 -46 L40 -30 L49 -36 L44 -14 L36 6 Z'), DARK, { depth: 4 });
    part(ctx, shape('M20 -10 L35 -34 L36 -18 L40 -20 L33 2 Z'), FEATHER, { depth: 2.4 });
    ctx.restore();
  }
  part(ctx, shape('M-39 -96 Q-42 -130 2 -133 Q46 -130 43 -96 Q42 -70 2 -64 Q-38 -70 -39 -96 Z'), FEATHER, { depth: 7 });
  plumage(ctx, -27, 31, -84, -66, 10, [PALE, '#8a6a4c'], 0.4);
  eye(ctx, -16, -99);
  eye(ctx, 20, -99);
  // sobrancelhas de pena, que dão a carranca
  part(ctx, shape('M-41 -121 Q-20 -124 2 -103 L-1 -98 Q-20 -112 -38 -112 Z'), DARK, { depth: 2.4 });
  part(ctx, shape('M45 -121 Q24 -124 2 -103 L5 -98 Q24 -112 42 -112 Z'), DARK, { depth: 2.4 });
  part(ctx, shape('M-6 -96 Q2 -102 10 -96 Q9 -82 2 -73 Q-5 -82 -6 -96 Z'), '#c08f35', { depth: 3 });
  stroke(ctx, shape('M2 -94 V-80'), '#6a4a1c', 1.4);
  // pintura de guerra e coroa tribal
  stroke(ctx, shape('M-33 -84 L-23 -78 M-30 -77 L-21 -73 M37 -84 L27 -78 M34 -77 L25 -73'), '#9c2a26', 3);
  for (const [x, h, c] of [[-17, 22, PALE], [-8, 31, '#8f1f22'], [2, 40, BONE], [12, 31, '#8f1f22'], [21, 22, PALE]]) {
    part(ctx, shape(`M${x - 5} -124 Q${x - 7} ${-124 - h * 0.6} ${x + (x - 2) * 0.22} ${-126 - h} Q${x + 7} ${-124 - h * 0.6} ${x + 5} -124 Z`), c, { depth: 2 });
  }
  part(ctx, shape('M-26 -119 Q2 -136 30 -119 L29 -110 Q2 -127 -25 -110 Z'), GOLD, { depth: 2.6 });
  part(ctx, shape('M2 -133 l3 6 l7 1 l-5 5 l1 7 l-6 -3.4 l-6 3.4 l1 -7 l-5 -5 l7 -1 z'), '#e0b548', { depth: 1.8 });
}

const SWING = {
  move: { wing: -0.12, hand: [54, -34], club: -1.15 },
  raise: { wing: -2.1, hand: [62, -122], club: -2.1 },
  slam: { wing: -0.62, hand: [66, -34], club: 0.45 }
};

export const krol = {
  box: { left: 140, right: 156, top: 218, bottom: 34 },
  height: 150,
  paint(ctx, { bob, step, pose }) {
    const { wing: lift, hand, club } = SWING[pose];
    talons(ctx, -17, -step);
    talons(ctx, 17, step);
    ctx.save();
    ctx.translate(pose === 'slam' ? 4 : 0, bob);
    part(ctx, shape('M-14 -36 L-26 -4 L-13 -10 L-4 1 L5 -10 L17 -2 L22 -12 L16 -36 Z'), DARK, { depth: 4 }); // cauda
    part(ctx, shape('M-38 -78 Q-48 -44 -28 -22 Q0 -9 30 -22 Q50 -44 42 -78 Q2 -92 -38 -78 Z'), FEATHER, { depth: 8 });
    plumage(ctx, -25, 29, -72, -26, 13, [PALE, '#8a6a4c', PALE], 0.5);
    // cinto de couro com ossos e colar de presas
    part(ctx, shape('M-33 -31 Q2 -16 36 -31 L34 -21 Q2 -7 -31 -21 Z'), '#4d3529', { depth: 2.4 });
    for (const x of [-20, -8, 5, 18]) part(ctx, shape(`M${x - 3.4} ${-20 + Math.abs(x) * -0.1} h7 l-2.6 15 z`), BONE, { depth: 1.4 });
    wing(ctx, -36, -76, -1, pose === 'raise' ? -1.5 : 0.04 - step * 0.05);
    if (pose === 'raise') totemClub(ctx, hand[0], hand[1], club);
    wing(ctx, 38, -76, 1, lift);
    if (pose !== 'raise') totemClub(ctx, hand[0], hand[1], club);
    for (let i = 0; i < 3; i++) part(ctx, limb(hand[0] - 6 + i * 6, hand[1] - 6, hand[0] - 5 + i * 6, hand[1] + 5, 3.4, 2.8), GOLD, { depth: 1.4 });
    for (const x of [-22, -11, 1, 13, 24]) part(ctx, shape(`M${x - 4} ${-68 + Math.abs(x - 1) * -0.26} h8 L${x} ${-52 + Math.abs(x - 1) * -0.26} Z`), BONE, { depth: 1.5 });
    head(ctx);
    ctx.restore();
  }
};
