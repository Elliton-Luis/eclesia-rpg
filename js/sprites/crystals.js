import { bake, drawSprite } from './engine/bake.js';
import { INK, part, stroke, shape, oval, glow } from './engine/ink.js';
import { hash2 } from '../world/noise.js';
import { TILE } from '../data/constants.js';

const STONE = '#241d33';

export function spike(ctx, x, y, w, h, angle, vein) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  part(ctx, shape(`M${-w * 0.5} 4 L${-w * 0.62} ${-h * 0.55} L${-w * 0.1} ${-h} L${w * 0.52} ${-h * 0.62} L${w * 0.5} 4 Z`), STONE, { depth: w * 0.24, line: 1.4 });
  stroke(ctx, shape(`M${-w * 0.1} ${-h + 3} L${-w * 0.04} ${-h * 0.5} L${w * 0.08} 0`), INK, 1.2);
  stroke(ctx, shape(`M${w * 0.18} ${-h * 0.12} L${w * 0.04} ${-h * 0.34} L${w * 0.2} ${-h * 0.52}`), vein, Math.max(1.2, w * 0.1));
  ctx.restore();
}

/* ---------- Pedra negra pequena: a fonte dos monstros fracos ---------- */
const CLUSTERS = [
  [[-7, 2, 8, 20, -0.4], [7, 3, 8, 17, 0.45], [0, 4, 11, 31, 0.05]],
  [[8, 2, 9, 25, 0.3], [-3, 4, 10, 21, -0.22], [3, 6, 7, 11, 0.1]],
  [[-9, 3, 7, 13, -0.6], [0, 3, 12, 24, -0.12], [9, 4, 8, 19, 0.35]]
];

export function drawBlackStone(ctx, x, y, tx, ty) {
  const v = (hash2(tx * 19, ty * 7) >>> 0) % CLUSTERS.length, scale = ctx.getTransform().a;
  const sprite = bake(`pedra-negra-${v}`, { left: 30, right: 30, top: 44, bottom: 12 }, scale, c => {
    glow(c, 0, -8, 27, 'rgba(130,50,255,0.5)');
    for (const s of CLUSTERS[v]) spike(c, ...s, '#a55cf0');
  }, { outline: 1.5 });
  ctx.fillStyle = 'rgba(12,6,24,0.4)';
  ctx.beginPath();
  ctx.ellipse(x + TILE / 2, y + 28, 19, 6, 0, 0, 6.283);
  ctx.fill();
  drawSprite(ctx, sprite, x + TILE / 2, y + 26);
}

/* ---------- Cristal maligno: dele nasceu um chefe ---------- */
const HUGE = [[-34, 2, 20, 62, -0.42], [35, 2, 20, 56, 0.45], [-19, 4, 25, 98, -0.17], [20, 5, 25, 86, 0.2], [0, 7, 36, 138, 0.02], [-28, 9, 14, 32, -0.5], [27, 10, 15, 34, 0.42]];
const STUMPS = [[-32, 4, 19, 20, -0.4], [33, 4, 18, 17, 0.45], [-14, 7, 24, 31, -0.15], [14, 8, 26, 24, 0.16], [0, 11, 18, 14, 0]];
const HUGE_BOX = { left: 84, right: 84, top: 160, bottom: 26 };

function paintHuge(ctx, color, broken) {
  part(ctx, oval(0, 8, 56, 13), '#1b1626', { depth: 4 });
  if (!broken) glow(ctx, 0, -50, 82, `${color}66`);
  for (const s of broken ? STUMPS : HUGE) spike(ctx, ...s, broken ? '#4a4458' : color);
  if (broken) for (const [x, y] of [[-46, 12], [-22, 17], [24, 18], [47, 11]]) part(ctx, shape(`M${x - 6} ${y} l4 -7 l7 3 l1 5 z`), STONE, { depth: 1.6 });
}

export function drawEvilCrystal(ctx, site, broken, t, scale) {
  const x = (site.x + 0.5) * TILE, y = (site.y + 0.8) * TILE;
  if (!broken) {
    const pulse = 0.5 + Math.sin(t * 1.8) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.25 + pulse * 0.3;
    glow(ctx, x, y - 40, 120 + pulse * 16, `${site.color}88`);
    ctx.restore();
  }
  drawSprite(ctx, bake(`cristal-${site.boss}-${broken}`, HUGE_BOX, scale, c => paintHuge(c, site.color, broken), { outline: 2.2 }), x, y);
}
