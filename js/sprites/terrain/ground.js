import { TILE } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';
import { drawTuft } from './paths.js';
import { drawRock } from './nature.js';
import { drawTreeBase } from './trees.js';

export function grass(ctx, { x, y, tx, ty, region, blendedColor }) {
  ctx.fillStyle = blendedColor;
  ctx.fillRect(x, y, TILE, TILE);
  drawTuft(ctx, x, y, tx, ty, region);
}

export function wheat(ctx, { x, y }) {
  ctx.fillStyle = '#c9b84b';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = '#a89a34';
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(x + 4, y + 6 + i * 9, 24, 2);
    ctx.fillRect(x + 8, y + 10 + i * 9, 16, 1);
  }
  // espigas inclinadas soltas
  ctx.fillStyle = '#8a7a28';
  for (let i = 0; i < 2; i++) {
    const ex = x + 8 + i * 14, ey = y + 8 + i * 6;
    ctx.fillRect(ex, ey, 4, 2);
    ctx.fillRect(ex + 4, ey - 1, 2, 4);
  }
}

// Só o chão: a terra batida vem de drawPaths, que junta os tiles numa mancha contínua.
export function trail(ctx, { x, y, blendedColor }) {
  ctx.fillStyle = blendedColor;
  ctx.fillRect(x, y, TILE, TILE);
}

export function mud(ctx, { x, y }) {
  // lodo do pântano roxo-sombrio
  ctx.fillStyle = '#4a3f56';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = '#5d4f6b';
  ctx.beginPath();
  ctx.ellipse(x + 16, y + 16, 8, 5, 0, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = 'rgba(150,125,180,0.35)';
  ctx.fillRect(x + 4, y + 6, 8, 3);
}

export function swampWater(ctx, { x, y, tx, t }) {
  // água turva do pântano roxo
  ctx.fillStyle = '#3a3f5a';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.strokeStyle = 'rgba(150,155,215,0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 2; i++) {
    const yy = y + 10 + i * 14 + Math.sin(t * 2 + tx * 0.7 + i) * 2;
    ctx.beginPath();
    ctx.arc(x + 16, yy, 9, 0, 6.283);
    ctx.stroke();
  }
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

export function tree(ctx, { x, y, tx, ty, region }, world) {
  drawTreeBase(ctx, world, x, y, tx, ty, region);
}

export function rock(ctx, { x, y, tx, ty, region }) {
  drawRock(ctx, x, y, tx, ty, region);
}
