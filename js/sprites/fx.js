import { clamp } from '../data/utils.js';

const fade = r => clamp(r.life / r.max, 0, 1);

// Aviso no chão: o círculo enche até a hora do golpe.
export function drawMark(ctx, m) {
  const k = 1 - fade(m);
  ctx.save();
  ctx.translate(m.x, m.y);
  ctx.fillStyle = ctx.strokeStyle = m.color;
  ctx.globalAlpha = 0.16;
  ctx.beginPath();
  ctx.arc(0, 0, m.r, 0, 6.283);
  ctx.fill();
  ctx.globalAlpha = 0.38;
  ctx.beginPath();
  ctx.arc(0, 0, m.r * k, 0, 6.283);
  ctx.fill();
  ctx.globalAlpha = 0.95;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, m.r, 0, 6.283);
  ctx.stroke();
  ctx.restore();
}

// Onda do chefe: um arco que cresce e tem uma abertura.
function wave(ctx, r) {
  const from = r.gap + r.open / 2, to = r.gap - r.open / 2 + 6.283, reach = r.r * (1 - r.life / r.max);
  ctx.globalAlpha = 0.35 + fade(r) * 0.6;
  for (const [color, width] of [['#1a0a10', r.width + 6], [r.color, r.width], ['#fff', r.width * 0.3]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(r.x, r.y, Math.max(1, reach), from, to);
    ctx.stroke();
  }
}

function pillar(ctx, r) {
  const k = fade(r), w = r.width * (0.4 + k * 0.6), h = 300;
  const light = ctx.createLinearGradient(0, r.y - h, 0, r.y);
  light.addColorStop(0, 'rgba(255,255,255,0)');
  light.addColorStop(1, r.color);
  ctx.globalAlpha = k * 0.75;
  ctx.fillStyle = light;
  ctx.fillRect(r.x - w / 2, r.y - h, w, h);
  ctx.fillRect(r.x - w / 5, r.y - h, w / 2.5, h);
  ctx.beginPath();
  ctx.ellipse(r.x, r.y, w * 0.8, w * 0.26, 0, 0, 6.283);
  ctx.fill();
}

function bolt(ctx, r) {
  ctx.globalAlpha = fade(r);
  ctx.lineJoin = 'round';
  for (const [color, width] of [[r.color, 7], ['#fff', 2.5]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    r.points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
}

// Rastro do golpe: meia-lua que varre de um lado para o outro.
function slash(ctx, r) {
  const k = 1 - fade(r), half = 1.15, head = -half + half * 2 * Math.min(1, k * 1.7), tail = -half + half * 2 * Math.max(0, k * 1.5 - 0.5);
  ctx.save();
  ctx.translate(r.x, r.y);
  ctx.rotate(r.angle);
  ctx.scale(1, r.side);
  ctx.globalAlpha = fade(r) * 0.85;
  for (const [color, thick] of [[r.color, 0.42], ['#fff', 0.16]]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, r.r, tail, head);
    ctx.arc(-r.r * thick, 0, r.r * (1 - thick * 0.25), head, tail, true);
    ctx.fill();
  }
  ctx.restore();
}

function spark(ctx, r) {
  const k = fade(r), far = r.r * (1.3 - k * 0.6), near = far * (1 - k);
  ctx.globalAlpha = k;
  ctx.strokeStyle = r.color;
  ctx.lineWidth = 3 * k + 1;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = r.angle + i * 1.047, cos = Math.cos(a), sin = Math.sin(a);
    ctx.moveTo(r.x + cos * near, r.y + sin * near);
    ctx.lineTo(r.x + cos * far, r.y + sin * far);
  }
  ctx.stroke();
}

const SHAPES = { wave, pillar, bolt, slash, spark };
export function drawFx(ctx, r) {
  SHAPES[r.kind](ctx, r);
  ctx.globalAlpha = 1;
}

// Monstro possuído: brasa vermelha no chão e risco que gira.
export function drawEliteAura(ctx, m, t) {
  const y = m.y + m.h / 2, r = m.w * 0.75 + Math.sin(t * 5) * 2;
  ctx.save();
  ctx.translate(m.x, y);
  ctx.scale(1, 0.42);
  ctx.fillStyle = 'rgba(255,60,50,0.28)';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, 6.283);
  ctx.fill();
  ctx.strokeStyle = '#ff5a48';
  ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, r, t * 2.4 + i * 2.094, t * 2.4 + i * 2.094 + 1.3);
    ctx.stroke();
  }
  ctx.restore();
}

// Na masmorra, a luz do herói é a única: longe dele o chão some no escuro.
export function drawDarkness(ctx, cam, p) {
  const light = ctx.createRadialGradient(p.x, p.y, 110, p.x, p.y, 680);
  light.addColorStop(0, 'rgba(8,6,16,0.05)');
  light.addColorStop(0.5, 'rgba(8,6,16,0.42)');
  light.addColorStop(1, 'rgba(8,6,16,0.74)');
  ctx.fillStyle = light;
  ctx.fillRect(cam.x, cam.y, cam.w, cam.h);
}
