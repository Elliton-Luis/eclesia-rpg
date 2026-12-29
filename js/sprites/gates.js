import { bake, drawSprite } from './engine/bake.js';
import { INK, part, flat, stroke, shape, oval, glow } from './engine/ink.js';

const BOX = { left: 72, right: 72, top: 140, bottom: 18 };
const FOOT = 18;
const ARCH = 'M-29 4 V-58 Q-29 -92 0 -100 Q29 -92 29 -58 V4 Z';
const STONES = { catacumbas: '#5b5866', gruta: '#5c4d40', cova: '#4e3134', forte: '#5c5d66', torre: '#474566' };

// Cada portal carrega no alto o sinal da masmorra.
const CRESTS = {
  catacumbas(ctx) { part(ctx, shape('M-10 -112 Q-12 -128 0 -129 Q12 -128 10 -112 L6 -108 V-102 H-6 V-108 Z'), '#b3a88c', { depth: 3 }); flat(ctx, shape('M-7 -116 h5 v5 h-5 z M2 -116 h5 v5 h-5 z M-1 -109 h2 l1 3 h-4 z'), INK); },
  gruta(ctx) { part(ctx, shape('M-15 -101 L-10 -122 L-2 -113 L3 -130 L9 -115 L16 -120 L14 -101 Z'), '#8a6a3a', { depth: 3 }); },
  cova(ctx) { for (const s of [-1, 1]) part(ctx, shape(`M${s * 5} -102 Q${s * 25} -106 ${s * 22} -130 Q${s * 14} -116 ${s * 2} -112 Z`), '#b3a88c', { depth: 2.4 }); },
  forte(ctx) { part(ctx, shape('M-14 -124 L0 -129 L14 -124 Q14 -108 0 -99 Q-14 -108 -14 -124 Z'), '#7a2a2a', { depth: 3 }); flat(ctx, shape('M-2 -122 h4 v15 h-4 z M-8 -117 h16 v4 h-16 z'), '#b3a88c'); },
  torre(ctx) { part(ctx, shape('M-16 -114 Q0 -130 16 -114 Q0 -100 -16 -114 Z'), '#8b83c8', { depth: 2.4 }); flat(ctx, oval(0, -114, 4.4, 7), INK); }
};

function paintGate(ctx, gate, locked) {
  const stone = STONES[gate.dungeon];
  for (const [x, h, a] of [[-48, 34, -0.4], [49, 30, 0.42], [-39, 20, -0.2], [41, 18, 0.18]]) {
    ctx.save();
    ctx.translate(x, 6);
    ctx.rotate(a);
    part(ctx, shape(`M-7 4 L-8 ${-h * 0.6} L0 ${-h} L7 ${-h * 0.6} L7 4 Z`), '#241d33', { depth: 2.6 });
    stroke(ctx, shape(`M1 ${-h * 0.2} V${-h * 0.75}`), gate.color, 1.6);
    ctx.restore();
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) part(ctx, shape(`M${s * 27} ${5 - i * 15} h${s * (17 - i % 2 * 2)} v-14.4 h${-s * (17 - i % 2 * 2)} z`), stone, { depth: 3 });
  }
  for (let i = 0; i < 7; i++) {
    const a0 = Math.PI + i / 7 * Math.PI, a1 = a0 + Math.PI / 7 - 0.02, p = (a, r, k) => `${Math.cos(a) * r} ${-63 + Math.sin(a) * r * k}`;
    part(ctx, shape(`M${p(a0, 28, 1.25)} L${p(a0, 46, 1.02)} L${p(a1, 46, 1.02)} L${p(a1, 28, 1.25)} Z`), stone, { depth: 3 });
  }
  flat(ctx, shape(ARCH), '#07040d');
  glow(ctx, 0, -42, 46, `${gate.color}${locked ? '55' : 'cc'}`);
  if (!locked) for (const [r, w] of [[24, 3], [16, 2.4], [8, 2]]) stroke(ctx, shape(`M${-r} -44 Q${-r} ${-44 - r * 1.7} 0 ${-44 - r * 1.5} Q${r} ${-44 - r} ${r * 0.8} -40 Q${r * 0.5} ${-40 + r} ${-r * 0.3} ${-40 + r * 0.8}`), gate.accent, w);
  stroke(ctx, shape(ARCH), INK, 3);
  if (locked) for (const d of ['M-30 -72 L30 -20', 'M30 -72 L-30 -20', 'M-31 -46 H31']) { stroke(ctx, shape(d), INK, 8); ctx.setLineDash([5, 4]); stroke(ctx, shape(d), '#7b8296', 4.4); ctx.setLineDash([]); }
  if (locked) { part(ctx, oval(0, -46, 12), '#4c5163', { depth: 3 }); flat(ctx, shape('M-3 -50 h6 v4 l2 7 h-10 l2 -7 z'), INK); }
  part(ctx, shape('M-46 3 H46 L52 14 H-52 Z'), stone, { depth: 3 });
  CRESTS[gate.dungeon](ctx);
}

export function drawGate(ctx, gate, locked, t, scale) {
  ctx.save();
  ctx.translate(gate.px, gate.py + FOOT);
  ctx.globalAlpha = 0.35 + Math.sin(t * 2.2) * 0.12;
  glow(ctx, 0, -20, 92, `${gate.color}77`);
  ctx.globalAlpha = 1;
  drawSprite(ctx, bake(`portal-${gate.dungeon}-${locked}`, BOX, scale, c => paintGate(c, gate, locked)));
  ctx.restore();
}
