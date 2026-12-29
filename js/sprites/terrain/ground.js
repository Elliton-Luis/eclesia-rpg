import { TILE } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';
import { drawTuft } from './paths.js';
import { INK, part, shape, stroke } from '../engine/ink.js';

export function grass(ctx, { x, y, tx, ty, region }) {
  drawTuft(ctx, x, y, tx, ty, region);
}

export function wheat(ctx, { x, y, tx, ty }) {
  for (let i = 0; i < 5; i++) {
    const h = hash2(tx * 11 + i, ty * 19 + i * 7) >>> 0;
    const px = x + 3 + i * 6.4, py = y + 16 + h % 15, lean = (h >>> 5) % 7 - 3, top = py - 19 - (h >>> 9) % 6;
    const stem = shape(`M${px} ${py} Q${px} ${py - 9} ${px + lean} ${top + 5}`);
    stroke(ctx, stem, INK, 2.6);
    stroke(ctx, stem, '#8a7637', 1.3);
    part(ctx, shape(`M${px + lean} ${top - 4} q4 5 0 11 q-4 -6 0 -11 z`), '#b0923f', { depth: 1.2, line: 1 });
  }
}

// A cor da água vem de drawWetGround; aqui só as ondas, em parte dos tiles.
const RIPPLE_SHARE = 40; // porcentagem dos tiles de água com onda
const ripplePhase = (tx, ty) => (hash2(tx, ty) >>> 0) % 100;
export const hasRipple = (tx, ty) => ripplePhase(tx, ty) < RIPPLE_SHARE;

export function swampWater(ctx, { x, y, tx, ty, t }) {
  const k = (t * 0.35 + ripplePhase(tx, ty) / RIPPLE_SHARE) % 1;
  ctx.strokeStyle = `rgba(140,140,200,${(0.4 * (1 - k)).toFixed(2)})`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(x + 16, y + 16, 3 + k * 13, 1.5 + k * 7, 0, 0, 6.283);
  ctx.stroke();
}

export function water(ctx, { x, y, tx, t }) {
  ctx.fillStyle = '#3a6fa8';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.strokeStyle = 'rgba(159,208,255,0.45)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 2; i++) {
    const yy = y + 10 + i * 14 + Math.sin(t * 2 + tx * 0.8 + i * 2) * 2;
    ctx.beginPath();
    ctx.moveTo(x + 2, yy);
    ctx.lineTo(x + TILE - 2, yy);
    ctx.stroke();
  }
}

export function lava(ctx, { x, y, tx, ty, t }) {
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x, y, TILE, TILE);
  const gl = 0.6 + Math.sin(t * 4 + tx * 0.6 + ty * 0.4) * 0.3;
  ctx.fillStyle = 'rgba(255,140,40,' + gl.toFixed(2) + ')';
  ctx.beginPath();
  ctx.arc(x + 16, y + 16, 9, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,220,120,' + (gl * 0.8).toFixed(2) + ')';
  ctx.beginPath();
  ctx.arc(x + 16, y + 16, 4, 0, 6.283);
  ctx.fill();
}
