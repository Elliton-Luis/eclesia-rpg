import { TILE, CHUNK } from '../../data/constants.js';
import { drawTile } from './tile.js';
import { drawGroundField } from './field.js';
import { drawCanopy } from './trees.js';
import { CHUNK_PX, PAD, PAD_TOP } from './chunk.js';
import { requestDrawing } from '../engine/pool.js';

// Pede ao Worker a imagem do chunk. Se o tile mudar no meio do caminho, a versão muda e o resultado é descartado.
function requestChunk(world, ch, scale, priority) {
  const version = ch.version || 0;
  if (ch.image && ch.imageScale === scale && ch.imageVersion === version) return;
  const job = { type: 'chunk', cx: ch.cx, cy: ch.cy, scale, destroyedKeys: [...world.destroyedKeys] };
  requestDrawing(`chunk-${ch.cx}-${ch.cy}-${scale}-${version}`, job, priority, result => {
    const current = world.chunks.get(world.chunkKey(ch.cx, ch.cy)) === ch && (ch.version || 0) === version;
    if (!current) return;
    if (ch.image && ch.image.close) ch.image.close();
    Object.assign(ch, result, { imageVersion: version });
  }, true);
}

function visibleChunks(world, cam) {
  const x0 = Math.max(0, Math.floor((cam.x - TILE) / CHUNK_PX));
  const y0 = Math.max(0, Math.floor((cam.y - TILE) / CHUNK_PX));
  const x1 = Math.min(Math.ceil(world.cols / CHUNK) - 1, Math.floor((cam.x + cam.w + TILE) / CHUNK_PX));
  const y1 = Math.min(Math.ceil(world.rows / CHUNK) - 1, Math.floor((cam.y + cam.h + TILE) / CHUNK_PX));
  const chunks = [];
  for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) chunks.push(world.getChunk(cx, cy));
  return { chunks, midX: (x0 + x1) / 2, midY: (y0 + y1) / 2 };
}

// Diz se tudo o que a câmera mostra já tem imagem.
export const terrainReady = (world, cam) => visibleChunks(world, cam).chunks.every(ch => ch.image);

export function drawTerrain(ctx, world, cam, t, scale) {
  const { chunks: visible, midX, midY } = visibleChunks(world, cam);
  // enquanto a imagem não chega, aparece só a cor do chão
  for (const ch of visible) if (!ch.image) drawGroundField(ctx, world, ch.cx * CHUNK, ch.cy * CHUNK, (ch.cx + 1) * CHUNK, (ch.cy + 1) * CHUNK);
  for (const ch of visible) {
    if (ch.image) ctx.drawImage(ch.image, ch.cx * CHUNK_PX - PAD, ch.cy * CHUNK_PX - PAD_TOP, ch.image.width / ch.imageScale, ch.image.height / ch.imageScale);
  }
  for (const ch of visible) {
    for (const [tx, ty, c] of ch.animated || []) {
      const x = tx * TILE, y = ty * TILE;
      if (x > cam.x + cam.w + TILE || x < cam.x - TILE * 2 || y > cam.y + cam.h + TILE || y < cam.y - TILE * 2) continue;
      drawTile(ctx, world, tx, ty, c, t);
    }
  }
  for (const ch of world.chunks.values()) requestChunk(world, ch, scale, Math.hypot(ch.cx - midX, ch.cy - midY));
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
