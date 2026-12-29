import { INK, paintSolid } from './ink.js';
import { requestDrawing } from './pool.js';

const OUTLINE = 1.7;
const cache = new Map();

export function newCanvas(w, h) {
  if (typeof document === 'undefined') return new OffscreenCanvas(Math.ceil(w), Math.ceil(h));
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w);
  canvas.height = Math.ceil(h);
  return canvas;
}

// Desenha no processador. Na placa de vídeo, cada imagem nova parava o jogo por dezenas de ms.
export const softContext = canvas => canvas.getContext('2d', { willReadFrequently: true });

function tint(canvas, color) {
  const ctx = softContext(canvas);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Desenha uma figura e devolve a imagem pronta, com contorno externo.
// `box` = { left, right, top, bottom } em unidades do mundo, com os pés em (0, 0).
export function render(box, scale, paint, { flash = false, outline = OUTLINE } = {}) {
  const w = (box.left + box.right) * scale, h = (box.top + box.bottom) * scale;
  const layer = paintLayer => {
    const canvas = newCanvas(w, h), ctx = softContext(canvas);
    ctx.setTransform(scale, 0, 0, scale, box.left * scale, box.top * scale);
    paintLayer(ctx);
    return canvas;
  };
  const silhouette = layer(ctx => paintSolid(ctx, paint));
  let figure = silhouette;
  if (flash) tint(silhouette, '#fff');
  else figure = layer(paint);

  const border = newCanvas(w, h);
  const bctx = softContext(border);
  const r = outline * scale;
  for (let i = 0; i < 16 && outline; i++) {
    const a = i / 16 * Math.PI * 2;
    bctx.drawImage(silhouette, Math.cos(a) * r, Math.sin(a) * r);
  }
  tint(border, INK);
  bctx.globalCompositeOperation = 'source-over';
  bctx.drawImage(figure, 0, 0);

  return { image: border, box, scale };
}

// Igual a `render`, mas guarda a imagem para os próximos quadros.
export function bake(key, box, scale, paint, options = {}) {
  const id = `${key}|${scale}|${!!options.flash}`;
  if (!cache.has(id)) cache.set(id, render(box, scale, paint, options));
  return cache.get(id);
}

// Devolve a imagem pronta, ou `undefined` enquanto o Worker desenha.
export function bakeAway(key, job, priority = 1) {
  const id = `${key}|${job.scale}|${!!job.flash}`;
  const sprite = cache.get(id);
  if (!sprite) requestDrawing(id, job, priority, result => cache.set(id, result));
  return sprite;
}

export function drawSprite(ctx, sprite, x = 0, y = 0) {
  const { image, box, scale } = sprite;
  ctx.drawImage(image, x - box.left, y - box.top, image.width / scale, image.height / scale);
}
