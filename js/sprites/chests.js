import { bake, drawSprite } from './engine/bake.js';
import { INK, part, flat, stroke, shape, oval, glow } from './engine/ink.js';
import { CHEST_TIERS } from '../data/chests.js';

const BOX = { left: 34, right: 34, top: 58, bottom: 10 };
const FOOT = 12;
const LOOKS = {
  comum: { wood: '#7a4a26', dark: '#4b2c18', metal: '#7d8496' },
  raro: { wood: '#2f4a78', dark: '#1c2c4c', metal: '#d8a63c' },
  maldito: { wood: '#2c2036', dark: '#170f20', metal: '#6d2540' }
};
const LINKS = 'M-24 -28 L22 0 M24 -28 L-22 0';

function paintChest(ctx, tier, state) {
  const { wood, dark, metal } = LOOKS[tier], { color } = CHEST_TIERS[tier], open = state === 'aberto';
  if (open) {
    part(ctx, shape('M-24 -20 L-22 -46 Q0 -54 22 -46 L24 -20 Z'), dark, { depth: 3 });
    for (const x of [-16, 11]) part(ctx, shape(`M${x} -20 v-29 h5 v29 z`), metal, { depth: 1 });
    flat(ctx, shape('M-24 -22 H24 V-14 H-24 Z'), '#0b0710');
  } else {
    part(ctx, shape('M-25 -19 Q-25 -39 0 -39 Q25 -39 25 -19 Z'), wood, { depth: 4 });
    for (const x of [-18, 13]) part(ctx, shape(`M${x} -19 v-17 h5 v17 z`), metal, { depth: 1 });
  }
  part(ctx, shape('M-24 -20 H24 L22 3 H-22 Z'), wood, { depth: 4 });
  stroke(ctx, shape('M-23 -9 H23'), INK, 1.2);
  for (const x of [-18, 13]) part(ctx, shape(`M${x} -20 h5 v23 h-5 z`), metal, { depth: 1 });
  part(ctx, shape('M-26 -22 H26 V-17 H-26 Z'), metal, { depth: 1.4 });
  if (tier === 'maldito') {
    // espinhos de pedra negra que saem da madeira
    for (const [x, s] of [[-24, -1], [24, 1]]) part(ctx, shape(`M${x} -2 L${x + s * 8} -14 L${x} -13 Z`), '#3a2a55', { depth: 1 });
  }
  if (!open) {
    part(ctx, oval(0, -17, 6.4, 7), metal, { depth: 1.6 });
    flat(ctx, tier === 'maldito' ? shape('M-4 -17 Q0 -22 4 -17 Q0 -12 -4 -17 Z') : shape('M-1.8 -20 h3.6 l1 7 h-5.6 z'), tier === 'comum' ? INK : color);
  }
  if (state === 'preso') {
    stroke(ctx, shape(LINKS), INK, 6);
    ctx.setLineDash([4, 3]);
    stroke(ctx, shape(LINKS), '#59516b', 3);
    ctx.setLineDash([]);
  }
}

export function drawChest(ctx, chest, locked, t, scale) {
  const state = chest.eventDone ? 'aberto' : locked ? 'preso' : 'fechado', { color } = CHEST_TIERS[chest.tier];
  ctx.save();
  ctx.translate(chest.px, chest.py + FOOT);
  ctx.globalAlpha = 0.25;
  flat(ctx, oval(0, 2, 28, 7), '#000');
  if (state === 'fechado') {
    ctx.globalAlpha = 0.35 + Math.sin(t * 2.4) * 0.15;
    glow(ctx, 0, -18, 52, color);
  }
  ctx.globalAlpha = 1;
  drawSprite(ctx, bake(`bau-${chest.tier}-${state}`, BOX, scale, c => paintChest(c, chest.tier, state)));
  ctx.restore();
}
