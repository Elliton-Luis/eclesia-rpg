import { hash2 } from '../world/noise.js';

// Desenho do mapa de papel, a tinta. Medidas em pixels da folha.
export const SHEET = { w: 1080, h: 660 };
const MARGIN = 40, SCALE = 2.5; // pixels da folha por tile do mundo
const INK = '#3b2412', FAINT = 'rgba(74,46,20,0.72)', RED = '#8f1c16', PAPER = '#e9d5a4';
const GLYPH_STEP = 9;   // tiles entre dois desenhos da mesma região
const LABEL_ROOM = 9;   // tiles livres no alto da região, para o nome
const DRIFT = 3;        // tiles de erro: quem conta não sabe o lugar exato

const roll = (x, y) => (hash2(x, y) >>> 0) % 1000 / 1000;
const at = (x, y) => [MARGIN + x * SCALE, MARGIN - 10 + y * SCALE];
const drifted = (x, y) => at(x + (roll(x, y) - 0.5) * 2 * DRIFT, y + (roll(y, x + 7) - 0.5) * 2 * DRIFT);

function ink(ctx, d, color = INK, width = 1.6) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke(new Path2D(d));
}

function fill(ctx, d, color) {
  ctx.fillStyle = color;
  ctx.fill(new Path2D(d));
}

function label(ctx, text, x, y, size, color = INK, font = 'Cinzel') {
  ctx.font = `700 ${size}px ${font}, serif`;
  ctx.textAlign = 'center';
  ctx.lineWidth = 5;
  ctx.strokeStyle = PAPER;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

export function drawPaper(ctx) {
  const { w, h } = SHEET, light = ctx.createRadialGradient(w / 2, h / 2, 120, w / 2, h / 2, w * 0.62);
  light.addColorStop(0, '#f1e1b8');
  light.addColorStop(0.7, '#e2cb95');
  light.addColorStop(1, '#a97f45');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    const r = 14 + roll(i, 3) * 60;
    ctx.fillStyle = `rgba(122,82,34,${0.02 + roll(i, 5) * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(roll(i, 1) * w, roll(i, 2) * h, r, r * 0.7, i, 0, 7);
    ctx.fill();
  }
  // dobras da folha
  for (const x of [w / 3, w * 2 / 3]) { ink(ctx, `M${x} 0 V${h}`, 'rgba(96,62,24,0.22)', 2); ink(ctx, `M${x + 2} 0 V${h}`, 'rgba(255,246,214,0.35)', 1.5); }
  ink(ctx, `M0 ${h / 2} H${w}`, 'rgba(96,62,24,0.22)', 2);
  ink(ctx, `M14 14 H${w - 14} V${h - 14} H14 Z M20 20 H${w - 20} V${h - 20} H20 Z`, 'rgba(74,46,20,0.55)', 1.2);
  drawRose(ctx, w - 78, 84);
}

function drawRose(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ink(ctx, 'M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0', FAINT, 1.2);
  fill(ctx, 'M0 -36 L6 -6 L36 0 L6 6 L0 36 L-6 6 L-36 0 L-6 -6 Z', FAINT);
  fill(ctx, 'M0 -36 L6 -6 L0 0 Z M36 0 L6 6 L0 0 Z M0 36 L-6 6 L0 0 Z M-36 0 L-6 -6 L0 0 Z', INK);
  label(ctx, 'N', 0, -41, 15);
  ctx.restore();
}

const GLYPHS = {
  forest: 'M0 6 V2 M-6 2 L0 -9 L6 2 Z M-4 -3 L0 -12 L4 -3',
  grass: 'M-5 3 Q-4 -2 -6 -5 M0 3 V-6 M5 3 Q4 -2 6 -5',
  fields: 'M-6 4 V-5 M0 4 V-7 M6 4 V-5 M-8 -2 L-6 -4 L-4 -2 M-2 -4 L0 -6 L2 -4 M4 -2 L6 -4 L8 -2',
  town: 'M-8 6 V-2 L0 -9 L8 -2 V6 Z M-2 6 V1 H2 V6',
  swamp: 'M-9 4 Q-5 1 -1 4 T8 4 M-3 1 V-7 M3 1 V-9 M-3 -7 V-3 M3 -9 V-5',
  ruins: 'M-7 6 V-6 M-3 6 V-3 M4 6 V-8 M8 6 V-8 M-9 6 H10 M2 -8 H10 M-9 -6 H-5',
  cemetery: 'M-6 6 V-2 A4 4 0 0 1 2 -2 V6 Z M7 6 V-6 M4 -3 H10',
  rocky: 'M-11 6 L-3 -9 L3 1 L6 -4 L12 6 M-3 -9 L-1 -2 L-4 1'
};

// `regions` serve para não desenhar o prado por cima da vila.
export function drawRegion(ctx, r, regions) {
  const inner = regions.filter(o => o !== r && o.priority > r.priority);
  for (let y = r.y + LABEL_ROOM; y < r.y + r.h - 2; y += GLYPH_STEP) for (let x = r.x + 4; x < r.x + r.w - 2; x += GLYPH_STEP) {
    const gx = x + roll(x, y) * 5 - 1, gy = y + roll(y, x) * 5 - 2;
    if (inner.some(o => gx > o.x - 3 && gx < o.x + o.w + 3 && gy > o.y - 3 && gy < o.y + o.h + 3)) continue;
    const [px, py] = at(gx, gy);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate((roll(x + 1, y) - 0.5) * 0.24);
    ink(ctx, GLYPHS[r.decor], FAINT, 1.5);
    ctx.restore();
  }
}

export function drawRegionName(ctx, r) {
  const [x, y] = at(r.x + r.w / 2, r.y + 4);
  label(ctx, r.name, x, y, 15);
}

const PLACES = {
  church: 'M0 -11 V9 M-6 -4 H6',
  forge: 'M-9 -5 H9 L4 1 H3 L5 8 H-5 L-3 1 Q-8 0 -9 -5 Z',
  tavern: 'M-6 -7 H4 V8 H-6 Z M4 -3 H9 V4 H4 M-6 -3 H4',
  circulo: 'M0 -10 L3 -3 L10 -3 L4 2 L6 9 L0 5 L-6 9 L-4 2 L-10 -3 L-3 -3 Z'
};

export function drawPlace(ctx, place) {
  const [x, y] = drifted(place.x, place.y);
  ctx.save();
  ctx.translate(x, y);
  fill(ctx, 'M-13 0 A13 13 0 1 0 13 0 A13 13 0 1 0 -13 0', PAPER);
  ink(ctx, 'M-13 0 A13 13 0 1 0 13 0 A13 13 0 1 0 -13 0', INK, 1.4);
  ctx.scale(0.86, 0.86);
  ink(ctx, PLACES[place.kind], INK, 2.4);
  ctx.restore();
}

// Áreas escritas da folha: nomes das regiões e legendas dos chefes.
export function writtenAreas(regions, bosses) {
  return [
    ...regions.map(r => { const [x, y] = at(r.x + r.w / 2, r.y + 4); return { x, half: r.name.length * 5 + 8, top: y - 20, bottom: y + 12 }; }),
    ...bosses.map(b => { const [x, y] = drifted(b.x, b.y); return { x, half: 84, top: y + 14, bottom: y + 66 }; })
  ];
}

// O baú que cairia em cima de um texto desce até o papel livre.
export function drawChestMark(ctx, chest, opened, written) {
  const [x, spotY] = drifted(chest.x, chest.y);
  const under = written.find(a => Math.abs(x - a.x) < a.half && spotY > a.top && spotY < a.bottom), y = under ? under.bottom : spotY;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= opened ? 0.4 : 1;
  const color = chest.tier === 'maldito' ? '#5a2380' : '#a5621a';
  fill(ctx, 'M-9 -2 Q-9 -8 0 -8 Q9 -8 9 -2 V7 H-9 Z', opened ? PAPER : color);
  ink(ctx, 'M-9 -2 Q-9 -8 0 -8 Q9 -8 9 -2 V7 H-9 Z M-9 -1 H9 M0 -3 V2', INK, 1.5);
  if (opened) ink(ctx, 'M-11 9 L11 -10', INK, 2);
  ctx.restore();
}

export function drawBossMark(ctx, boss, { name, note, closed }) {
  const [x, y] = drifted(boss.x, boss.y), color = closed ? FAINT : RED;
  ctx.save();
  ctx.translate(x, y);
  fill(ctx, 'M-19 0 A19 19 0 1 0 19 0 A19 19 0 1 0 -19 0', PAPER);
  ink(ctx, 'M-18 2 Q-20 -18 1 -18 Q20 -17 18 2 Q16 19 -2 18 Q-17 17 -18 2', color, 2.4);
  fill(ctx, 'M-10 1 Q-12 -12 0 -12 Q12 -12 10 1 L6 4 V10 H-6 V4 Z', color);
  fill(ctx, 'M-7 -3 L-1 -1 L-3 2 L-7 1 Z M7 -3 L1 -1 L3 2 L7 1 Z', PAPER);
  ink(ctx, 'M-2.5 6 V10 M2.5 6 V10', PAPER, 1.4);
  if (closed) ink(ctx, 'M-20 17 L20 -17', INK, 3);
  label(ctx, name, 0, 36, 15, closed ? INK : RED);
  label(ctx, note, 0, 51, 12.5, INK, 'Georgia');
  ctx.restore();
}

export function drawHero(ctx, tx, ty) {
  const [x, y] = at(tx, ty);
  ctx.save();
  ctx.translate(x, y);
  fill(ctx, 'M0 0 L-7 -13 A8 8 0 1 1 7 -13 Z', '#1f4f7a');
  ink(ctx, 'M0 0 L-7 -13 A8 8 0 1 1 7 -13 Z', INK, 1.6);
  fill(ctx, 'M-3 -16 A3 3 0 1 0 3 -16 A3 3 0 1 0 -3 -16', PAPER);
  ctx.restore();
}
