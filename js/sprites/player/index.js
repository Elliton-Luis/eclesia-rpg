import { look } from './looks.js';
import { drawClergyBody } from './clergy.js';
import { drawTemplarBody } from './templar.js';
import { drawMageBody } from './mage.js';
import { drawHead } from './head.js';
import { drawWeapon } from './weapon.js';
import { drawKnight } from './knight.js';

export function drawBody(ctx, s, fy) {
  const L = look(s);
  if (s.casta === 'clero') drawClergyBody(ctx, s, L, fy);
  else if (s.casta === 'templarios') drawTemplarBody(ctx, s, L, fy);
  else drawMageBody(ctx, s, L, fy);
}

// Classes já redesenhadas; as demais usam o desenho clássico.
const FIGURES = { guerreiro: drawKnight };

function drawClassicFigure(ctx, p, fy, moving) {
  const s = p.sub;
  const boot = s.casta === 'templarios' ? '#4a4438' : '#3a3a44';
  const legA = moving ? Math.sin(p.walkT * 14) * 4 : 0;
  const legB = moving ? -Math.sin(p.walkT * 14) * 4 : 0;
  ctx.fillStyle = '#2b2b33';
  ctx.fillRect(-9 + legA * 0.3, fy - 8, 5, 5);
  ctx.fillRect(4 + legB * 0.3, fy - 8, 5, 5);
  ctx.fillStyle = boot;
  ctx.fillRect(-9 + legA * 0.3, fy - 3, 5, 3);
  ctx.fillRect(4 + legB * 0.3, fy - 3, 5, 3);

  drawBody(ctx, s, fy);
  drawHead(ctx, s, fy);

  drawWeapon(ctx, p, fy);

  // Giro do Guerreiro: arcos de lâmina girando ao redor do corpo.
  if (p.spinT > 0 && p.spinDur > 0) {
    const prog = 1 - p.spinT / p.spinDur;
    const ang = prog * Math.PI * 2 * 1.8;
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#ff9d5c';
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      const a = ang + i * 2.09;
      ctx.beginPath();
      ctx.arc(0, fy - 16, 24 + i * 9, a, a + 0.85);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.55 * (1 - prog * 0.45);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      const a = ang + i * 0.7;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 20, fy - 16 + Math.sin(a) * 20);
      ctx.lineTo(Math.cos(a) * 34, fy - 16 + Math.sin(a) * 34);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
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

  // aura passiva brilhando ao redor (clero)
  if (s.aura) {
    ctx.globalAlpha = 0.12 + Math.sin(t * 4) * 0.05;
    ctx.fillStyle = s.accent;
    ctx.beginPath();
    ctx.arc(0, fy - 16, s.aura.radius * 0.32, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 1;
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

  const drawFigure = FIGURES[s.id];
  if (drawFigure) {
    ctx.translate(0, fy - bob);
    drawFigure(ctx, p, t);
    ctx.translate(0, -fy);
  } else {
    ctx.scale(p.facing, 1);
    drawClassicFigure(ctx, p, fy, moving);
  }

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
