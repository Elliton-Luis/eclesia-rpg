// Planta das igrejas, em tiles contados a partir do canto da construção.
export const PEW_WIDTH = 3;
const FIRST_PEW_ROW = 4;  // antes dela ficam o altar e o presbitério
const ALTAR_ROW = 1, ALTAR_REACH = 1;

export const pewColumns = ch => [1, ch.w - 1 - PEW_WIDTH];

export function pewRows(ch) {
  const rows = [];
  for (let y = FIRST_PEW_ROW; y < ch.h - 1; y++) rows.push(y);
  return rows;
}

// Tile da igreja: parede, entrada, altar, banco ou piso. Vazio fora dela.
export function churchTile(ch, gx, gy) {
  const x = gx - ch.x, y = gy - ch.y, middle = Math.floor(ch.w / 2);
  if (x < 0 || x >= ch.w || y < 0 || y >= ch.h) return '';
  if (x === middle && y === ch.h - 1) return 'E';
  if (x === 0 || x === ch.w - 1 || y === 0 || y === ch.h - 1) return 'C';
  if (y === ALTAR_ROW && Math.abs(x - middle) <= ALTAR_REACH) return 'A';
  if (y >= FIRST_PEW_ROW && pewColumns(ch).some(c => x >= c && x < c + PEW_WIDTH)) return 'B';
  return 'I';
}
