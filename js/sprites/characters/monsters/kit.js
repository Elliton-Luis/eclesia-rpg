import { INK, part, flat, stroke, shape, oval, limb, glow } from '../../engine/ink.js';

export const BONE = '#b3a88c', IRON = '#5a6070', RUST = '#6e4a38', LEATHER = '#4a3226', DARK = '#0d0a12';
export const EVIL = '#c77dff', EVIL_HALO = 'rgba(150,60,255,0.6)';

// Lasca de pedra negra: a magia que criou os monstros ainda aparece no corpo deles.
export function shard(ctx, x, y, length, angle = 0, width = length * 0.36) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  glow(ctx, 0, -length * 0.5, length * 0.9, 'rgba(140,60,255,0.42)');
  part(ctx, shape(`M${-width / 2} 2 L${-width * 0.62} ${-length * 0.55} L0 ${-length} L${width * 0.56} ${-length * 0.6} L${width / 2} 2 Z`), '#2c2440', { depth: width * 0.24, line: 1.2 });
  stroke(ctx, shape(`M${-width * 0.12} -1 L${-width * 0.16} ${-length * 0.52} L0 ${-length + 2}`), '#a55cf0', 1.1);
  ctx.restore();
}

// Olhos sem pupila, inclinados para dentro.
export function eyes(ctx, x, y, gap = 7, color = EVIL, halo = EVIL_HALO, size = 1) {
  const eye = side => `M${x + side * gap / 2 - 2.6 * size * side * -1} ${y - 2 * size} L${x + side * gap / 2 - 2.4 * size * side} ${y + 0.4 * size} L${x + side * gap / 2 + 1.6 * size * side} ${y + 1.7 * size} Z`;
  glow(ctx, x - gap / 2, y, 6 * size, halo);
  glow(ctx, x + gap / 2, y, 6 * size, halo);
  flat(ctx, shape(`${eye(-1)} ${eye(1)}`), color);
}

export function teeth(ctx, x0, x1, y, size, up = false) {
  let d = '';
  for (let x = x0; x < x1 - 0.5; x += size) d += `M${x} ${y} h${size} l${-size / 2} ${up ? -size * 1.3 : size * 1.3} z `;
  flat(ctx, shape(d), BONE);
}

export function claws(ctx, x, y, side = 1, size = 5) {
  for (const k of [-1, 0, 1]) flat(ctx, shape(`M${x + k * 2.4 - 1.2} ${y} l${side * 1.5} ${size} l${1.4} ${-size} z`), BONE);
}

function leg(ctx, x, step, { color, legW, boot, hip }) {
  const lift = Math.max(0, step) * 3.4, fx = x + step * 5.5;
  part(ctx, limb(x, hip, fx, -5 - lift, legW, legW * 0.78), color, { depth: legW * 0.45 });
  part(ctx, shape(`M${fx - legW - 0.6} ${-6 - lift} h${legW * 1.7} q${legW * 1.2} 1.6 ${legW * 1.25} 6 h${-legW * 3} z`), boot, { depth: 1.7 });
}

const TORSO = (w, top, hip, waist) => `M${-w} ${top + 3} Q0 ${top - 5} ${w + 1} ${top + 3} Q${w + 1.6} ${(top + hip) / 2} ${waist} ${hip + 3} Q0 ${hip + 7} ${-waist} ${hip + 3} Q${-w - 2} ${(top + hip) / 2} ${-w} ${top + 3} Z`;

// Boneco de duas pernas. Cada criatura troca cores, medidas, cabeça, costas e arma.
export function biped(ctx, { step, bob }, o) {
  const { skin, cloth = skin, legs = cloth, boot = LEATHER, w = 10, top = -40, hip = -17, waist = w * 0.8, legW = 3.8, armW = 3.4, lean = 0 } = o;
  const hand = o.hand || [17, -22], back = o.backHand || [-15, -19];
  for (const [x, s] of [[-w * 0.46, -step], [w * 0.46, step]]) leg(ctx, x, s, { color: legs, legW, boot, hip });
  ctx.save();
  ctx.translate(0, bob);
  ctx.rotate(lean);
  if (o.behind) o.behind(ctx);
  part(ctx, limb(-w + 1, top + 6, back[0], back[1] + step * 1.6, armW, armW * 0.9), o.sleeve || skin, { depth: 1.5 });
  if (o.offhand) o.offhand(ctx, back[0], back[1] + step * 1.6);
  part(ctx, shape(TORSO(w, top, hip, waist)), cloth, { depth: 3.4 });
  if (o.chest) o.chest(ctx);
  o.head(ctx);
  if (o.weapon) o.weapon(ctx, hand[0], hand[1] - step * 1.6);
  part(ctx, limb(w - 2, top + 6, hand[0], hand[1] - step * 1.6, armW, armW), o.sleeve || skin, { depth: 1.5 });
  if (o.over) o.over(ctx);
  ctx.restore();
}

export function rags(ctx, y, w, color) {
  part(ctx, shape(`M${-w} ${y} Q0 ${y + 3} ${w} ${y} L${w + 2} ${y + 11} L${w - 3} ${y + 7} L${w * 0.4} ${y + 13} L0 ${y + 8} L${-w * 0.45} ${y + 14} L${-w + 2} ${y + 8} L${-w - 2} ${y + 12} Z`), color, { depth: 2 });
}

// Perna de quadrúpede, com joelho.
export function paw(ctx, x, y, step, color, thick = 4.2) {
  const lift = Math.max(0, step) * 3.5, fx = x + step * 7, kx = (x + fx) / 2 - 1.5;
  part(ctx, limb(x, y, kx, -8 - lift, thick, thick * 0.66), color, { depth: 1.6 });
  part(ctx, limb(kx, -8 - lift, fx, -2.4 - lift, thick * 0.62, thick * 0.58), color, { depth: 1.2 });
}

export { INK, part, flat, stroke, shape, oval, limb, glow };
