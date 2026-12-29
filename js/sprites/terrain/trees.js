import { TILE, WORLD_W } from '../../data/constants.js';
import { hash2 } from '../../world/noise.js';
import { INK, part, flat, stroke, shape, oval } from '../engine/ink.js';
import { bake, drawSprite } from '../engine/bake.js';
import { treePalette } from './colors.js';

const BASE_Y = 27;           // altura do pé do tronco dentro do tile
const FADE_NEAR = 46, FADE_FAR = 100;
const FADED_ALPHA = 0.3;     // copa sobre o jogador: ainda visível, sem escondê-lo
const TRUNK_BOX = { left: 26, right: 26, top: 74, bottom: 8 };
const CANOPY_BOX = { left: 70, right: 70, top: 142, bottom: 0 };

const weight = (tx, ty) => hash2(tx * 13, ty * 7) >>> 0;

// Numa mata fechada, só a árvore de maior peso da vizinhança cresce; as outras viram mato baixo.
export function isTallTree(world, tx, ty) {
  const own = weight(tx, ty);
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if ((dx || dy) && world.tileAt(tx + dx, ty + dy) === 't' && weight(tx + dx, ty + dy) > own) return false;
    }
  }
  return true;
}

function species(region, tx, ty) {
  if (region === 'cemiterio') return 'dead';
  if (region === 'pantano') return 'swamp';
  return ['oak', 'pine', 'elm'][weight(tx, ty) % 3];
}

const TRUNKS = {
  oak: 'M-6 -64 L-7 -30 Q-8 -12 -20 1 L-9 -2 L-4 4 L2 -2 L12 4 L11 -3 L20 0 Q9 -12 8 -30 L7 -64 Z',
  elm: 'M-5 -66 L-9 -36 Q-5 -14 -15 2 L-5 -2 L1 4 L6 -2 L17 2 Q7 -14 6 -34 L8 -66 Z',
  pine: 'M-4 -60 L-6 -10 L-13 2 L-4 -1 L1 4 L6 -1 L14 2 L7 -10 L5 -60 Z',
  swamp: 'M-4 -66 Q-13 -44 -5 -28 Q-3 -12 -22 3 L-9 0 L-3 5 L4 -1 L13 5 L11 -1 L23 2 Q9 -12 8 -28 Q2 -44 8 -66 Z',
  dead: 'M-4 -68 L-8 -32 Q-7 -12 -17 2 L-7 -2 L-1 4 L5 -2 L16 2 Q7 -12 6 -30 L6 -68 Z'
};

function paintTrunk(kind, bark) {
  return ctx => {
    part(ctx, shape(TRUNKS[kind]), bark, { depth: 4 });
    stroke(ctx, shape('M-2 -50 Q-4 -30 -5 -12 M3 -44 Q3 -26 5 -8'), INK, 1.1);
    flat(ctx, oval(0, -27, 2.4, 3.8), INK);
  };
}

// Folhagem: massas grandes, da mais escura atrás à mais clara na frente.
function foliage(ctx, blobs, colors) {
  for (const [x, y, r, tone] of blobs) {
    let d = '';
    const n = 11;
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2, k = i % 2 ? 0.93 : 1.05;
      const px = x + Math.cos(a) * r * 1.12 * k, py = y + Math.sin(a) * r * 0.86 * k;
      const q = a - Math.PI / n, bulge = r * 1.16;
      d += i ? ` Q${x + Math.cos(q) * bulge * 1.12} ${y + Math.sin(q) * bulge * 0.86} ${px} ${py}` : `M${px} ${py}`;
    }
    part(ctx, shape(`${d} Z`), colors[tone], { depth: r * 0.2, line: 1.4 });
  }
}

const CANOPIES = {
  oak(ctx, c) {
    foliage(ctx, [[-32, -72, 24, 0], [34, -70, 25, 0], [0, -62, 24, 0], [-22, -92, 27, 1], [25, -92, 26, 1], [2, -108, 26, 2]], c);
  },
  elm(ctx, c) {
    foliage(ctx, [[-24, -66, 22, 0], [28, -72, 24, 0], [-14, -88, 27, 1], [20, -98, 25, 1], [-2, -114, 22, 2]], c);
  },
  pine(ctx, c) {
    const layers = [['M0 -96 L44 -42 L30 -46 L20 -36 L8 -44 L-4 -35 L-16 -44 L-28 -37 L-44 -42 Z', 0], ['M0 -118 L35 -68 L22 -71 L12 -62 L1 -69 L-12 -61 L-22 -70 L-35 -67 Z', 1], ['M0 -138 L25 -92 L13 -95 L4 -87 L-8 -95 L-25 -91 Z', 2]];
    for (const [d, tone] of layers) part(ctx, shape(d), c[tone], { depth: 6, line: 1.4 });
  },
  swamp(ctx, c) {
    for (const [x, y, h] of [[-42, -62, 30], [-28, -56, 24], [-10, -54, 30], [14, -54, 22], [30, -58, 32], [44, -64, 22]]) part(ctx, shape(`M${x - 5} ${y - 10} h10 L${x + 2} ${y + h * 0.6} L${x} ${y + h} L${x - 3} ${y + h * 0.5} Z`), c[0], { depth: 2 });
    foliage(ctx, [[-32, -78, 23, 0], [34, -80, 23, 0], [-10, -90, 27, 1], [18, -98, 24, 2]], c);
  },
  dead(ctx, c, bark) {
    const limbs = ['M0 -60 Q-8 -84 -30 -92 Q-42 -98 -46 -114', 'M-20 -87 Q-38 -84 -54 -88', 'M2 -62 Q6 -92 -4 -112 Q-8 -124 -2 -136', 'M2 -66 Q16 -86 34 -88 Q46 -94 50 -112', 'M24 -86 Q40 -78 56 -82', 'M0 -98 Q14 -108 18 -124'];
    for (const d of limbs) stroke(ctx, shape(d), bark, 6);
    for (const d of limbs) stroke(ctx, shape(d), c[2], 1.6);
  }
};

function regionAt(world, tx, ty) { return world.regionGrid[ty * WORLD_W + tx]; }

function paintBush(ctx, v, pal) {
  const colors = [pal.leaf3, pal.leaf, pal.leaf2];
  if (v === 0) {
    foliage(ctx, [[-7, -8, 9, 0], [8, -8, 9, 0], [0, -14, 10, 1]], colors);
  } else if (v === 1) {
    part(ctx, shape('M-9 -13 L-9 -3 L-14 2 L-5 0 L0 4 L5 0 L13 2 L9 -4 L9 -13 Z'), pal.trunk, { depth: 3 });
    part(ctx, oval(0, -13, 9.4, 4.4), '#8a6a48', { depth: 1.4 });
    stroke(ctx, oval(0, -13, 4.6, 2), '#4e3824', 1);
  } else {
    for (const a of [-1.15, -0.6, 0, 0.6, 1.15]) {
      ctx.save();
      ctx.rotate(a);
      part(ctx, shape('M-3 0 Q-6 -14 0 -25 Q6 -14 3 0 Z'), a ? pal.leaf : pal.leaf2, { depth: 1.8 });
      ctx.restore();
    }
  }
}

// Parte da árvore que fica no chão: tronco da árvore alta, ou o mato baixo.
export function drawTreeBase(ctx, world, x, y, tx, ty, region) {
  const scale = ctx.getTransform().a, pal = treePalette(region);
  const px = x + TILE / 2, py = y + BASE_Y;
  if (isTallTree(world, tx, ty)) {
    const kind = species(region, tx, ty);
    drawSprite(ctx, bake(`tronco-${kind}-${pal.trunk}`, TRUNK_BOX, scale, paintTrunk(kind, pal.trunk)), px, py);
    return;
  }
  const v = region === 'cemiterio' ? 1 : (weight(tx, ty) >>> 4) % 5 % 3;
  drawSprite(ctx, bake(`mato-${v}-${pal.leaf}`, { left: 30, right: 30, top: 32, bottom: 8 }, scale, c => paintBush(c, v, pal), { outline: 1.4 }), px, py);
}

// Copas de um chunk. As sombras vão para a imagem do chão; a lista serve ao desenho de cada quadro.
export function collectCanopies(ctx, world, x0, y0, size) {
  const canopies = [];
  for (let ty = Math.max(0, y0 - 2); ty <= Math.min(world.rows - 1, y0 + size + 1); ty++) {
    for (let tx = Math.max(0, x0 - 2); tx <= Math.min(world.cols - 1, x0 + size + 1); tx++) {
      if (world.tileAt(tx, ty) !== 't' || !isTallTree(world, tx, ty)) continue;
      const x = (tx + 0.5) * TILE, y = ty * TILE + BASE_Y, region = regionAt(world, tx, ty);
      const kind = species(region, tx, ty);
      ctx.fillStyle = kind === 'dead' ? 'rgba(12,8,24,0.14)' : 'rgba(12,8,24,0.3)';
      ctx.beginPath();
      ctx.ellipse(x + 4, y + 2, 46, 19, 0, 0, 6.283);
      ctx.fill();
      if (tx >= x0 && tx < x0 + size && ty >= y0 && ty < y0 + size) canopies.push({ x, y, kind, pal: treePalette(region), phase: weight(tx, ty) % 628 / 100, flip: weight(tx, ty) & 64 ? -1 : 1 });
    }
  }
  return canopies;
}

// `focus` são os pontos que a copa não pode esconder: o jogador e os chefes.
export function drawCanopy(ctx, tree, t, scale, focus) {
  const { x, y, kind, pal, phase, flip } = tree;
  let near = Infinity;
  for (const f of focus) near = Math.min(near, Math.hypot(f.x - x, (f.y - (y - 66)) * 1.1));
  const k = Math.min(1, Math.max(0, (near - FADE_NEAR) / (FADE_FAR - FADE_NEAR)));
  const sprite = bake(`copa-${kind}-${pal.leaf}`, CANOPY_BOX, scale, c => CANOPIES[kind](c, [pal.leaf3, pal.leaf, pal.leaf2], pal.trunk));
  ctx.save();
  ctx.globalAlpha = FADED_ALPHA + (1 - FADED_ALPHA) * k;
  ctx.translate(x, y);
  ctx.transform(flip, 0, Math.sin(t * 1.1 + phase) * 0.018, 1, 0, 0);
  drawSprite(ctx, sprite);
  ctx.restore();
}
