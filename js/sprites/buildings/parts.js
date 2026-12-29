import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';

export const WOOD = '#3d2b23', PLASTER = '#7d6f5a', STONE = '#585763', CLAY = '#64302a', SLATE = '#363c4d', THATCH = '#6d5733', IRON = '#454a5a';
export const LIGHT = '#ffc766', LIGHT_HALO = 'rgba(255,170,70,0.55)';

// Sequência fixa por semente: a mesma casa sai igual em todo desenho.
export function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; };
}

export function beam(ctx, d, width = 5) {
  stroke(ctx, shape(d), INK, width + 2.2);
  stroke(ctx, shape(d), WOOD, width);
  stroke(ctx, shape(d), '#5b4334', width * 0.3);
}

export function window(ctx, x, y, w = 13, h = 16) {
  glow(ctx, x, y + 2, 30, LIGHT_HALO);
  part(ctx, shape(`M${x - w / 2 - 2.5} ${y + h / 2 + 2} V${y - h * 0.2} Q${x} ${y - h * 0.95} ${x + w / 2 + 2.5} ${y - h * 0.2} V${y + h / 2 + 2} Z`), WOOD, { depth: 1.6 });
  flat(ctx, shape(`M${x - w / 2} ${y + h / 2} V${y - h * 0.15} Q${x} ${y - h * 0.72} ${x + w / 2} ${y - h * 0.15} V${y + h / 2} Z`), LIGHT);
  flat(ctx, shape(`M${x - w / 2} ${y + h / 2} V${y + 1} H${x + w / 2} V${y + h / 2} Z`), '#e8963e');
  stroke(ctx, shape(`M${x} ${y - h * 0.4} V${y + h / 2} M${x - w / 2} ${y + 1} H${x + w / 2}`), INK, 1.8);
}

export function door(ctx, x, w = 25, h = 36) {
  part(ctx, shape(`M${x - w / 2 - 4} 0 V${-h * 0.62} Q${x} ${-h * 1.28} ${x + w / 2 + 4} ${-h * 0.62} V0 Z`), STONE, { depth: 2.4 });
  part(ctx, shape(`M${x - w / 2} 0 V${-h * 0.6} Q${x} ${-h * 1.12} ${x + w / 2} ${-h * 0.6} V0 Z`), '#4d3323', { depth: 3 });
  stroke(ctx, shape(`M${x - w * 0.2} -1 V${-h * 0.82} M${x + w * 0.2} -1 V${-h * 0.82}`), INK, 1.3);
  for (const y of [-h * 0.24, -h * 0.6]) stroke(ctx, shape(`M${x - w / 2 + 1} ${y} H${x + w * 0.22}`), IRON, 2.6);
  flat(ctx, oval(x + w * 0.32, -h * 0.4, 1.9), '#c08f3e');
  part(ctx, shape(`M${x - w / 2 - 7} -3 H${x + w / 2 + 7} L${x + w / 2 + 9} 4 H${x - w / 2 - 9} Z`), '#66646f', { depth: 1.6 });
}

// Pedras soltas sobre a parede, sem formar grade.
export function masonry(ctx, x0, y0, x1, y1, seed, color = '#6b6a77') {
  const rnd = seeded(seed), count = (x1 - x0) * (y1 - y0) / 420;
  for (let i = 0; i < count; i++) {
    const w = 8 + rnd() * 9, h = 5 + rnd() * 4, x = x0 + rnd() * (x1 - x0 - w), y = y0 + rnd() * (y1 - y0 - h);
    part(ctx, shape(`M${x + 1.6} ${y} h${w - 3} l1.6 2 v${h - 3} l-2 1.4 h${-w + 4} l-1.8 -1.8 v${-h + 3.4} z`), color, { depth: 1.4, line: 0.9 });
  }
}

export function plasterWall(ctx, x0, x1, top) {
  part(ctx, shape(`M${x0} 0 V${top} H${x1} V0 Z`), PLASTER, { depth: 5, shine: false });
  flat(ctx, shape(`M${x0} ${top} H${x1} V${top + 10} H${x0} Z`), 'rgba(16,8,28,0.45)');
}

export function stoneWall(ctx, x0, x1, top, seed) {
  part(ctx, shape(`M${x0} 0 V${top} H${x1} V0 Z`), STONE, { depth: 5, shine: false });
  masonry(ctx, x0 + 3, top + 12, x1 - 3, -3, seed);
  flat(ctx, shape(`M${x0} ${top} H${x1} V${top + 10} H${x0} Z`), 'rgba(16,8,28,0.45)');
}

export function footing(ctx, x0, x1, seed) {
  const rnd = seeded(seed);
  for (let x = x0 - 2; x < x1 - 2;) {
    const w = 9 + rnd() * 9, h = 7 + rnd() * 5;
    part(ctx, shape(`M${x} 3 L${x + 1} ${3 - h} L${x + w - 2} ${2 - h} L${x + w} 3 Z`), '#55535e', { depth: 2, line: 1 });
    x += w;
  }
}

// Fileiras de telhas dentro de um telhado já recortado.
export function shingles(ctx, area, bounds, color, seed) {
  const [x0, y0, x1, y1] = bounds, rnd = seeded(seed);
  part(ctx, area, color, { depth: 7, shine: false });
  ctx.save();
  ctx.clip(area);
  for (let y = y1, row = 0; y > y0; y -= 10, row++) {
    flat(ctx, shape(`M${x0} ${y - 3} H${x1} V${y} H${x0} Z`), 'rgba(14,8,26,0.3)');
    let d = '';
    for (let x = x0 - (row % 2) * 7; x < x1; x += 14) d += `M${x} ${y - 10} V${y - 2 + rnd() * 2} `;
    stroke(ctx, shape(d), 'rgba(14,8,26,0.42)', 1.4);
    for (let i = 0; i < (x1 - x0) / 60; i++) {
      const x = x0 + Math.floor(rnd() * (x1 - x0) / 14) * 14 - (row % 2) * 7;
      flat(ctx, shape(`M${x + 1} ${y - 10} h12 v7 q-6 3 -12 0 z`), rnd() < 0.5 ? 'rgba(255,220,180,0.11)' : 'rgba(10,6,22,0.32)');
    }
  }
  ctx.restore();
  stroke(ctx, area, INK, 1.6);
}

export function chimney(ctx, x, y) {
  part(ctx, shape(`M${x - 8} ${y + 26} V${y} H${x + 8} V${y + 26} Z`), STONE, { depth: 3.4 });
  part(ctx, shape(`M${x - 10.5} ${y + 3} V${y - 4} H${x + 10.5} V${y + 3} Z`), '#66646f', { depth: 2 });
  flat(ctx, shape(`M${x - 6} ${y - 3} H${x + 6} V${y} H${x - 6} Z`), '#120d18');
}

export function moss(ctx, x, y, size) {
  part(ctx, shape(`M${x - size} ${y} Q${x - size * 0.6} ${y - size * 0.7} ${x} ${y - size * 0.5} Q${x + size * 0.8} ${y - size * 0.7} ${x + size} ${y} Q${x + size * 0.5} ${y + size * 0.5} ${x} ${y + size * 0.25} Q${x - size * 0.5} ${y + size * 0.6} ${x - size} ${y} Z`), '#46562c', { depth: 1.8, line: 1 });
}

export function lantern(ctx, x, y) {
  glow(ctx, x, y + 6, 34, LIGHT_HALO);
  stroke(ctx, shape(`M${x - 7} ${y - 6} H${x} V${y}`), INK, 3);
  part(ctx, shape(`M${x - 4} ${y} h8 l1.4 10 h-10.8 z`), LIGHT, { depth: 1.4 });
  part(ctx, shape(`M${x - 6} ${y + 1} L${x} ${y - 4} L${x + 6} ${y + 1} Z`), IRON, { depth: 1 });
}
