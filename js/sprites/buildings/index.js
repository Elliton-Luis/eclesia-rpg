import { TILE } from '../../data/constants.js';
import { BUILDINGS } from '../../world/buildings.js';
import { render, bakeAway, drawSprite } from '../engine/bake.js';
import { paintHouse } from './house.js';
import { paintChurch, paintChapel } from './church.js';

const TALL = { tower: 170, cathedral: 130, chapel: 80 }; // quanto o desenho sobe além da planta
const PAD = 26;
const FADED_ALPHA = 0.16;
const CHURCH_ALPHA = 0.04; // o interior da igreja merece ser visto por inteiro

const PAINTERS = { cathedral: paintChurch, chapel: paintChapel };

const extraTop = b => TALL[b.style] || 60;

export function visibleBuildings(cam) {
  return BUILDINGS.filter(b => {
    const x = b.x * TILE, y = b.y * TILE;
    return x - PAD < cam.x + cam.w && x + b.w * TILE + PAD > cam.x && y - extraTop(b) < cam.y + cam.h && y + b.h * TILE + PAD > cam.y;
  });
}

// Linha do chão da fachada: quem está abaixo dela aparece na frente da construção.
export const buildingFoot = b => (b.y + b.h) * TILE;

export const hasInterior = b => b.style === 'cathedral';
// Com o telhado opaco, não há por que desenhar o que está embaixo.
export const isOpen = b => b.alpha !== undefined && b.alpha < 0.99;

// O jogador está dentro ou atrás da construção?
function hides(b, p) {
  const feet = p.y + p.h / 2, x = b.x * TILE;
  return p.x > x - 12 && p.x < x + b.w * TILE + 12 && feet > b.y * TILE - extraTop(b) * 0.45 && feet < buildingFoot(b) + 1;
}

// Roda no Worker.
export function renderBuilding(b, scale) {
  const w = b.w * TILE, h = b.h * TILE;
  const box = { left: w / 2 + PAD, right: w / 2 + PAD, top: h + extraTop(b), bottom: 12 };
  const paint = PAINTERS[b.style] || paintHouse;
  return render(box, scale, ctx => paint(ctx, b), { outline: 1.8 });
}

export function drawBuilding(ctx, b, player, scale) {
  const sprite = bakeAway(`casa-${b.x}-${b.y}`, { type: 'building', x: b.x, y: b.y, scale }) || b.lastSprite;
  if (!sprite) return;
  b.lastSprite = sprite;
  const target = player && hides(b, player) ? (hasInterior(b) ? CHURCH_ALPHA : FADED_ALPHA) : 1;
  b.alpha = b.alpha === undefined ? target : b.alpha + (target - b.alpha) * 0.15;
  ctx.save();
  ctx.globalAlpha = b.alpha;
  drawSprite(ctx, sprite, (b.x + b.w / 2) * TILE, buildingFoot(b));
  ctx.restore();
}
