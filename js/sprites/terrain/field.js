import { WORLD_W, WORLD_H, TILE } from '../../data/constants.js';
import { REGIONS } from '../../data/regions.js';
import { hash2 } from '../../world/noise.js';
import { groundColor, hexToRgb } from './colors.js';

const BLUR = 3, PASSES = 3;  // três médias seguidas: transição macia de ~9 tiles
const PATCH = 7;             // tamanho, em tiles, das manchas claras e escuras do chão
const PATCH_AMOUNT = 0.14;
const MARGIN = 3;
const INDOOR = new Set(REGIONS.filter(r => r.indoor).map(r => r.id));
const fields = new WeakMap();

const smooth = v => v * v * (3 - 2 * v);

const COLS = Math.ceil(WORLD_W / PATCH) + 2;
const LATTICE = Float32Array.from({ length: COLS * (Math.ceil(WORLD_H / PATCH) + 2) }, (_, i) => ((hash2((i % COLS) * 17 + 3, Math.floor(i / COLS) * 23 + 11) >>> 0) % 1000) / 1000);
const lattice = (x, y) => LATTICE[y * COLS + x];

function patchNoise(tx, ty) {
  const x = Math.floor(tx / PATCH), y = Math.floor(ty / PATCH);
  const fx = smooth(tx / PATCH - x), fy = smooth(ty / PATCH - y);
  const top = lattice(x, y) * (1 - fx) + lattice(x + 1, y) * fx;
  const bottom = lattice(x, y + 1) * (1 - fx) + lattice(x + 1, y + 1) * fx;
  return top * (1 - fy) + bottom * fy;
}

// Média móvel numa direção. `step` anda 1 na linha ou WORLD_W na coluna.
function blurLine(src, dst, start, step, count) {
  const last = count - 1;
  let sum = src[start] * (BLUR + 1);
  for (let i = 1; i <= BLUR; i++) sum += src[start + i * step];
  for (let i = 0; i < count; i++) {
    dst[start + i * step] = sum / (BLUR * 2 + 1);
    sum += src[start + Math.min(last, i + BLUR + 1) * step] - src[start + Math.max(0, i - BLUR) * step];
  }
}

function blur(channel) {
  let a = channel, b = new Float32Array(channel.length);
  for (let p = 0; p < PASSES; p++) {
    for (let y = 0; y < WORLD_H; y++) blurLine(a, b, y * WORLD_W, 1, WORLD_W);
    for (let x = 0; x < WORLD_W; x++) blurLine(b, a, x, WORLD_W, WORLD_H);
  }
  return a;
}

// Um pixel por tile. O navegador interpola ao ampliar, e a grade some.
function buildField(world) {
  const size = WORLD_W * WORLD_H, rgb = [0, 1, 2].map(() => new Float32Array(size)), weight = new Float32Array(size);
  const colors = new Map([...new Set(world.regionGrid)].map(id => [id, hexToRgb(groundColor(id))]));
  for (let i = 0; i < size; i++) {
    const region = world.regionGrid[i];
    if (INDOOR.has(region)) continue; // a cor das masmorras não vaza para fora
    const color = colors.get(region);
    for (let k = 0; k < 3; k++) rgb[k][i] = color[k];
    weight[i] = 1;
  }
  const soft = rgb.map(blur), total = blur(weight);
  const canvas = document.createElement('canvas');
  canvas.width = WORLD_W;
  canvas.height = WORLD_H;
  const ctx = canvas.getContext('2d'), image = ctx.createImageData(WORLD_W, WORLD_H);
  for (let i = 0; i < size; i++) {
    const light = 1 + (patchNoise(i % WORLD_W, Math.floor(i / WORLD_W)) - 0.5) * PATCH_AMOUNT;
    for (let k = 0; k < 3; k++) image.data[i * 4 + k] = total[i] > 0.01 ? soft[k][i] / total[i] * light : 48;
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

export function drawGroundField(ctx, world, tx0, ty0, tx1, ty1) {
  if (!fields.has(world)) fields.set(world, buildField(world));
  const x0 = Math.max(0, tx0 - MARGIN), y0 = Math.max(0, ty0 - MARGIN);
  const w = Math.min(WORLD_W, tx1 + MARGIN) - x0, h = Math.min(WORLD_H, ty1 + MARGIN) - y0;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(fields.get(world), x0, y0, w, h, x0 * TILE, y0 * TILE, w * TILE, h * TILE);
}
