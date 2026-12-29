import { TILE } from '../../data/constants.js';
import { grass, wheat, swampWater, hasRipple, water, lava } from './ground.js';
import { drawRock } from './nature.js';
import { drawTreeBase } from './trees.js';
import { house, altar, barrel, arcaneTower, indoorFloor } from './buildings.js';
import { gravestone, rubble, dungeonFloor, dungeonWall, dungeonVoid, wallTorch } from './dungeon.js';
import { drawBlackStone } from '../crystals.js';
import { SURFACE_H } from '../../data/constants.js';

// O interior completo vem de sprites/church; aqui fica só o fundo escuro.
function churchBase(ctx, { x, y }) {
  ctx.fillStyle = '#26222f';
  ctx.fillRect(x, y, TILE, TILE);
}

// Pedra negra e cristal: dentro da masmorra há piso embaixo; fora, o chão já vem do campo de cor.
const underStone = (ctx, c, world) => { if (c.ty >= SURFACE_H) dungeonFloor(ctx, c, world); };

const PAINTERS = {
  g: grass,
  y: wheat,
  q: swampWater,
  w: water,
  l: lava,
  h: house,
  k: altar,
  o: barrel,
  T: arcaneTower,
  f: indoorFloor,
  C: churchBase,
  I: churchBase,
  A: churchBase,
  B: churchBase,
  x: rubble,
  c: dungeonFloor,
  v: dungeonWall,
  V: dungeonVoid,
  m: underStone,
  M: underStone
};

// Objetos vão por último: passam do tile, e o chão do vizinho os cortaria.
const OBJECTS = {
  t: (ctx, { x, y, tx, ty, region }, world) => drawTreeBase(ctx, world, x, y, tx, ty, region),
  r: (ctx, { x, y, tx, ty }) => drawRock(ctx, x, y, tx, ty),
  m: (ctx, { x, y, tx, ty }) => drawBlackStone(ctx, x, y, tx, ty),
  v: wallTorch,
  b: gravestone
};
const INDOOR = new Set(['f']); // interiores: penumbra
// Vegetação baixa: a terra das trilhas passa por cima dela.
export const isUnderPaths = c => c === 'g' || c === 'y';

// Tiles animados: ficam fora da imagem pronta do chunk e são desenhados a cada quadro.
const ANIMATED = new Set(['q', 'w', 'l', 'k', 'T']);
export const isAnimated = (c, tx, ty) => ANIMATED.has(c) && (c !== 'q' || hasRipple(tx, ty));
export const isBakedTile = c => !ANIMATED.has(c);

const cell = (world, tx, ty, t) => ({ x: tx * TILE, y: ty * TILE, tx, ty, t, region: world.floraRegion(tx, ty) });

export function drawTile(ctx, world, tx, ty, c, t) {
  const paint = PAINTERS[c];
  if (!paint) return; // só chão: já veio do campo de cor
  // o bioma só importa para a imagem pronta; nos animados custaria caro a cada quadro
  paint(ctx, ANIMATED.has(c) ? { x: tx * TILE, y: ty * TILE, tx, ty, t } : cell(world, tx, ty, t), world);
  if (INDOOR.has(c)) {
    ctx.fillStyle = 'rgba(18,8,34,0.45)';
    ctx.fillRect(tx * TILE, ty * TILE, TILE, TILE);
  }
}

export function drawTileObject(ctx, world, tx, ty, c) {
  if (OBJECTS[c]) OBJECTS[c](ctx, cell(world, tx, ty, 0), world);
}
