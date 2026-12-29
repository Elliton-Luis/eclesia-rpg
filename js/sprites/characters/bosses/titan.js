import { INK, part, flat, stroke, shape, oval, glow } from '../../engine/ink.js';

const ROCK = '#5b5a63', DARK_ROCK = '#403f4a', MOSS = '#4a5b2a', ROOT = '#3f2d22', IRON = '#4a4f60', RUNE = '#c48bff', HALO = 'rgba(160,80,255,0.6)';

function rock(ctx, d, color = ROCK, depth = 6) { part(ctx, shape(d), color, { depth }); }

function rune(ctx, x, y, size, d) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  glow(ctx, 0, 0, 13, HALO);
  stroke(ctx, shape(d), '#7a35c9', 3.4);
  stroke(ctx, shape(d), RUNE, 1.7);
  ctx.restore();
}

const RUNE_A = 'M0 -7 V7 M-5 -2 L0 -7 L5 -2 M-4 5 H4', RUNE_B = 'M-5 -6 L5 6 M5 -6 L-5 6 M0 -7 V7', RUNE_C = 'M-4 -7 V7 M-4 -5 L5 0 L-4 4';

function leg(ctx, x, step) {
  const lift = Math.max(0, step) * 5, fx = x + step * 6;
  rock(ctx, `M${x - 13} -40 L${x + 12} -42 L${fx + 14} ${-22 - lift} L${fx - 13} ${-20 - lift} Z`, DARK_ROCK, 5);
  rock(ctx, `M${fx - 16} ${-22 - lift} L${fx + 10} ${-25 - lift} L${fx + 19} ${-12 - lift} L${fx + 21} ${-lift} H${fx - 18} Z`);
}

function moss(ctx, d) { part(ctx, shape(d), MOSS, { depth: 2 }); }

function fist(ctx, x, y) {
  rock(ctx, `M${x - 19} ${y - 15} L${x + 6} ${y - 21} L${x + 21} ${y - 8} L${x + 20} ${y + 13} L${x + 4} ${y + 21} L${x - 17} ${y + 15} L${x - 23} ${y} Z`);
  stroke(ctx, shape(`M${x - 8} ${y + 17} L${x - 7} ${y + 4} M${x + 2} ${y + 20} L${x + 3} ${y + 5} M${x + 12} ${y + 17} L${x + 12} ${y + 4}`), INK, 2);
}

function arm(ctx, side, sx, sy, hx, hy) {
  const mx = (sx + hx) / 2 + side * 7, my = (sy + hy) / 2;
  rock(ctx, `M${sx - 13} ${sy - 6} L${sx + 13} ${sy - 8} L${mx + 13} ${my} L${mx - 11} ${my + 5} Z`, DARK_ROCK, 5);
  rock(ctx, `M${mx - 14} ${my - 6} L${mx + 13} ${my - 9} L${hx + 17} ${hy - 13} L${hx - 15} ${hy - 9} Z`);
  part(ctx, shape(`M${hx - 18} ${hy - 23} L${hx + 17} ${hy - 26} L${hx + 19} ${hy - 13} L${hx - 18} ${hy - 9} Z`), IRON, { depth: 3 });
  for (const k of [-11, 0, 11]) flat(ctx, oval(hx + k, hy - 17.6, 1.7), '#8d93a6');
  fist(ctx, hx, hy);
}

const HANDS = { move: [64, -26], raise: [54, -142], slam: [66, -12] };

export const titan = {
  box: { left: 100, right: 100, top: 178, bottom: 14 },
  height: 132,
  paint(ctx, { bob, step, pose }) {
    const [hx, hy] = HANDS[pose];
    leg(ctx, -23, -step);
    leg(ctx, 23, step);
    ctx.save();
    ctx.translate(0, bob);
    rock(ctx, 'M-30 -52 L28 -54 L34 -36 L15 -28 L-14 -27 L-34 -35 Z', DARK_ROCK);
    // corrente partida do cativeiro
    rock(ctx, 'M-52 -108 L-22 -122 L20 -123 L53 -108 L49 -72 L30 -48 L-28 -47 L-49 -70 Z', ROCK, 11);
    stroke(ctx, shape('M-24 -120 L-14 -98 L-25 -80 M24 -121 L31 -99 L20 -84 L28 -62 M-28 -49 L-19 -63'), INK, 2);
    // coração arcano entre as rochas
    flat(ctx, shape('M0 -106 L15 -92 L11 -72 L-1 -63 L-14 -73 L-16 -92 Z'), '#120a1f');
    glow(ctx, 0, -85, 34, 'rgba(170,90,255,0.9)');
    part(ctx, shape('M0 -102 L10 -90 L6 -73 L-2 -68 L-10 -76 L-11 -91 Z'), '#8a45dd', { depth: 4 });
    rune(ctx, -34, -91, 1.05, RUNE_A);
    rune(ctx, 38, -89, 1.05, RUNE_B);
    moss(ctx, 'M-51 -109 L-22 -122 L4 -122.6 L-1 -115 L-9 -117 L-14 -108 L-22 -112 L-29 -102 L-36 -107 L-46 -99 Z');
    stroke(ctx, shape('M-45 -72 Q-32 -62 -34 -47 Q-35 -38 -26 -32 M44 -74 Q38 -60 41 -48'), INK, 5.4);
    stroke(ctx, shape('M-45 -72 Q-32 -62 -34 -47 Q-35 -38 -26 -32 M44 -74 Q38 -60 41 -48'), ROOT, 3.2);
    // cabeça pequena, afundada entre os ombros
    rock(ctx, 'M-14 -110 L-17 -126 L-6 -137 L12 -137 L21 -126 L18 -109 L4 -102 Z', '#67656f', 5);
    flat(ctx, shape('M-10 -123 L3 -119 L16 -123 L14 -114.6 L-8 -114.6 Z'), '#0d0814');
    for (const x of [-2.6, 9.4]) { glow(ctx, x, -118.4, 9, HALO); flat(ctx, oval(x, -118.4, 2.6, 1.9), '#eed8ff'); }
    moss(ctx, 'M-15 -127 L-6 -138 L12 -138 L17 -131 L9 -132 L4 -127 L-3 -132 L-8 -125 Z');
    arm(ctx, -1, -50, -96, -65 - step * 3, -26);
    rock(ctx, 'M-74 -92 L-68 -114 L-46 -124 L-30 -112 L-33 -91 L-54 -80 Z', ROCK, 7);
    moss(ctx, 'M-70 -108 L-66 -115 L-46 -125 L-33 -114 L-41 -111 L-46 -102 L-53 -109 L-60 -99 Z');
    arm(ctx, 1, 51, -96, hx, hy);
    rock(ctx, 'M75 -92 L70 -115 L47 -125 L31 -113 L34 -91 L55 -80 Z', ROCK, 7);
    rock(ctx, 'M46 -122 L51 -144 L60 -119 Z', '#7a45b8', 3);
    rock(ctx, 'M58 -118 L69 -134 L70 -111 Z', '#6a38a5', 3);
    rune(ctx, 54, -99, 1, RUNE_C);
    ctx.restore();
  }
};
