import { hash2 } from '../../world/noise.js';
import { part, stroke, shape, INK } from '../engine/ink.js';

const OUTDOOR = '#5d5c60', INDOOR = '#565a68';
const INDOOR_REGIONS = new Set(['catacumbas', 'gruta', 'cova', 'torre']);

const BOULDERS = [
  { stones: ['M2 30 L5 12 L17 3 L28 12 L31 30 Z'], cracks: 'M17 4 L14 14 L19 21 M14 14 L8 18' },
  { stones: ['M10 28 L13 8 L24 5 L31 18 L30 30 Z', 'M0 31 L3 19 L12 15 L19 22 L19 31 Z'], cracks: 'M23 6 L21 16 L26 23' },
  { stones: ['M4 30 L10 11 L15 -5 L22 9 L29 30 Z', 'M18 31 L22 21 L30 20 L33 31 Z'], cracks: 'M15 -3 L16 10 L12 20' }
];

// Pedra do cenário: o formato vem da posição e a cor vem do ambiente.
export function drawRock(ctx, x, y, tx, ty, region) {
  const { stones, cracks } = BOULDERS[(hash2(tx * 13, ty * 29) >>> 0) % BOULDERS.length];
  const color = INDOOR_REGIONS.has(region) ? INDOOR : OUTDOOR;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(12,8,24,0.32)';
  ctx.beginPath();
  ctx.ellipse(17, 30, 18, 4.5, 0, 0, 6.283);
  ctx.fill();
  for (const d of stones) {
    const p = shape(d);
    stroke(ctx, p, INK, 3.4);
    part(ctx, p, color, { depth: 4 });
  }
  stroke(ctx, shape(cracks), INK, 1);
  ctx.restore();
}
