import { glow } from '../engine/ink.js';
import { drawFigure } from './figure.js';

const BEAM_HEIGHT = 230, BEAM_OPENING = 0.7;

// Coluna de luz que desce do céu: forte no começo e tênue até a graça acabar.
function drawDivineLight(ctx, p, feet, t) {
  const age = p.dodge.dur - p.dodgeT;
  const arrival = Math.max(0, 1 - age / BEAM_OPENING), ending = Math.min(1, p.dodgeT);
  const width = 20 + arrival * 26;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = (0.24 + arrival * 0.6 + Math.sin(t * 5) * 0.04) * ending;
  const light = ctx.createLinearGradient(0, feet - BEAM_HEIGHT, 0, feet);
  light.addColorStop(0, 'transparent');
  light.addColorStop(1, '#ffe9a0');
  ctx.fillStyle = light;
  ctx.beginPath();
  ctx.moveTo(-width * 0.5, feet - BEAM_HEIGHT);
  ctx.lineTo(width * 0.5, feet - BEAM_HEIGHT);
  ctx.lineTo(width, feet);
  ctx.lineTo(-width, feet);
  ctx.fill();
  glow(ctx, 0, feet - 24, 46, '#ffe08a');
  ctx.restore();
}

export function drawPlayer(ctx, p, t) {
  const s = p.sub;
  const moving = Math.hypot(p.vx, p.vy) > 20;
  const bob = moving ? Math.sin(p.walkT * 14) * 2 : 0;

  ctx.globalAlpha = 0.22;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + p.h / 2 + 2, p.w / 2, 5, 0, 0, 6.283);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.save();
  if (p.hurtT > 0) ctx.globalAlpha = 0.6;
  if (p.invuln > 0 && Math.floor(t * 20) % 2 === 0) ctx.globalAlpha *= 0.5;

  ctx.translate(p.x, p.y + bob);
  const fy = p.h / 2;

  // aura passiva do clero: luz baixa no chão, em volta dos pés
  if (s.aura) {
    ctx.save();
    ctx.translate(0, fy);
    ctx.scale(1, 0.4);
    ctx.globalAlpha *= 0.3 + Math.sin(t * 3) * 0.08;
    glow(ctx, 0, 0, s.aura.radius * 0.5, s.accent);
    ctx.restore();
  }

  // Fadiga espiritual: aura cinzenta abatida quando o clero está exausto.
  if (p.status.fatigue > 0) {
    const k = Math.min(1, p.status.fatigue / 20);
    ctx.globalAlpha = 0.18 + Math.sin(t * 2) * 0.06;
    ctx.fillStyle = '#5a5a6a';
    ctx.beginPath();
    ctx.arc(0, fy - 14, 20 + Math.sin(t * 3) * 2, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 0.6 * k;
    ctx.strokeStyle = '#8a8a9a';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(0, fy - 14, 24, 0, 6.283);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }

  if (p.dodgeT > 0 && p.dodge.haste) drawDivineLight(ctx, p, fy, t);

  ctx.translate(0, fy - bob);
  drawFigure(ctx, p, t);
  ctx.translate(0, -fy);

  // Confissão: halo dourado discreto de proteção (imunidade).
  if (p.status.immune > 0) {
    const pulse = 0.5 + Math.sin(t * 5) * 0.2;
    ctx.globalAlpha = 0.3 + pulse * 0.2;
    ctx.strokeStyle = '#ffe66d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, fy - 16, 25, 0, 6.283);
    ctx.stroke();
    ctx.globalAlpha = 0.16 + pulse * 0.14;
    ctx.fillStyle = '#ffe66d';
    ctx.beginPath();
    ctx.arc(0, fy - 16, 30, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(0, fy - 16, 2 + Math.sin(t * 9) * 1.5, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Unção dos Enfermos: aura quente e pulsante de fortalecimento.
  if (p.status.uncaoT > 0) {
    const pulse = 0.5 + Math.sin(t * 7) * 0.3;
    ctx.globalAlpha = 0.35 + pulse * 0.3;
    ctx.strokeStyle = '#ffb35c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, fy - 16, 17 + pulse * 3, 0, 6.283);
    ctx.stroke();
    ctx.globalAlpha = 0.15 + pulse * 0.2;
    ctx.fillStyle = '#ff9d5c';
    ctx.beginPath();
    ctx.arc(0, fy - 16, 25 + pulse * 5, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  if (p.status.shieldT > 0) {
    ctx.strokeStyle = '#ffe9a0';
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.arc(0, fy - 16, 20, 0, 6.283);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}
