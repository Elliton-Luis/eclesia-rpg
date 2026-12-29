import { TILE, WORLD_W } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';
import { INK, part, shape, stroke } from '../engine/ink.js';
import { pathPalette, hexToRgb } from './colors.js';

const PATH = new Set(['n', 'p', 'd', 'E']);
const REACH = 40;            // raio da mancha de um tile; as vizinhas se somam
const SOLID = 0.4;           // parte do raio em que a mancha é opaca
const BLEND = 4;             // distância, em tiles, da mistura de cor entre biomas
const WET = { y: [124, 106, 52], s: [54, 44, 68], q: [42, 40, 68] }; // trigo, lodo e água parada

const noise = (tx, ty, k) => ((hash2(tx * 7 + k * 101, ty * 13 + k * 57) >>> 0) % 1000) / 1000;

// Mancha de borda macia, um pouco achatada e deslocada para não mostrar a grade.
function softSpot(ctx, tx, ty, [r, g, b], reach) {
  const size = reach * (0.88 + noise(tx, ty, 82) * 0.24), rgb = `${r | 0},${g | 0},${b | 0}`;
  ctx.save();
  ctx.translate((tx + 0.36 + noise(tx, ty, 80) * 0.28) * TILE, (ty + 0.36 + noise(tx, ty, 81) * 0.28) * TILE);
  ctx.rotate(noise(tx, ty, 83) * Math.PI);
  ctx.scale(1, 0.86 + noise(tx, ty, 84) * 0.14);
  const fade = ctx.createRadialGradient(0, 0, size * SOLID, 0, 0, size);
  fade.addColorStop(0, `rgba(${rgb},1)`);
  fade.addColorStop(0.5, `rgba(${rgb},0.55)`);
  fade.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = fade;
  ctx.fillRect(-size, -size, size * 2, size * 2);
  ctx.restore();
}

function eachCell(world, tx0, ty0, tx1, ty1, visit) {
  for (let ty = Math.max(0, ty0 - 1); ty <= Math.min(world.rows - 1, ty1 + 1); ty++) {
    for (let tx = Math.max(0, tx0 - 1); tx <= Math.min(world.cols - 1, tx1 + 1); tx++) visit(tx, ty, world.tileAt(tx, ty));
  }
}

const trailColors = new Map();
function coreColor(region) {
  if (!trailColors.has(region)) trailColors.set(region, hexToRgb(pathPalette(region).core));
  return trailColors.get(region);
}

// Cor da terra: média dos biomas em volta, para a trilha mudar aos poucos.
function trailColor(world, tx, ty) {
  const sum = [0, 0, 0];
  for (const dy of [-BLEND, 0, BLEND]) {
    for (const dx of [-BLEND, 0, BLEND]) {
      const x = Math.min(world.cols - 1, Math.max(0, tx + dx)), y = Math.min(world.rows - 1, Math.max(0, ty + dy));
      coreColor(world.regionGrid[y * WORLD_W + x]).forEach((v, k) => { sum[k] += v / 9; });
    }
  }
  return sum;
}

// Lajes gastas, quase enterradas: poucas, juntas e na cor da terra.
function cobble(ctx, x, y, tx, ty, edge) {
  if (edge || noise(tx >> 1, ty >> 1, 19) > 0.3) return;
  for (let i = 0; i < 2; i++) {
    const px = x + 3 + i * 15 + noise(tx, ty, 30 + i) * 4, py = y + 5 + noise(tx, ty, 40 + i) * 14;
    const w = 11 + noise(tx, ty, 50 + i) * 6, h = 7 + noise(tx, ty, 60 + i) * 4;
    const slab = shape(`M${px + 3} ${py} h${w - 6} q3 0 3 3 v${h - 6} q0 3 -3 3 h${6 - w} q-3 0 -3 -3 v${6 - h} q0 -3 3 -3 z`);
    ctx.fillStyle = 'rgba(112,102,98,0.34)';
    ctx.fill(slab);
    stroke(ctx, slab, 'rgba(30,20,24,0.3)', 1.2);
  }
}

function details(ctx, x, y, tx, ty, c, edge) {
  if (c === 'p') { cobble(ctx, x, y, tx, ty, edge); return; }
  const v = noise(tx, ty, 70), px = x + 6 + noise(tx, ty, 71) * 18, py = y + 6 + noise(tx, ty, 72) * 18;
  if (v < 0.04) {
    part(ctx, shape(`M${px} ${py} l4 -2 l4 2 l-1 4 h-6 z`), '#625e62', { depth: 1.4, line: 1.2 });
  } else if (v < 0.45) {
    stroke(ctx, shape(`M${px - 6} ${py} q6 -2 12 0`), 'rgba(24,14,18,0.22)', 2);
  }
}

// Trigo, lodo e água parada: a cor do chão muda sem borda reta.
export function drawWetGround(ctx, world, tx0, ty0, tx1, ty1) {
  for (const kind of Object.keys(WET)) {
    eachCell(world, tx0, ty0, tx1, ty1, (tx, ty, c) => { if (c === kind) softSpot(ctx, tx, ty, WET[kind], REACH * 1.05); });
  }
}

// Trilhas e praças: manchas de terra que se juntam, sem mostrar a grade.
export function drawPaths(ctx, world, tx0, ty0, tx1, ty1) {
  const cells = [];
  eachCell(world, tx0, ty0, tx1, ty1, (tx, ty, c) => { if (PATH.has(c)) cells.push({ tx, ty, c }); });
  for (const { tx, ty } of cells) softSpot(ctx, tx, ty, trailColor(world, tx, ty), REACH);
  for (const { tx, ty, c } of cells) {
    const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => !PATH.has(world.tileAt(tx + dx, ty + dy))).length;
    details(ctx, tx * TILE, ty * TILE, tx, ty, c, edge);
  }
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
