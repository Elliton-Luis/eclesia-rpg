import { hash2 } from '../../world/noise.js';
import { treePalette } from './colors.js';

// Árvore minimalista - ancorada em 1 tile do mundo (32x32), 3 variações por
// bioma. Sem contorno (sem silhueta nem traço), copa e tronco sempre mais
// escuros que o chão (paleta de treePalette). Determinística por tile, ancorada
// no chão do tile — a copa pode extravasar um pouco o bloco, ganhando presença
// no cenário sem perder o posicionamento lógico.
export function drawTree(ctx, x, y, region, tx, ty, t) {
  const hv = (hash2(tx * 13, ty * 7) >>> 0) % 1000;
  const pal = treePalette(region);
  const isDead = region === 'cemiterio';
  const isSwamp = region === 'pantano';
  const cx = x + 16;
  const base = y + 30; // onde o tronco toca o chão
  const lean = (hv % 11) < 3 ? -1 : (hv % 11) < 6 ? 1 : 0;
  const v = hv % 3; // três variações por bioma

  // sombra tênue na base
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(cx + lean * 2, base + 1, 11, 2.7, 0, 0, 6.283);
  ctx.fill();
  ctx.globalAlpha = 1;

  if (isDead) return drawDeadTree(ctx, cx, base, lean, pal, v);
  if (isSwamp) return drawSwampTree(ctx, cx, base, lean, pal, v, tx);

  const sway = Math.sin(t * 1.3 + tx * 0.13 + ty * 0.09) * 0.8;
  ctx.save();
  ctx.translate(sway + lean, 0);

  // tronco curto e encorpado
  ctx.fillStyle = pal.trunk;
  ctx.fillRect(cx - 1.8, base - 16, 3.6, 16);
  ctx.fillRect(cx - 3.4, base - 2.5, 6.8, 2.5);

  if (v === 0) {
    // esférica: copa redonda única
    ctx.fillStyle = pal.leaf;
    ctx.beginPath(); ctx.arc(cx, base - 19, 12, 0, 6.283); ctx.fill();
    ctx.fillStyle = pal.leaf2;
    ctx.beginPath(); ctx.arc(cx - 4, base - 23, 5, 0, 6.283); ctx.fill();
  } else if (v === 1) {
    // cônica: dois triângulos empilhados (pinheiro/morro)
    ctx.fillStyle = pal.leaf;
    ctx.beginPath(); ctx.moveTo(cx, base - 32); ctx.lineTo(cx - 11, base - 10); ctx.lineTo(cx + 11, base - 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = pal.leaf2;
    ctx.beginPath(); ctx.moveTo(cx, base - 21); ctx.lineTo(cx - 9, base - 4); ctx.lineTo(cx + 9, base - 4); ctx.closePath(); ctx.fill();
  } else {
    // achatada: copa larga e baixa (carvalho/olmo)
    ctx.fillStyle = pal.leaf;
    ctx.beginPath(); ctx.ellipse(cx, base - 14, 14, 7, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = pal.leaf2;
    ctx.beginPath(); ctx.ellipse(cx - 5, base - 19, 6, 5, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = pal.leaf3;
    ctx.beginPath(); ctx.ellipse(cx + 6, base - 14, 5, 4, 0, 0, 6.283); ctx.fill();
  }
  ctx.restore();
}

// Variações mortas (cemitério): galhos nus, toco ou árvore fina desgrenhada.
export function drawDeadTree(ctx, cx, base, lean, pal, v) {
  ctx.save();
  ctx.translate(lean, 0);
  ctx.fillStyle = pal.trunk;
  ctx.strokeStyle = pal.trunk;
  ctx.lineWidth = 2;
  if (v === 0) {
    ctx.fillRect(cx - 1.2, base - 18, 2.4, 18);
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i - 1) * 0.7;
      const len = 11 + (i % 2) * 5;
      ctx.beginPath();
      ctx.moveTo(cx, base - 16);
      ctx.lineTo(cx + Math.cos(a) * len, base - 17 + Math.sin(a) * len);
      ctx.stroke();
    }
  } else if (v === 1) {
    ctx.fillRect(cx - 2.5, base - 9, 5, 9);
    ctx.fillRect(cx - 2.5, base - 12, 7, 3.5);
  } else {
    ctx.fillRect(cx - 1.2, base - 23, 2.4, 23);
    ctx.beginPath(); ctx.arc(cx, base - 26, 5, 0, 6.283); ctx.fill();
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i - 1) * 0.9;
      const len = 9 + (i % 2) * 4;
      ctx.beginPath();
      ctx.moveTo(cx, base - 24);
      ctx.lineTo(cx + Math.cos(a) * len, base - 24 + Math.sin(a) * len);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// Variações do pântano: tronco retorcido e copa murcha pendendo.
export function drawSwampTree(ctx, cx, base, lean, pal, v, tx) {
  ctx.save();
  ctx.translate(lean + Math.sin(tx * 0.13 + v * 2) * 0.6, 0);
  const droop = v * 3 - 3; // inclinação murcha determinística
  const sway = Math.sin(v * 2 + tx * 0.2) * 0.8;
  ctx.translate(sway, 0);

  ctx.fillStyle = pal.trunk;
  ctx.beginPath();
  ctx.moveTo(cx - 2, base - 17);
  ctx.quadraticCurveTo(cx - 5 + droop, base - 10, cx + droop, base - 1);
  ctx.quadraticCurveTo(cx + 5, base - 10, cx + 2, base - 17);
  ctx.closePath(); ctx.fill();

  if (v === 1) {
    // galhos laterais baixos
    ctx.strokeStyle = pal.trunk;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + droop, base - 12);
    ctx.lineTo(cx - 8 + droop, base - 7);
    ctx.moveTo(cx + droop, base - 7);
    ctx.lineTo(cx + 8 + droop, base - 5);
    ctx.stroke();
  }

  // copa caída
  ctx.fillStyle = pal.leaf;
  ctx.beginPath();
  ctx.ellipse(cx + droop, base - 18, 12, 7, -0.3 + droop * 0.05, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = pal.leaf2;
  ctx.beginPath();
  ctx.ellipse(cx + droop - 3.5, base - 22, 6, 4.5, 0, 0, 6.283);
  ctx.fill();
  ctx.restore();
}

// Pedras com formatos variados (determinístico por tile). Tintadas pelo bioma,
// para acompanharem o ambiente externo ou a masmorra onde estão.
export function drawRock(ctx, x, y, tx, ty, region) {
  const hv = (hash2(tx * 13, ty * 29) >>> 0) % 100;
  const interior = region === 'catacumbas' || region === 'gruta' || region === 'cova' || region === 'torre';
  const light = interior ? '#9da2ad' : '#9a9a9a';
  const mid = interior ? '#7b8089' : '#787878';
  const dark = interior ? '#4d515a' : '#53514e';
  if (hv < 60) {
    // pedregulho ruggedo
    ctx.fillStyle = mid;
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 30);
    ctx.lineTo(x + 7, y + 8);
    ctx.lineTo(x + 20, y + 3);
    ctx.lineTo(x + 28, y + 17);
    ctx.lineTo(x + 25, y + 30);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.moveTo(x + 7, y + 8);
    ctx.lineTo(x + 20, y + 3);
    ctx.lineTo(x + 23, y + 14);
    ctx.lineTo(x + 12, y + 16);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(x + 20, y + 3);
    ctx.lineTo(x + 28, y + 17);
    ctx.lineTo(x + 25, y + 30);
    ctx.lineTo(x + 21, y + 20);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x + 14, y + 16); ctx.lineTo(x + 13, y + 22); ctx.stroke();
  } else if (hv < 85) {
    // laje baixa e plana
    ctx.fillStyle = mid;
    ctx.beginPath(); ctx.ellipse(x + 16, y + 24, 13, 6, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = light;
    ctx.beginPath(); ctx.ellipse(x + 16, y + 22, 10, 3.5, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.ellipse(x + 16, y + 26, 10, 3.5, 0, 0, Math.PI); ctx.fill();
  } else {
    // pico pontudo
    ctx.fillStyle = mid;
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 30);
    ctx.lineTo(x + 16, y + 2);
    ctx.lineTo(x + 29, y + 30);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.moveTo(x + 7, y + 26);
    ctx.lineTo(x + 16, y + 2);
    ctx.lineTo(x + 16, y + 26);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = dark;
    ctx.fillRect(x + 15, y + 8, 3, 20);
  }
  // base de terra/musgo integrando ao chão
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath(); ctx.ellipse(x + 16, y + 30, 12, 2.5, 0, 0, 6.283); ctx.fill();
}
