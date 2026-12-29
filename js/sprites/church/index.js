import { TILE } from '../../data/constants.js';
import { PEW_WIDTH, pewRows, pewColumns } from '../../world/church-plan.js';
import { bake, drawSprite } from '../engine/bake.js';
import { paintInterior, paintFrontWall, WALL_HEIGHT } from './interior.js';
import { paintAltar, paintPew, paintCandelabrum } from './furniture.js';

const PEW_STYLES = 9;
const ALTAR_BOX = { left: 66, right: 66, top: 86, bottom: 10 };
const PEW_BOX = { left: 56, right: 56, top: 64, bottom: 8 };
const LIGHT_BOX = { left: 90, right: 90, top: 90, bottom: 90 };

function candleLight(ctx) {
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 90);
  g.addColorStop(0, 'rgba(255,190,100,0.34)');
  g.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-90, -90, 180, 180);
}

// Peças do interior, cada uma com a linha do chão para a ordem de desenho.
export function churchItems(ctx, b, t, scale) {
  const w = b.w * TILE, h = b.h * TILE, cx = (b.x + b.w / 2) * TILE, foot = (b.y + b.h) * TILE;
  const put = (key, box, paint, x, y, options) => drawSprite(ctx, bake(key, box, scale, paint, options), x, y);
  const box = { left: w / 2 + 6, right: w / 2 + 6, top: h + WALL_HEIGHT, bottom: 10 };
  const altarY = (b.y + 2) * TILE;
  const items = [
    { foot: b.y * TILE, draw: () => put(`nave-${b.w}-${b.h}`, box, c => paintInterior(c, w, h), cx, foot, { outline: 1.8 }) },
    { foot: altarY, draw() {
      put('altar', ALTAR_BOX, paintAltar, cx, altarY);
      ctx.save();
      ctx.globalAlpha = 0.8 + Math.sin(t * 7) * 0.08 + Math.sin(t * 11.3) * 0.08; // chama viva
      put('luz-altar', LIGHT_BOX, candleLight, cx, altarY - 40, { outline: 0 });
      ctx.restore();
    } },
    { foot, draw: () => put(`mureta-${b.w}`, { ...box, top: 40 }, c => paintFrontWall(c, w), cx, foot) }
  ];
  for (const s of [-1, 1]) items.push({ foot: altarY + 14, draw: () => put('tocheiro', { left: 40, right: 40, top: 90, bottom: 8 }, paintCandelabrum, cx + s * 82, altarY + 14) });
  for (const row of pewRows(b)) {
    for (const col of pewColumns(b)) {
      const style = (row * 2 + col) % PEW_STYLES, y = (b.y + row + 1) * TILE - 3;
      items.push({ foot: y, draw: () => put(`banco-${style}`, PEW_BOX, c => paintPew(c, 100 + style * 37), (b.x + col + PEW_WIDTH / 2) * TILE, y) });
    }
  }
  return items;
}
