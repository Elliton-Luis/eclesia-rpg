import { bake, drawSprite } from './engine/bake.js';
import { INK, part, flat, stroke, shape, oval, glow } from './engine/ink.js';
import { spike } from './crystals.js';

const BOX = { left: 112, right: 112, top: 236, bottom: 34 };
const FOOT = 18;
const INSIDE_SIZE = 0.72; // dentro da masmorra o cristal é menor, para caber na sala

// Cada masmorra tinge o cristal do seu jeito.
const STONES = {
  catacumbas: ['#2c2340', '#453663'], gruta: ['#33291f', '#594631'], cova: ['#361a22', '#5e2a30'],
  forte: ['#2b2a33', '#4c4a58'], torre: ['#22264a', '#3b4379']
};
const BODY = 'M-50 8 L-58 -92 L-40 -168 L-8 -222 L30 -182 L54 -104 L48 8 Z';
const LIT_FACE = 'M-50 8 L-58 -92 L-40 -168 L-8 -222 L-20 -150 L-34 -84 L-30 8 Z';
const DARK_FACE = 'M48 8 L54 -104 L30 -182 L-8 -222 L16 -150 L34 -92 L32 8 Z';
const RIFT = 'M-15 7 L-22 -14 L-13 -34 L-25 -58 L-12 -84 L-17 -108 L-3 -146 L2 -114 L14 -92 L8 -66 L23 -42 L14 -20 L21 7 Z';
const DEPTH = 'M-9 7 L-15 -13 L-7 -34 L-17 -57 L-6 -83 L-10 -104 L-3 -124 L-1 -108 L8 -90 L2 -66 L16 -42 L8 -20 L14 7 Z';
const BRANCHES = 'M-24 -58 L-38 -68 L-42 -84 M-17 -106 L-29 -122 L-28 -138 M14 -92 L27 -104 L30 -124 M22 -42 L37 -50 L41 -66 M-21 -14 L-36 -22 M-3 -146 L-9 -168 L-4 -188';
const SEAM = 'M2 6 L-7 -16 L4 -38 L-6 -64 L5 -88 L-4 -112 L-2 -138';
const SIDES = [[-66, 6, 25, 92, -0.36], [67, 7, 24, 80, 0.4], [-88, 11, 16, 46, -0.62], [90, 12, 15, 40, 0.64]];
const FRONT = [[-52, 17, 17, 38, -0.3], [55, 18, 18, 34, 0.32], [-36, 21, 11, 19, -0.12], [39, 22, 11, 17, 0.16]];
const SLABS = [[-78, 18, 1], [-56, 26, 0.8], [58, 26, 0.9], [80, 19, 1.1], [-98, 14, 0.7], [100, 14, 0.7]];

function paintGate(ctx, gate, locked) {
  const [dark, lit] = STONES[gate.dungeon];
  part(ctx, oval(0, 13, 92, 17), '#1d1822', { depth: 4 }); // terra levantada
  for (const s of SIDES) spike(ctx, ...s, gate.color);
  part(ctx, shape(BODY), dark, { depth: 7 });
  flat(ctx, shape(LIT_FACE), lit);
  flat(ctx, shape(DARK_FACE), 'rgba(4,2,10,0.34)');
  for (const d of ['M-8 -222 L-20 -150 L-34 -84 L-30 8', 'M-8 -222 L16 -150 L34 -92 L32 8']) stroke(ctx, shape(d), INK, 1.6);
  stroke(ctx, shape(BODY), INK, 3);
  if (locked) {
    stroke(ctx, shape(SEAM), INK, 6);
    stroke(ctx, shape(SEAM), gate.color, 1.8);
  } else {
    glow(ctx, 0, -62, 84, `${gate.color}aa`);
    stroke(ctx, shape(BRANCHES), INK, 5);
    stroke(ctx, shape(BRANCHES), gate.accent, 1.8);
    stroke(ctx, shape(RIFT), INK, 6);
    flat(ctx, shape(RIFT), gate.accent);
    stroke(ctx, shape(DEPTH), gate.color, 5);
    flat(ctx, shape(DEPTH), '#07030e');
  }
  for (const s of FRONT) spike(ctx, ...s, gate.color);
  for (const [x, y, k] of SLABS) part(ctx, shape(`M${x - 11 * k} ${y} l${4 * k} ${-9 * k} l${13 * k} ${-3 * k} l${6 * k} ${9 * k} l${-7 * k} ${5 * k} z`), '#3a323a', { depth: 2.4 });
}

// Luz que respira na rachadura e lascas que sobem dela.
function drawRiftLight(ctx, gate, t) {
  ctx.globalAlpha = 0.4 + Math.sin(t * 2.6) * 0.25;
  glow(ctx, 0, -48, 46, `${gate.color}cc`);
  for (let i = 0; i < 6; i++) {
    const life = (t * 0.32 + i / 6) % 1, x = Math.sin(i * 2.4 + t * 0.9) * (10 + life * 26), y = -14 - life * 128, r = 3.4 * (1 - life * 0.6);
    ctx.globalAlpha = Math.sin(life * Math.PI);
    ctx.fillStyle = gate.accent;
    ctx.beginPath();
    ctx.moveTo(x, y - r * 1.7);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x, y + r * 1.7);
    ctx.lineTo(x - r, y);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawGate(ctx, gate, locked, t, scale) {
  const size = gate.need === undefined ? INSIDE_SIZE : 1;
  ctx.save();
  ctx.translate(gate.px, gate.py + FOOT);
  ctx.scale(size, size);
  ctx.globalAlpha = locked ? 0.2 : 0.4 + Math.sin(t * 1.8) * 0.12;
  glow(ctx, 0, -50, 150, `${gate.color}77`);
  ctx.globalAlpha = 1;
  drawSprite(ctx, bake(`falha-${gate.dungeon}-${locked}`, BOX, scale, c => paintGate(c, gate, locked), { outline: 2.2 }), 0, 0);
  if (!locked) drawRiftLight(ctx, gate, t);
  ctx.restore();
}
