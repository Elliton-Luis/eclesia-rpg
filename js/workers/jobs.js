import { World } from '../world/world.js';
import { BUILDINGS } from '../world/buildings.js';
import { paintChunk } from '../sprites/terrain/chunk.js';
import { renderFigure } from '../sprites/monsters/figures.js';
import { renderBoss } from '../sprites/monsters/bosses.js';
import { renderBuilding } from '../sprites/buildings/index.js';

const MAX_CHUNKS = 150;
let world = null, edits = '';

// Cópia do mundo, só para desenhar. Ela segue os tiles que o jogador abriu ou destruiu.
function worldWith({ openTiles, destroyedKeys }) {
  if (!world) { world = new World(); world.genSpawns = () => []; }
  const wanted = `${openTiles}|${destroyedKeys}`;
  if (wanted !== edits) {
    edits = wanted;
    world.openTiles = new Set(openTiles);
    world.destroyedKeys = new Set(destroyedKeys);
    world.chunks.clear();
  } else if (world.chunks.size > MAX_CHUNKS) {
    world.chunks.clear();
  }
  return world;
}

const JOBS = {
  chunk: job => paintChunk(worldWith(job), job.cx, job.cy, job.scale),
  figure: renderFigure,
  boss: renderBoss,
  building: job => renderBuilding(BUILDINGS.find(b => b.x === job.x && b.y === job.y), job.scale)
};

export const runJob = job => JOBS[job.type](job);
