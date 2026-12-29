import { TILE, CHUNK } from '../../data/constants.js';
import { drawTile, drawTileObject, isUnderPaths, isAnimated, isBakedTile } from './tile.js';
import { drawPaths, drawWetGround } from './paths.js';
import { drawGroundField } from './field.js';
import { collectCanopies, drawCanopy } from './trees.js';

const CHUNK_PX = CHUNK * TILE;
const PAD = 8;       // sobra lateral e inferior: copas e bandeiras que passam do tile
const BAKE_BUDGET = 3; // milissegundos por quadro
const PAD_TOP = TILE; // sobra superior: chaminés, cruzes e copas da primeira linha

// Desenha o chunk numa imagem, em etapas: cada `yield` permite continuar no quadro seguinte.
// Inclui um anel de 1 tile dos vizinhos para as emendas ficarem invisíveis.
function* bakeSteps(world, ch, scale) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil((CHUNK_PX + PAD * 2) * scale);
  canvas.height = Math.ceil((CHUNK_PX + PAD_TOP + PAD) * scale);
  const ctx = canvas.getContext('2d');
  const tx0 = ch.cx * CHUNK, ty0 = ch.cy * CHUNK;
  const left = Math.max(0, tx0 - 1), right = Math.min(world.cols - 1, tx0 + CHUNK);
  const top = Math.max(0, ty0 - 1), bottom = Math.min(world.rows - 1, ty0 + CHUNK);
  const animated = [];
  ctx.scale(scale, scale);
  ctx.translate(PAD - tx0 * TILE, PAD_TOP - ty0 * TILE);
  drawGroundField(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK + 1, ty0 + CHUNK + 1);
  yield;
  drawWetGround(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK, ty0 + CHUNK);
  yield;
  for (let ty = top; ty <= bottom; ty++) {
    for (let tx = left; tx <= right; tx++) { const c = world.tileAt(tx, ty); if (isUnderPaths(c)) drawTile(ctx, world, tx, ty, c, 0); }
    if (ty % 3 === 0) yield;
  }
  drawPaths(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK, ty0 + CHUNK);
  yield;
  for (let ty = top; ty <= bottom; ty++) {
    for (let tx = left; tx <= right; tx++) {
      const c = world.tileAt(tx, ty);
      if (!isUnderPaths(c) && isBakedTile(c)) drawTile(ctx, world, tx, ty, c, 0);
      const inside = tx >= tx0 && tx < tx0 + CHUNK && ty >= ty0 && ty < ty0 + CHUNK;
      if (inside && isAnimated(c, tx, ty)) animated.push([tx, ty, c]);
    }
    if (ty % 3 === 0) yield;
  }
  for (let ty = top; ty <= Math.min(world.rows - 1, ty0 + CHUNK + 1); ty++) {
    for (let tx = left; tx <= right; tx++) drawTileObject(ctx, world, tx, ty, world.tileAt(tx, ty));
    yield;
  }
  const canopies = collectCanopies(ctx, world, tx0, ty0, CHUNK);
  Object.assign(ch, { animated, canopies, image: canvas, imageScale: scale, stale: false });
}

const needsBake = (ch, scale) => !ch.image || ch.imageScale !== scale || ch.stale;

// Avança o desenho do chunk até o fim ou até `deadline`.
function advanceBake(world, ch, scale, deadline) {
  if (!ch.baking || ch.bakingScale !== scale) { ch.baking = bakeSteps(world, ch, scale); ch.bakingScale = scale; }
  do {
    if (ch.baking.next().done) { ch.baking = null; return; }
  } while (performance.now() < deadline);
}

// Gasta poucos milissegundos por quadro com as imagens velhas da tela e com os vizinhos que ainda vão entrar nela.
function bakeInBackground(world, x0, y0, x1, y1, scale) {
  const deadline = performance.now() + BAKE_BUDGET;
  const waiting = [];
  for (const ch of world.chunks.values()) {
    if (ch.cx < x0 - 1 || ch.cx > x1 + 1 || ch.cy < y0 - 1 || ch.cy > y1 + 1 || !needsBake(ch, scale)) continue;
    const visible = ch.cx >= x0 && ch.cx <= x1 && ch.cy >= y0 && ch.cy <= y1;
    waiting.push([visible ? 0 : ch.baking ? 1 : 2, ch]);
  }
  waiting.sort((a, b) => a[0] - b[0]);
  for (const [, ch] of waiting) {
    if (performance.now() >= deadline) return;
    advanceBake(world, ch, scale, deadline);
  }
}

export function drawTerrain(ctx, world, cam, t, scale) {
  const x0 = Math.max(0, Math.floor((cam.x - TILE) / CHUNK_PX));
  const y0 = Math.max(0, Math.floor((cam.y - TILE) / CHUNK_PX));
  const x1 = Math.min(Math.ceil(world.cols / CHUNK) - 1, Math.floor((cam.x + cam.w + TILE) / CHUNK_PX));
  const y1 = Math.min(Math.ceil(world.rows / CHUNK) - 1, Math.floor((cam.y + cam.h + TILE) / CHUNK_PX));
  const visible = [];
  for (let cy = y0; cy <= y1; cy++) {
    for (let cx = x0; cx <= x1; cx++) {
      const ch = world.getChunk(cx, cy);
      if (!ch.image) advanceBake(world, ch, scale, Infinity);
      ctx.drawImage(ch.image, cx * CHUNK_PX - PAD, cy * CHUNK_PX - PAD_TOP, ch.image.width / ch.imageScale, ch.image.height / ch.imageScale);
      visible.push(ch);
    }
  }
  for (const ch of visible) {
    for (const [tx, ty, c] of ch.animated) {
      const x = tx * TILE, y = ty * TILE;
      if (x > cam.x + cam.w + TILE || x < cam.x - TILE * 2 || y > cam.y + cam.h + TILE || y < cam.y - TILE * 2) continue;
      drawTile(ctx, world, tx, ty, c, t);
    }
  }
  bakeInBackground(world, x0, y0, x1, y1, scale);
}

const CANOPY_REACH = 150; // a copa passa bastante do tile do tronco

// Desenha as copas por cima dos personagens. Use depois das entidades.
export function drawCanopies(ctx, world, cam, t, scale, focus) {
  for (const ch of world.chunks.values()) {
    if (!ch.image) continue;
    const left = ch.cx * CHUNK_PX, top = ch.cy * CHUNK_PX;
    if (left > cam.x + cam.w + CANOPY_REACH || left + CHUNK_PX < cam.x - CANOPY_REACH
      || top > cam.y + cam.h + CANOPY_REACH || top + CHUNK_PX < cam.y - CANOPY_REACH) continue;
    for (const tree of ch.canopies) {
      if (tree.x < cam.x - 75 || tree.x > cam.x + cam.w + 75 || tree.y < cam.y || tree.y > cam.y + cam.h + CANOPY_REACH) continue;
      drawCanopy(ctx, tree, t, scale, focus);
    }
  }
}
