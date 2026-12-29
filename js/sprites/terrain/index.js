import { TILE, CHUNK } from '../../data/constants.js';
import { drawTile, drawTileObject, isUnderPaths, isAnimated, isBakedTile } from './tile.js';
import { drawPaths, drawWetGround } from './paths.js';
import { drawGroundField } from './field.js';
import { collectCanopies, drawCanopy } from './trees.js';

const CHUNK_PX = CHUNK * TILE;
const PAD = 8;       // sobra lateral e inferior: copas e bandeiras que passam do tile
const PAD_TOP = TILE; // sobra superior: chaminés, cruzes e copas da primeira linha

// Desenha o chunk uma única vez numa imagem. Inclui um anel de 1 tile dos vizinhos
// para as emendas ficarem invisíveis.
function bakeChunk(world, ch, scale) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil((CHUNK_PX + PAD * 2) * scale);
  canvas.height = Math.ceil((CHUNK_PX + PAD_TOP + PAD) * scale);
  const ctx = canvas.getContext('2d');
  const tx0 = ch.cx * CHUNK, ty0 = ch.cy * CHUNK;
  ctx.scale(scale, scale);
  ctx.translate(PAD - tx0 * TILE, PAD_TOP - ty0 * TILE);
  ch.animated = [];
  const eachTile = visit => {
    for (let ty = Math.max(0, ty0 - 1); ty <= Math.min(world.rows - 1, ty0 + CHUNK); ty++) {
      for (let tx = Math.max(0, tx0 - 1); tx <= Math.min(world.cols - 1, tx0 + CHUNK); tx++) visit(tx, ty, world.tileAt(tx, ty));
    }
  };
  drawGroundField(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK + 1, ty0 + CHUNK + 1);
  drawWetGround(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK, ty0 + CHUNK);
  eachTile((tx, ty, c) => { if (isUnderPaths(c)) drawTile(ctx, world, tx, ty, c, 0); });
  drawPaths(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK, ty0 + CHUNK);
  eachTile((tx, ty, c) => {
    if (!isUnderPaths(c) && isBakedTile(c)) drawTile(ctx, world, tx, ty, c, 0);
    const inside = tx >= tx0 && tx < tx0 + CHUNK && ty >= ty0 && ty < ty0 + CHUNK;
    if (inside && isAnimated(c, tx, ty)) ch.animated.push([tx, ty, c]);
  });
  for (let ty = Math.max(0, ty0 - 1); ty <= Math.min(world.rows - 1, ty0 + CHUNK + 1); ty++) {
    for (let tx = Math.max(0, tx0 - 1); tx <= Math.min(world.cols - 1, tx0 + CHUNK); tx++) drawTileObject(ctx, world, tx, ty, world.tileAt(tx, ty));
  }
  ch.canopies = collectCanopies(ctx, world, tx0, ty0, CHUNK);
  ch.image = canvas;
  ch.imageScale = scale;
}

function isBaked(ch, scale) { return ch.image && ch.imageScale === scale; }

// Prepara no máximo um chunk vizinho por quadro, antes de ele entrar na tela.
function bakeNextNeighbor(world, x0, y0, x1, y1, scale) {
  for (const ch of world.chunks.values()) {
    if (ch.cx < x0 - 1 || ch.cx > x1 + 1 || ch.cy < y0 - 1 || ch.cy > y1 + 1) continue;
    if (!isBaked(ch, scale)) { bakeChunk(world, ch, scale); return; }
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
      if (!isBaked(ch, scale)) bakeChunk(world, ch, scale);
      ctx.drawImage(ch.image, cx * CHUNK_PX - PAD, cy * CHUNK_PX - PAD_TOP, ch.image.width / scale, ch.image.height / scale);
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
  bakeNextNeighbor(world, x0, y0, x1, y1, scale);
}

const CANOPY_REACH = 150; // a copa passa bastante do tile do tronco

// Desenha as copas por cima dos personagens. Use depois das entidades.
export function drawCanopies(ctx, world, cam, t, scale, focus) {
  for (const ch of world.chunks.values()) {
    if (!isBaked(ch, scale)) continue;
    const left = ch.cx * CHUNK_PX, top = ch.cy * CHUNK_PX;
    if (left > cam.x + cam.w + CANOPY_REACH || left + CHUNK_PX < cam.x - CANOPY_REACH
      || top > cam.y + cam.h + CANOPY_REACH || top + CHUNK_PX < cam.y - CANOPY_REACH) continue;
    for (const tree of ch.canopies) {
      if (tree.x < cam.x - 75 || tree.x > cam.x + cam.w + 75 || tree.y < cam.y || tree.y > cam.y + cam.h + CANOPY_REACH) continue;
      drawCanopy(ctx, tree, t, scale, focus);
    }
  }
}
