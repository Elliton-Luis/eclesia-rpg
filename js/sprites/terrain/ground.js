import { TILE } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';
import { pathPalette, pathish, blendColors, shadeColor } from './colors.js';
import { drawRock } from './nature.js';
import { drawTreeBase } from './trees.js';

export function grass(ctx, { x, y, tx, ty, region, blendedColor }) {
  ctx.fillStyle = blendedColor;
  ctx.fillRect(x, y, TILE, TILE);
  const gd = (hash2(tx, ty) >>> 0) % 10;
  // mancha sutil que quebra a repetição
  if (gd === 0) { ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(x + 8, y + 18, 8, 5); }
  // um pequeno detalhe ambiental de cada bioma (menos ruído por tile)
  if (region === 'campos') {
    ctx.fillStyle = '#c9b84b';
    ctx.fillRect(x + 5 + gd * 2, y + 3 + (gd % 3) * 8, 2, 8);
  } else if (region === 'floresta' || region === 'lobos' || region === 'sagrado') {
    if (gd < 3) {
      ctx.fillStyle = '#2e5c22';
      ctx.beginPath(); ctx.ellipse(x + 8 + gd * 6, y + 22, 6, 3, 0, 0, 6.283); ctx.fill();
    }
  } else if (region === 'pantano') {
    ctx.fillStyle = 'rgba(28,18,48,0.45)';
    ctx.beginPath(); ctx.ellipse(x + 10 + gd * 3, y + 20, 8, 3, 0, 0, 6.283); ctx.fill();
  } else if (region === 'cemiterio') {
    ctx.fillStyle = 'rgba(90,90,70,0.55)';
    ctx.fillRect(x + 6, y + 23, 5, 2);
  } else if (region === 'colinas') {
    if (gd < 4) {
      ctx.fillStyle = '#7a7a70';
      ctx.fillRect(x + 4 + gd * 6, y + 18 + gd, 4, 3);
    }
  } else if (region === 'prado' || region === 'norte' || region === 'varzea' || region === 'vila' || region === '') {
    if (gd === 0) {
      ctx.fillStyle = '#e8d05a';
      ctx.fillRect(x + 14, y + 16, 2, 2);
    }
  }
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

export function trail(ctx, { x, y, tx, ty, region, blendedColor }, world) {
  // Trilha de terra batida com desgaste natural: o tom do tile é calculado
  // pelo grau de "batimento" (vizinhança de trilha em raio 1 e 2), então o
  // centro da trilha fica totalmente batido e as beiradas se dissolvem no
  // chão do bioma sem bordas pintadas (gradiente de ~2 tiles).
  const palette = pathPalette(region);
  const k = pathish(world, tx, ty);
  const hv = (hash2(tx * 7, ty * 13) >>> 0) % 1000;

  // Tom principal: mistura o chão do bioma com a terra batida
  ctx.fillStyle = blendColors(blendedColor, palette.core, Math.min(1, k * 0.92));
  ctx.fillRect(x, y, TILE, TILE);

  if (k > 0.45) {
    // Núcleo compactado: marca oval levemente mais escura no centro
    if (hv % 3 !== 0) {
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = palette.core;
      ctx.beginPath(); ctx.ellipse(x + 16, y + 16, 10, 8, 0, 0, 6.283); ctx.fill();
      ctx.globalAlpha = 1;
    }
    // Pedrinhas soltas (mais claras que a terra)
    if (hv % 5 < 2) {
      ctx.fillStyle = palette.pebble;
      ctx.fillRect(x + 6 + (hv % 6) * 4, y + 8 + ((hv / 6) % 5) * 4, 2, 2);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(x + 7 + (hv % 6) * 4, y + 9 + ((hv / 6) % 5) * 4, 2, 2);
    }
    // Tufos de palha e sulcos de carroça na direção do caminho
    const vert = (world.pathTiles.has((tx - 1) + ',' + ty) || world.wornTiles.has((tx - 1) + ',' + ty)) && (world.pathTiles.has((tx + 1) + ',' + ty) || world.wornTiles.has((tx + 1) + ',' + ty));
    ctx.fillStyle = 'rgba(0,0,0,0.13)';
    if (vert) {
      ctx.fillRect(x + 9, y + 12, 2, 8);
      if (hv % 4 === 0) ctx.fillRect(x + 21, y + 10, 2, 6);
    } else {
      ctx.fillRect(x + 12, y + 9, 8, 2);
      if (hv % 4 === 0) ctx.fillRect(x + 10, y + 21, 6, 2);
    }
  } else if (k > 0.12) {
    // Beirada frágil: tufos de grama sobrevivente e palha mais clara,
    // quebrando a linha reta da borda contra o mato
    const g = hv % 5;
    if (g < 3) {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(x + 4 + g * 8, y + 6 + ((hv >> 3) % 4) * 7, 3, 2);
      ctx.fillStyle = shadeColor(palette.core, 26);
      ctx.fillRect(x + 13 + g * 5, y + 20 + ((hv >> 6) % 3) * 4, 4, 1);
    }
    // resquício de grama resistente na beira exposta
    ctx.fillStyle = blendedColor;
    ctx.globalAlpha = 0.35;
    ctx.fillRect(x + 4 + ((hv >> 9) % 4) * 7, y + 12 + ((hv >> 11) % 3) * 6, 2, 3);
    ctx.globalAlpha = 1;
  }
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
