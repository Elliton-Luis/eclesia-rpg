import { INK, paintSolid } from './ink.js';

const OUTLINE = 1.7;
const cache = new Map();

function newCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w);
  canvas.height = Math.ceil(h);
  return canvas;
}

function tint(canvas, color) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Desenha uma figura uma vez e devolve a imagem pronta, com contorno externo.
// `box` = { left, right, top, bottom } em unidades do mundo, com os pés em (0, 0).
export function bake(key, box, scale, paint, { flash = false, outline = OUTLINE } = {}) {
  const id = `${key}|${scale}|${flash}`;
  let sprite = cache.get(id);
  if (sprite) return sprite;

  const w = (box.left + box.right) * scale, h = (box.top + box.bottom) * scale;
  const layer = paintLayer => {
    const canvas = newCanvas(w, h), ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, box.left * scale, box.top * scale);
    paintLayer(ctx);
    return canvas;
  };
  const silhouette = layer(ctx => paintSolid(ctx, paint));
  let figure = silhouette;
  if (flash) tint(silhouette, '#fff');
  else figure = layer(paint);

  const border = newCanvas(w, h);
  const bctx = border.getContext('2d');
  const r = outline * scale;
  for (let i = 0; i < 16 && outline; i++) {
    const a = i / 16 * Math.PI * 2;
    bctx.drawImage(silhouette, Math.cos(a) * r, Math.sin(a) * r);
  }
  tint(border, INK);
  bctx.globalCompositeOperation = 'source-over';
  bctx.drawImage(figure, 0, 0);

  sprite = { image: border, box, scale };
  cache.set(id, sprite);
  return sprite;
}

export function drawSprite(ctx, sprite, x = 0, y = 0) {
  const { image, box, scale } = sprite;
  ctx.drawImage(image, x - box.left, y - box.top, image.width / scale, image.height / scale);
}
