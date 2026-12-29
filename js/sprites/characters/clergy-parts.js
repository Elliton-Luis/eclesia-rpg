import { INK, part, flat, stroke, shape, oval, limb, glow } from '../engine/ink.js';

export const SKIN = '#b98f74', GOLD = '#b58a3c', IRON = '#4c5163', BONE = '#cfc2a2', VOID = '#0b0a10';

export function shoes(ctx, step, color = '#2b2228') {
  for (const [x, s] of [[-5, -step], [5, step]]) {
    const lift = Math.max(0, s) * 3, fx = x + s * 5;
    part(ctx, shape(`M${fx - 4.5} ${-7 - lift} h7 l5.4 6.6 h-12.4 z`), color, { depth: 1.6 });
  }
}

// Veste longa com barra rasgada. `half` é a meia largura da barra e `hem` a altura dela.
export function robe(ctx, color, { step, half, hem, top = -42, waist = 9.5, depth = 4 }) {
  const s = step * 2.2, w = half, cut = [0, 3.4, 0.6, 4, 1, 3.2, 0];
  let d = `M-9 ${top} Q0 ${top - 3} 10 ${top} Q${waist + 1} -26 ${w + s} ${hem}`;
  for (let i = 1; i < cut.length; i++) d += ` L${w + s - i * (w * 2 / 6)} ${hem + cut[i]}`;
  part(ctx, shape(`${d} Q${-waist - 1} -26 -9 ${top} Z`), color, { depth });
}

export function cross(ctx, x, y, size, color) {
  const t = size * 0.3;
  flat(ctx, shape(`M${x - t / 2} ${y - size * 0.45} h${t} v${size * 0.3} h${size * 0.3} v${t} h${-size * 0.3} v${size * 0.6} h${-t} v${-size * 0.6} h${-size * 0.3} v${-t} h${size * 0.3} z`), color);
}

// Manga larga em sino, do ombro até a mão.
export function sleeve(ctx, side, color, trim) {
  ctx.save();
  ctx.scale(side, 1);
  part(ctx, shape('M6 -42 Q15 -42 17 -32 L20 -20 L9 -17 L7 -28 Z'), color, { depth: 2.6 });
  part(ctx, shape('M20.4 -22 L20.4 -18.6 L9 -15.4 L8.6 -19 Z'), trim, { depth: 1 });
  ctx.restore();
}

export function hand(ctx, x, y, color = SKIN) { part(ctx, oval(x, y, 3.6, 3.8), color, { depth: 1.4 }); }

// Mãos postas à frente do peito, por cima da barba e da estola.
export function prayingArms(ctx, color, trim, skin = SKIN) {
  for (const [shoulder, wrist] of [[-12, -3], [15, 6]]) {
    part(ctx, limb(shoulder, -33, wrist, -22, 5.4, 4.4), color, { depth: 2 });
    part(ctx, oval(wrist, -22.6, 4.4, 3), trim, { depth: 1 });
  }
  part(ctx, shape('M1 -38 Q-4 -31 -4 -24 L1.4 -22 Z'), skin, { depth: 1.2 });
  part(ctx, shape('M2 -38 Q7 -31 7 -24 L1.6 -22 Z'), skin, { depth: 1.2 });
}

export function eyes(ctx, y, color, halo) {
  glow(ctx, 3, y, 5.5, halo);
  glow(ctx, 10, y, 5.5, halo);
  flat(ctx, shape(`M0.4 ${y - 1.6} L5.2 ${y + 0.2} L1.4 ${y + 1.2} Z M12.4 ${y - 1.6} L8 ${y + 0.2} L11.4 ${y + 1.2} Z`), color);
}

export function staffShaft(ctx, color, top, bottom = 25) {
  part(ctx, limb(0, bottom, 0, top, 1.9, 1.9), color, { depth: 1 });
  part(ctx, shape(`M-2.4 ${bottom - 3} h4.8 l-2.4 7 z`), IRON, { depth: 0.8 });
}

export function chain(ctx, d) {
  const p = shape(d);
  stroke(ctx, p, INK, 2.6);
  ctx.setLineDash([1.6, 1.7]);
  stroke(ctx, p, '#b9b2a2', 1.3);
  ctx.setLineDash([]);
}
