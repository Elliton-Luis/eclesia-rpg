import { bake, drawSprite } from './engine/bake.js';
import { INK, part, flat, stroke, shape, oval, glow } from './engine/ink.js';
import { spike } from './crystals.js';

const BOX = { left: 112, right: 112, top: 236, bottom: 34 };
const FOOT = 18;
const INSIDE_SIZE = 0.72; // dentro da masmorra o cristal é menor, para caber na sala

// Cada masmorra tem a sua cor de cristal: [lado escuro, lado claro].
const STONES = {
  catacumbas: ['#50309a', '#7650bd'], gruta: ['#93601d', '#c58a34'], cova: ['#8a2231', '#bb3f49'],
  forte: ['#6a768d', '#98a4b9'], torre: ['#2f419f', '#4d64d0']
};
const BODY = 'M-50 8 L-58 -92 L-40 -168 L-8 -222 L30 -182 L54 -104 L48 8 Z';
const LIT_FACE = 'M-50 8 L-58 -92 L-40 -168 L-8 -222 L-20 -150 L-34 -84 L-30 8 Z';
const DARK_FACE = 'M48 8 L54 -104 L30 -182 L-8 -222 L16 -150 L34 -92 L32 8 Z';
// A falha: um risco fino que corta o cristal na diagonal. Fechada, ela só aparece no alto.
const CRACK_TOP = 'M38 -160 L30 -143 L25 -139 L14 -114 L8 -110';
const CRACK = `${CRACK_TOP} L-4 -82 L-11 -77 L-19 -51 L-27 -42 L-34 -18`;
const HAIRS = 'M25 -139 L17 -141 M-11 -77 L-5 -66';
const SIDES = [[-66, 6, 25, 92, -0.36], [67, 7, 24, 80, 0.4], [-88, 11, 16, 46, -0.62], [90, 12, 15, 40, 0.64]];
const FRONT = [[-52, 17, 17, 38, -0.3], [55, 18, 18, 34, 0.32], [-36, 21, 11, 19, -0.12], [39, 22, 11, 17, 0.16]];
const SLABS = [[-78, 18, 1], [-56, 26, 0.8], [58, 26, 0.9], [80, 19, 1.1], [-98, 14, 0.7], [100, 14, 0.7]];

function paintGate(ctx, gate, locked) {
  const [dark, lit] = STONES[gate.dungeon];
  part(ctx, oval(0, 13, 92, 17), '#1d1822', { depth: 4 }); // terra levantada
  for (const s of SIDES) spike(ctx, ...s, gate.color);
  part(ctx, shape(BODY), dark, { depth: 7, shine: false });
  flat(ctx, shape(LIT_FACE), lit);
  flat(ctx, shape(DARK_FACE), 'rgba(4,2,10,0.34)');
  for (const d of ['M-8 -222 L-20 -150 L-34 -84 L-30 8', 'M-8 -222 L16 -150 L34 -92 L32 8']) stroke(ctx, shape(d), INK, 1.6);
  stroke(ctx, shape(BODY), INK, 3);
  stroke(ctx, shape(locked ? CRACK_TOP : CRACK), gate.color, locked ? 0.9 : 1.4);
  if (!locked) stroke(ctx, shape(HAIRS), gate.color, 0.8);
  for (const s of FRONT) spike(ctx, ...s, gate.color);
  for (const [x, y, k] of SLABS) part(ctx, shape(`M${x - 11 * k} ${y} l${4 * k} ${-9 * k} l${13 * k} ${-3 * k} l${6 * k} ${9 * k} l${-7 * k} ${5 * k} z`), '#3a323a', { depth: 2.4 });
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
  ctx.restore();
}
