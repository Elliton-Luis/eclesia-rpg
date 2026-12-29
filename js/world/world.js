import { TILE, CHUNK, WORLD_W, WORLD_H } from '../data/constants.js';
import { CHURCHES } from './buildings.js';
import { worldLayout } from './layout.js';
import { worldTerrain } from './terrain.js';
import { worldSpawns } from './spawns.js';
import { worldCollision } from './collision.js';

export class World {
  constructor() {
    this.cols = WORLD_W;
    this.rows = WORLD_H;
    this.chunks = new Map();
    this.destroyedKeys = new Set();
    // Tiles de parede abertos por selos quebrados (entradas de chefes). Persistem
    // mesmo quando o chunk é descarregado/regenerado.
    this.openTiles = new Set();
    // Tiles garantidamente caminháveis ao redor de cada chefe (clareira + corredor),
    // para que todo chefe seja sempre alcançável.
    this.access = new Map();
    this.buildAccess();
    this.buildPaths();
    this.buildTownWear();
    this.buildRegionGrid();
    this.churches = CHURCHES;
  }

  chunkKey(cx, cy) { return cx + '_' + cy; }
  chunkSize() { return CHUNK; }

  genTiles(cx, cy) {
    const tiles = [];
    const o = cx * CHUNK, ot = cy * CHUNK;
    for (let ly = 0; ly < CHUNK; ly++) {
      tiles.push([]);
      for (let lx = 0; lx < CHUNK; lx++) {
        tiles[ly].push(this.charFor(o + lx, ot + ly));
      }
    }
    return tiles;
  }

  genChunk(cx, cy) {
    const region = this.regionOfChunk(cx, cy);
    return { cx, cy, tiles: this.genTiles(cx, cy), region: region ? region.id : null, spawns: this.genSpawns(cx, cy) };
  }

  // Troca as mudanças feitas no mapa (partida nova ou jogo salvo) e refaz o que já estava carregado.
  restoreEdits(openTiles = [], destroyedKeys = []) {
    this.openTiles = new Set(openTiles);
    this.destroyedKeys = new Set(destroyedKeys);
    for (const ch of this.chunks.values()) {
      ch.tiles = this.genTiles(ch.cx, ch.cy);
      ch.version = (ch.version || 0) + 1;
    }
  }

  getChunk(cx, cy) {
    const key = this.chunkKey(cx, cy);
    let ch = this.chunks.get(key);
    if (!ch) {
      ch = this.genChunk(cx, cy);
      this.chunks.set(key, ch);
    }
    return ch;
  }

  tileAt(tx, ty) {
    if (tx < 0 || ty < 0 || tx >= this.cols || ty >= this.rows) return 'r';
    const ch = this.getChunk(Math.floor(tx / CHUNK), Math.floor(ty / CHUNK));
    return ch.tiles[ty % CHUNK][tx % CHUNK];
  }

  setTile(tx, ty, c) {
    if (tx < 0 || ty < 0 || tx >= this.cols || ty >= this.rows) return;
    const ch = this.getChunk(Math.floor(tx / CHUNK), Math.floor(ty / CHUNK));
    ch.tiles[ty % CHUNK][tx % CHUNK] = c;
    this.markStaleAround(tx, ty);
  }

  // O tile mudou: manda refazer a imagem dos chunks que mostram este tile ou a copa dele.
  markStaleAround(tx, ty) {
    const reach = 3;
    for (const dy of [-reach, reach]) {
      for (const dx of [-reach, reach]) {
        const near = this.chunks.get(this.chunkKey(Math.floor((tx + dx) / CHUNK), Math.floor((ty + dy) / CHUNK)));
        if (near) near.version = (near.version || 0) + 1;
      }
    }
  }

  // Abre permanentemente um tile de parede (entrada de chefe). O tile vira piso
  // tanto no chunk já carregado quanto em regenerações futuras.
  openEntrance(tx, ty) {
    this.openTiles.add(tx + ',' + ty);
    this.setTile(tx, ty, 'c');
  }

  // Destrói árvores ('t') e rochas do cenário ('r') dentro do raio.
  // Usado por granadas e outras explosões para limpar o terreno.
  destroyScenery(cx, cy, r) {
    const x0 = Math.floor((cx - r) / TILE), x1 = Math.floor((cx + r) / TILE);
    const y0 = Math.floor((cy - r) / TILE), y1 = Math.floor((cy + r) / TILE);
    for (let ty = Math.max(0, y0); ty <= Math.min(this.rows - 1, y1); ty++) {
      for (let tx = Math.max(0, x0); tx <= Math.min(this.cols - 1, x1); tx++) {
        if (Math.hypot((tx + 0.5) * TILE - cx, (ty + 0.5) * TILE - cy) <= r) {
          const c = this.tileAt(tx, ty);
          if (c === 't' || c === 'r') {
            this.setTile(tx, ty, 'g');
            this.destroyedKeys.add(tx + ',' + ty);
          }
        }
      }
    }
  }

  // carrega/descarrega chunks ao redor do jogador (apenas dados importantes persistem)
  updateChunks(cam, player) {
    const ccx = Math.floor((cam.x + cam.w / 2) / (CHUNK * TILE));
    const ccy = Math.floor((cam.y + cam.h / 2) / (CHUNK * TILE));
    const R = 2;
    const keep = new Set();
    for (let dx = -R; dx <= R; dx++) {
      for (let dy = -R; dy <= R; dy++) {
        const cx = ccx + dx, cy = ccy + dy;
        if (cx < 0 || cy < 0 || cx >= Math.ceil(this.cols / CHUNK) || cy >= Math.ceil(this.rows / CHUNK)) continue;
        keep.add(this.chunkKey(cx, cy));
        this.getChunk(cx, cy);
      }
    }
    for (const [key, ch] of this.chunks) {
      if (keep.has(key)) continue;
      const ddx = ch.cx - ccx, ddy = ch.cy - ccy;
      if (Math.hypot(ddx, ddy) > R + 1.6) this.unloadChunk(ch);
    }
  }

  unloadChunk(ch) {
    // remove monstros comuns do chunk (ressurgirão ao voltar); chefes persistem via g
    for (const d of ch.spawns) {
      if (d.monster && !d.monster.dead) {
        if (d.bossRoom) { d.monster = null; continue; }
        d.monster.dead = true;
        d.monster = null;
      } else if (d.monster && d.monster.dead) {
        d.monster = null;
      }
    }
    if (ch.image && ch.image.close) ch.image.close();
    this.chunks.delete(this.chunkKey(ch.cx, ch.cy));
  }

  update(dt, g) {
    this.updateChunks(g.cam, g.player);
    const p = g.player;
    const px = p.x, py = p.y;
    for (const ch of this.chunks.values()) {
      const cx0 = ch.cx * CHUNK * TILE, cy0 = ch.cy * CHUNK * TILE;
      const cx1 = cx0 + CHUNK * TILE, cy1 = cy0 + CHUNK * TILE;
      if (px < cx0 - 1600 || px > cx1 + 1600 || py < cy0 - 1600 || py > cy1 + 1600) continue;
      if (ch.region === 'vila') continue;
      for (const d of ch.spawns) this.spawnPointUpdate(d, dt, g);
    }
  }
}

Object.assign(World.prototype, worldLayout, worldTerrain, worldSpawns, worldCollision);
