import { beasts } from './beasts.js';
import { oozes } from './oozes.js';
import { undead } from './undead.js';
import { humanoids } from './humanoids.js';
import { constructs } from './constructs.js';
import { bosses } from './bosses.js';

const SPRITES = { ...beasts, ...oozes, ...undead, ...humanoids, ...constructs, ...bosses };

function drawFallback(ctx, m, { col, dark, eyes }) {
  // fallback genérico para inimigos sem sprite dedicado
  const r = m.w / 2;
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.8, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.arc(0, r * 0.35, r * 0.45, 0, Math.PI);
  ctx.fill();
  eyes(-r * 0.25, -r * 0.15);
  eyes(r * 0.25, -r * 0.15);
}

export function drawMonster(ctx, m, t) {
  const d = m.def;
  ctx.save();
  ctx.translate(m.x, m.y);
  if (m.dying) {
    const k = Math.max(0, m.dieT / 0.3);
    ctx.globalAlpha = k;
    ctx.scale(k, k);
  }
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(0, m.h / 2 + 2, m.w * 0.5, 4, 0, 0, 6.283);
  ctx.fill();
  ctx.globalAlpha = 1;

  const flash = m.hitT > 0;
  const col = flash ? '#ffffff' : d.color;
  const dark = flash ? '#dddddd' : d.dark;
  const bob = d.behavior === 'hop' ? Math.abs(Math.sin(t * 6 + m.x * 0.05)) * 4 : 0;
  ctx.translate(0, -bob);

  // vulnerável? pisca dourado
  if (m.stunned > 0 && Math.floor(t * 10) % 2 === 0) ctx.globalAlpha = 0.6;

  const eyes = (ex, ey) => {
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(ex - 2, ey, 2.6, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(ex + 2, ey, 2.6, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(ex - 2 + m.facing, ey, 1.3, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(ex + 2 + m.facing, ey, 1.3, 0, 6.283); ctx.fill();
  };

  const drawBody = SPRITES[d.id] || drawFallback;
  drawBody(ctx, m, { d, col, dark, t, eyes });

  // raro: brilho dourado pulsante
  if (d.rare) {
    ctx.strokeStyle = 'rgba(255,210,63,' + (0.5 + Math.sin(t * 5) * 0.3).toFixed(2) + ')';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -2, m.w * 0.7, 0, 6.283);
    ctx.stroke();
  }
  // chefe final: aura vermelho/ardente
  if (d.finalBoss) {
    ctx.strokeStyle = 'rgba(255,70,60,' + (0.45 + Math.sin(t * 3) * 0.25).toFixed(2) + ')';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -4, m.w * 0.85, 0, 6.283);
    ctx.stroke();
  }

  // Congelado (Batismo): camada de gelo translúcida, brilho azulado e cristais.
  if (m.frozenT > 0) {
    ctx.globalAlpha = 0.4 + Math.sin(t * 6) * 0.06;
    ctx.fillStyle = '#aee8ff';
    ctx.beginPath();
    ctx.arc(0, -2, m.w * 0.72, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0f3b55';
    ctx.strokeStyle = '#d8f4ff';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 5; i++) {
      const a = Math.floor(t * 8 + i * 1.25) * 0.9;
      const cx = Math.cos(a) * m.w * 0.3;
      const cy = Math.sin(a) * m.w * 0.3 - 2;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 4);
      ctx.lineTo(cx + 1.8, cy - 1);
      ctx.lineTo(cx, cy + 4);
      ctx.lineTo(cx - 1.8, cy - 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#bfe8ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -2, m.w * 0.72 + 2, Math.PI * 0.9, Math.PI * 2.1);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  if (!m.dying && m.hp < m.maxHp) {
    const bw = m.w + 8;
    const ratio = m.hp / m.maxHp;
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(m.x - bw / 2, m.y - m.h / 2 - 12, bw, 5);
    ctx.fillStyle = ratio > 0.5 ? '#6fbf4b' : ratio > 0.25 ? '#ffb020' : '#ff5c5c';
    ctx.fillRect(m.x - bw / 2, m.y - m.h / 2 - 12, bw * ratio, 5);
  }
}
