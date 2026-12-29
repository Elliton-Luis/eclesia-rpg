import { clamp } from '../data/utils.js';

export function drawParticle(ctx, p) {
  const a = clamp(p.life / p.max, 0, 1);
  ctx.globalAlpha = a;
  ctx.fillStyle = p.color;
  if (p.shape === 'rect') {
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  } else {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * a, 0, 6.283);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawFloatText(ctx, f) {
  const a = clamp(f.life / f.max, 0, 1);
  ctx.globalAlpha = a;
  ctx.font = `900 ${f.size}px 'Segoe UI', system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(0,0,0,0.7)';
  ctx.strokeText(f.str, f.x, f.y);
  ctx.fillStyle = f.color;
  ctx.fillText(f.str, f.x, f.y);
  ctx.globalAlpha = 1;
}

export function drawRing(ctx, r) {
  const k = 1 - r.life / r.max;
  ctx.globalAlpha = clamp(r.life / r.max, 0, 1) * 0.9;
  ctx.strokeStyle = r.color;
  ctx.lineWidth = r.width * (1 - k * 0.5);
  ctx.beginPath();
  ctx.arc(r.x, r.y, r.r * k, 0, 6.283);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

export function drawProjectile(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.arc(0, 0, p.size + 4, 0, 6.283);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.arc(0, 0, p.size, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.arc(0, 0, p.size * 0.45, 0, 6.283);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();
}
