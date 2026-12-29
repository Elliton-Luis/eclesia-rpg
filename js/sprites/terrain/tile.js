import { TILE, WORLD_W } from '../../data/constants.js';
import { blendedGroundColor } from './colors.js';
import { grass, wheat, trail, mud, swampWater, water, lava, tree, rock } from './ground.js';
import { house, altar, barrel, arcaneTower, indoorFloor } from './buildings.js';
import { churchWall, churchFloor } from './church.js';
import { stoneFloor, gravestone, rubble, dungeonFloor, dungeonWall } from './dungeon.js';

const PAINTERS = {
  g: grass,
  y: wheat,
  s: mud,
  q: swampWater,
  w: water,
  n: trail,
  t: tree,
  r: rock,
  l: lava,
  p: trail,
  h: house,
  d: trail,
  k: altar,
  o: barrel,
  T: arcaneTower,
  f: indoorFloor,
  C: churchWall,
  I: churchFloor,
  E: trail,
  z: stoneFloor,
  b: gravestone,
  x: rubble,
  c: dungeonFloor,
  v: dungeonWall,
};

// Elementos que não cobrem o tile inteiro: o chão do bioma aparece por baixo.
// Vão numa segunda passada: passam do tile, e o chão do vizinho os cortaria.
const NEEDS_GROUND = new Set(['t', 'r', 'b']);
const USES_GROUND_COLOR = new Set(['g', 'n', 'p', 'd', 'E', 't', 'r', 'b']);
const INDOOR = new Set(['C', 'I', 'f']); // interiores: penumbra
// Tiles que ficam por baixo das trilhas; paredes, água e pisos vêm depois delas.
const UNDER_PATHS = new Set(['g', 'n', 'p', 'd', 'E', 't', 'r', 'b', 'y', 's']);
export const isUnderPaths = c => UNDER_PATHS.has(c);

// Tiles animados: ficam fora da imagem pronta do chunk e são desenhados a cada quadro.
export const ANIMATED = new Set(['q', 'w', 'l', 'k', 'T']);

export function drawTile(ctx, world, tx, ty, c, t) {
  const x = tx * TILE, y = ty * TILE;
  const region = world.regionGrid[ty * WORLD_W + tx];
  const blendedColor = USES_GROUND_COLOR.has(c) ? blendedGroundColor(world, tx, ty) : null;
  if (NEEDS_GROUND.has(c)) {
    ctx.fillStyle = blendedColor;
    ctx.fillRect(x, y, TILE, TILE);
    return;
  }
  const paint = PAINTERS[c];
  if (paint) paint(ctx, { x, y, tx, ty, region, blendedColor, t }, world);
  if (INDOOR.has(c)) {
    ctx.fillStyle = 'rgba(18,8,34,0.45)';
    ctx.fillRect(x, y, TILE, TILE);
  }
}

export function drawTileObject(ctx, world, tx, ty, c) {
  if (!NEEDS_GROUND.has(c)) return;
  const region = world.regionGrid[ty * WORLD_W + tx];
  PAINTERS[c](ctx, { x: tx * TILE, y: ty * TILE, tx, ty, region, blendedColor: null, t: 0 }, world);
}
