import { RARITIES, TREASURES } from '../data/treasures.js';
import { iconFile } from '../ui/icons/index.js';
import { bake, drawSprite } from './engine/bake.js';
import { part, flat, stroke, shape, oval, glow } from './engine/ink.js';

const COIN_BOX = { left: 14, right: 14, top: 14, bottom: 14 };

function paintCoin(ctx) {
  part(ctx, oval(0, 0, 10.5), '#f5b921', { depth: 3 });
  stroke(ctx, oval(0, 0, 7.4), '#a8690a', 1.3);
  flat(ctx, shape('M-1.6 -5 H1.6 V-2.4 H4.4 V0.6 H1.6 V5.2 H-1.6 V0.6 H-4.4 V-2.4 H-1.6 Z'), '#8a5206');
  flat(ctx, shape('M-7.6 -3.4 Q-5.6 -8 -1 -8.6 Q-5 -6.4 -6.2 -2.6 Z'), '#fff6cf');
}

// A moeda gira no lugar e solta um brilho a cada volta.
function drawCoin(ctx, t) {
  const turn = Math.cos(t * 2.6), scale = ctx.getTransform().a;
  glow(ctx, 0, 0, 20, 'rgba(255,205,70,0.5)');
  ctx.save();
  ctx.scale(Math.max(0.16, Math.abs(turn)), 1);
  drawSprite(ctx, bake('moeda', COIN_BOX, scale, paintCoin, { outline: 1.6 }), 0, 0);
  ctx.restore();
  const shine = Math.max(0, turn) ** 12;
  if (shine < 0.05) return;
  ctx.fillStyle = `rgba(255,255,240,${shine.toFixed(2)})`;
  ctx.fill(shape('M5 -13 L6.4 -7.4 L12 -6 L6.4 -4.6 L5 1 L3.6 -4.6 L-2 -6 L3.6 -7.4 Z'));
}

// O tesouro usa o mesmo desenho do inventário, sobre a luz da raridade dele.
const TREASURE_SIZE = 34, pictures = new Map();
function drawTreasure(ctx, id, t) {
  if (!pictures.has(id)) {
    const image = new Image();
    image.src = `data:image/svg+xml,${encodeURIComponent(iconFile(id, TREASURE_SIZE * 3))}`;
    pictures.set(id, image);
  }
  glow(ctx, 0, 0, 30 + Math.sin(t * 4) * 3, `${RARITIES[TREASURES[id].rarity].color}99`);
  const image = pictures.get(id);
  if (image.complete && image.naturalWidth) ctx.drawImage(image, -TREASURE_SIZE / 2, -TREASURE_SIZE / 2, TREASURE_SIZE, TREASURE_SIZE);
}

export function drawPickup(ctx, item) {
  const bob = Math.sin(item.t * 3) * 3;
  ctx.save();
  ctx.translate(item.x, item.y + bob);
  if (item.kind === 'coin') {
    drawCoin(ctx, item.t);
  } else if (item.kind === 'treasure') {
    drawTreasure(ctx, item.value, item.t);
  } else if (item.kind === 'heart') {
    ctx.fillStyle = '#ff5c7a';
    ctx.beginPath();
    ctx.moveTo(0, 7);
    ctx.bezierCurveTo(-12, -4, -6, -12, 0, -5);
    ctx.bezierCurveTo(6, -12, 12, -4, 0, 7);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.arc(-3, -4, 2, 0, 6.283);
    ctx.fill();
  } else {
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#ffe66d';
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffe66d';
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * 2 * Math.PI / 5;
      const a2 = a + Math.PI / 5;
      ctx.lineTo(Math.cos(a) * 9, Math.sin(a) * 9);
      ctx.lineTo(Math.cos(a2) * 4, Math.sin(a2) * 4);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
