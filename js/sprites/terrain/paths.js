import { TILE, WORLD_W } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';
import { INK, part, shape, stroke, tones } from '../engine/ink.js';
import { pathPalette, blendColors, groundColor } from './colors.js';

const PATH = new Set(['n', 'p', 'd', 'E']);
const LAYERS = [ // da borda ao centro: raio da mancha e quanto ela é terra
  { r: 28, mix: 0.45 },
  { r: 24, mix: 1 }
];

const noise = (tx, ty, k) => ((hash2(tx * 7 + k * 101, ty * 13 + k * 57) >>> 0) % 1000) / 1000;

function blob(ctx, cx, cy, r, tx, ty) {
  ctx.beginPath();
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2, k = r * (0.84 + noise(tx, ty, i) * 0.34);
    ctx.lineTo(cx + Math.cos(a) * k, cy + Math.sin(a) * k);
  }
  ctx.closePath();
  ctx.fill();
}

function cobble(ctx, x, y, tx, ty) {
  // o calçamento falha em trechos inteiros, gasto pelo uso
  const worn = 0.15 + noise(tx >> 1, ty >> 1, 19) * 0.7;
  for (let i = 0; i < 4; i++) {
    if (noise(tx, ty, 20 + i) < worn) continue;
    const px = x + 4 + (i % 2) * 14 + noise(tx, ty, 30 + i) * 9 - 3, py = y + 5 + (i >> 1) * 14 + noise(tx, ty, 40 + i) * 9 - 3;
    const w = 7 + noise(tx, ty, 50 + i) * 6, h = 5 + noise(tx, ty, 60 + i) * 3;
    part(ctx, shape(`M${px + 2} ${py} h${w - 4} l2.4 2 v${h - 3} l-2.6 2.4 h${-w + 4} l-2.2 -2.2 v${-h + 4} z`), i % 3 ? '#5a5862' : '#66626a', { depth: 1.6, line: 1.2 });
  }
}

function details(ctx, x, y, tx, ty, c, color) {
  if (c === 'p') { cobble(ctx, x, y, tx, ty); return; }
  const v = noise(tx, ty, 70), px = x + 6 + noise(tx, ty, 71) * 18, py = y + 6 + noise(tx, ty, 72) * 18;
  if (v < 0.22) {
    part(ctx, shape(`M${px} ${py} l4 -2 l4 2 l-1 4 h-6 z`), '#625e62', { depth: 1.4, line: 1.2 });
  } else if (v < 0.6) {
    stroke(ctx, shape(`M${px - 5} ${py} q5 -2 10 0`), tones(color).shade, 1.6);
  }
}

// Trilhas e praças: manchas de terra que se juntam, sem mostrar a grade.
export function drawPaths(ctx, world, tx0, ty0, tx1, ty1) {
  const cells = [];
  for (let ty = Math.max(0, ty0 - 1); ty <= Math.min(world.rows - 1, ty1 + 1); ty++) {
    for (let tx = Math.max(0, tx0 - 1); tx <= Math.min(world.cols - 1, tx1 + 1); tx++) {
      const c = world.tileAt(tx, ty);
      if (!PATH.has(c)) continue;
      const region = world.regionGrid[ty * WORLD_W + tx];
      cells.push({ tx, ty, c, core: pathPalette(region).core, ground: groundColor(region) });
    }
  }
  for (const { r, mix } of LAYERS) {
    for (const { tx, ty, core, ground } of cells) {
      ctx.fillStyle = blendColors(ground, core, mix);
      const cx = (tx + 0.35 + noise(tx, ty, 80) * 0.3) * TILE, cy = (ty + 0.35 + noise(tx, ty, 81) * 0.3) * TILE;
      blob(ctx, cx, cy, r, tx, ty);
    }
  }
  for (const { tx, ty, c, core } of cells) details(ctx, tx * TILE, ty * TILE, tx, ty, c, core);
}

const BLADES = {
  floresta: '#24401f', lobos: '#24401f', sagrado: '#2a4a26', pantano: '#33284a', cemiterio: '#474d3a',
  colinas: '#5c5740', ruinas: '#573a30', templo: '#4c2f37', forte: '#3a4431', campos: '#8f8440'
};

// Capim e flores espalhados, para o chão não ficar liso.
export function drawTuft(ctx, x, y, tx, ty, region) {
  const v = noise(tx, ty, 90);
  if (v > 0.42) return;
  const px = x + 5 + noise(tx, ty, 91) * 22, py = y + 12 + noise(tx, ty, 92) * 16, h = 5 + noise(tx, ty, 93) * 5;
  const color = BLADES[region] || '#3a5732';
  stroke(ctx, shape(`M${px - 4} ${py} q-1 ${-h * 0.6} -3 ${-h * 0.8} M${px - 1} ${py} q0 ${-h} -1 ${-h * 1.2} M${px + 2} ${py} q1 ${-h * 0.8} 3 ${-h}`), color, 1.8);
  if (v < 0.035 && region !== 'cemiterio') {
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(px, py - h - 1, 3.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = tx % 2 ? '#a83b44' : '#b9a35a';
    ctx.beginPath(); ctx.arc(px, py - h - 1, 2, 0, 6.283); ctx.fill();
  }
}
