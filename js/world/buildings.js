// Construções da vila, em tiles. `door: false` fecha a casa: ninguém entra.
export const TOWN_BUILDINGS = [
  { x: 105, y: 108, w: 7, h: 5, style: 'chapel', door: false },
  { x: 124, y: 110, w: 5, h: 4, style: 'tavern', door: false },
  { x: 121, y: 132, w: 4, h: 4, style: 'tower', door: false },
  { x: 106, y: 128, w: 4, h: 4, style: 'timber', door: true },
  { x: 111, y: 128, w: 4, h: 4, style: 'stone', door: true },
  { x: 116, y: 128, w: 4, h: 4, style: 'gable', door: true },
  { x: 104, y: 116, w: 3, h: 4, style: 'gable', door: true },
  { x: 127, y: 116, w: 3, h: 4, style: 'stone', door: true },
  { x: 127, y: 121, w: 3, h: 4, style: 'gable', door: true },
  { x: 104, y: 135, w: 3, h: 4, style: 'stone', door: true },
  { x: 127, y: 135, w: 3, h: 4, style: 'gable', door: true }
];

// Igrejas onde vive um Bispo.
export const CHURCHES = [
  { x: 113, y: 110, w: 11, h: 10, style: 'cathedral' }, // Arquidiocese da Vila
  { x: 291, y: 77, w: 11, h: 9, style: 'cathedral' },   // Catedral do Templo
  { x: 339, y: 182, w: 11, h: 9, style: 'cathedral' }   // Capela do Forte
];

export const BUILDINGS = [...TOWN_BUILDINGS, ...CHURCHES];

// Tile de uma casa civil: parede, porta ou piso. Vazio quando está fora dela.
export function houseTile(b, gx, gy) {
  if (gx < b.x || gx >= b.x + b.w || gy < b.y || gy >= b.y + b.h) return '';
  if (b.door && gy === b.y + b.h - 1 && gx === b.x + Math.floor(b.w / 2)) return 'd';
  const inside = gx > b.x && gx < b.x + b.w - 1 && gy > b.y && gy < b.y + b.h - 1;
  return inside ? 'f' : 'h';
}

const FACADE_CLEAR = 5; // uma copa cobre até 4 tiles acima do tronco

// Uma árvore aqui esconderia a fachada ou a porta de uma construção?
export function blocksFacade(gx, gy) {
  return BUILDINGS.some(b => gx >= b.x - 2 && gx <= b.x + b.w + 1 && gy >= b.y + b.h && gy < b.y + b.h + FACADE_CLEAR);
}
