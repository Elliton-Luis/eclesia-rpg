import { TILE, CHUNK } from '../../data/constants.js';
import { drawTile, drawTileObject, isUnderPaths, isAnimated, isBakedTile } from './tile.js';
import { drawPaths, drawWetGround } from './paths.js';
import { drawGroundField } from './field.js';
import { collectCanopies } from './trees.js';
import { newCanvas, softContext } from '../engine/bake.js';

export const CHUNK_PX = CHUNK * TILE;
export const PAD = 8;       // sobra lateral e inferior: copas e bandeiras que passam do tile
const LIGHT_REACH = 3;      // tiles que a luz de uma tocha alcança
export const PAD_TOP = TILE; // sobra superior: chaminés, cruzes e copas da primeira linha

// Desenha o chunk numa imagem. Inclui um anel de tiles dos vizinhos para as emendas ficarem invisíveis.
export function paintChunk(world, cx, cy, scale) {
  const image = newCanvas((CHUNK_PX + PAD * 2) * scale, (CHUNK_PX + PAD_TOP + PAD) * scale);
  const ctx = softContext(image), animated = [];
  const tx0 = cx * CHUNK, ty0 = cy * CHUNK;
  const eachTile = (ring, visit) => {
    const right = Math.min(world.cols, tx0 + CHUNK + ring), bottom = Math.min(world.rows, ty0 + CHUNK + ring);
    for (let ty = Math.max(0, ty0 - ring); ty < bottom; ty++) for (let tx = Math.max(0, tx0 - ring); tx < right; tx++) visit(tx, ty, world.tileAt(tx, ty));
  };
  ctx.scale(scale, scale);
  ctx.translate(PAD - tx0 * TILE, PAD_TOP - ty0 * TILE);
  drawGroundField(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK + 1, ty0 + CHUNK + 1);
  drawWetGround(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK, ty0 + CHUNK);
  eachTile(1, (tx, ty, c) => { if (isUnderPaths(c)) drawTile(ctx, world, tx, ty, c, 0); });
  drawPaths(ctx, world, tx0 - 1, ty0 - 1, tx0 + CHUNK, ty0 + CHUNK);
  eachTile(1, (tx, ty, c) => {
    if (!isUnderPaths(c) && isBakedTile(c)) drawTile(ctx, world, tx, ty, c, 0);
    const inside = tx >= tx0 && tx < tx0 + CHUNK && ty >= ty0 && ty < ty0 + CHUNK;
    if (inside && isAnimated(c, tx, ty)) animated.push([tx, ty, c]);
  });
  eachTile(LIGHT_REACH, (tx, ty, c) => drawTileObject(ctx, world, tx, ty, c));
  return { image, imageScale: scale, animated, canopies: collectCanopies(ctx, world, tx0, ty0, CHUNK) };
}
