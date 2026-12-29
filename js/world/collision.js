import { TILE } from '../data/constants.js';
import { SOLIDS, SHRINK, SHRINK_INSET } from './tiles.js';

export const worldCollision = {
  // Sólidos: blocos que impedem passagem
  // 't' (árvores) e 'r' (rochas) têm hitbox reduzida — só o miolo do tile é sólido,
  // permitindo que o jogador se acerque visualmente sem encostar cedo demais.
  isSolid(tx, ty) {
    return SOLIDS.has(this.tileAt(tx, ty));
  },

  // Hitbox "magra" para árvores e rochas: testa apenas a parte central do tile.
  // `b` é a box do jogador/monstro em pixéis. Devolve true se colide com tiles sólidos.
  solidBox(b) {
    const x0 = Math.floor(b.x / TILE), x1 = Math.floor((b.x + b.w - 1) / TILE);
    const y0 = Math.floor(b.y / TILE), y1 = Math.floor((b.y + b.h - 1) / TILE);
    for (let ty = y0; ty <= y1; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        const c = this.tileAt(tx, ty);
        if (!SOLIDS.has(c)) continue;
        if (!SHRINK.has(c)) return true;          // outros sólidos usam o tile inteiro
        const inset = SHRINK_INSET;
        const bx = tx * TILE + inset, by = ty * TILE + inset;
        const bw = TILE - inset * 2, bh = TILE - inset * 2;
        if (b.x < bx + bw && b.x + b.w > bx && b.y < by + bh && b.y + b.h > by) return true;
      }
    }
    return false;
  },

  // Há parede, água ou outro bloqueio que nem um salto vence? Árvores e pedras não contam.
  wallBox(b) {
    for (let ty = Math.floor(b.y / TILE); ty <= Math.floor((b.y + b.h - 1) / TILE); ty++) {
      for (let tx = Math.floor(b.x / TILE); tx <= Math.floor((b.x + b.w - 1) / TILE); tx++) {
        const c = this.tileAt(tx, ty);
        if (SOLIDS.has(c) && !SHRINK.has(c)) return true;
      }
    }
    return false;
  },

  // Testa colisão num único ponto — útil para projéteis, equiparando sempre a tile inteira.
  solidPixel(x, y) {
    return this.isSolid(Math.floor(x / TILE), Math.floor(y / TILE));
  },

  move(e, dx, dy) {
    if (e.ghost) { e.x += dx; e.y += dy; return; }
    const b = e.feet ? e.feet() : e.box();
    // Eixo X — testa a box deslocada horizontalmente.
    if (!this.solidBox({ x: b.x + dx, y: b.y, w: b.w, h: b.h })) e.x += dx;
    // Eixo Y — recálcula a box a partir da posição X actual (já andou ou não).
    const bx = e.x - b.w / 2;
    if (!this.solidBox({ x: bx, y: b.y + dy, w: b.w, h: b.h })) e.y += dy;
  }
};
