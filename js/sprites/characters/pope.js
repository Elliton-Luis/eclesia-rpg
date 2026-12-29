import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';
import { GOLD, IRON, VOID, shoes, robe, cross, sleeve, hand, eyes, staffShaft, prayingArms } from './clergy-parts.js';

const IVORY = '#a99d85', MANTLE = '#571020', LIGHT_GOLD = '#cfa24a', EYE = '#fff3b8', HALO = 'rgba(255,215,110,0.9)';

// Halo de metal: aro com raios em lâmina atrás da cabeça.
function sunHalo(ctx) {
  glow(ctx, 2, -58, 36, 'rgba(255,205,90,0.35)');
  for (let i = 0; i < 14; i++) {
    ctx.save();
    ctx.translate(2, -58);
    ctx.rotate(i / 14 * Math.PI * 2);
    const len = i % 2 ? 24 : 30;
    part(ctx, shape(`M-2.4 -18 L0 ${-len} L2.4 -18 Z`), GOLD, { depth: 1, line: 1 });
    ctx.restore();
  }
  stroke(ctx, oval(2, -58, 19), INK, 5.6);
  stroke(ctx, oval(2, -58, 19), GOLD, 3.4);
  stroke(ctx, oval(1.4, -58.6, 19), '#e8c777', 0.9);
}

function tiara(ctx) {
  part(ctx, shape('M-9 -57 Q-13 -78 2.4 -88 Q18 -78 14 -57 Q3 -54 -9 -57 Z'), IVORY, { depth: 3.6 });
  for (const [y, w] of [[-59, 12], [-68, 11.4], [-77, 8.6]]) {
    const x = 2.4;
    part(ctx, shape(`M${x - w} ${y + 3} L${x - w - 0.6} ${y - 4.6} L${x - w * 0.5} ${y - 1} L${x} ${y - 6} L${x + w * 0.5} ${y - 1} L${x + w + 0.6} ${y - 4.6} L${x + w} ${y + 3} Q${x} ${y + 6} ${x - w} ${y + 3} Z`), LIGHT_GOLD, { depth: 1.4 });
    flat(ctx, oval(x, y + 1.4, 1.4), '#a01c2c');
  }
  cross(ctx, 2.4, -91.4, 11, INK);
  cross(ctx, 2.4, -91.4, 8.6, '#e8c777');
}

function mask(ctx) {
  part(ctx, shape('M-7 -40 Q-12 -58 3 -60 Q16 -58 14 -42 L8 -36 Z'), '#d3c7ab', { depth: 2 });
  // máscara mortuária de ouro
  part(ctx, shape('M-4 -57 L14 -57 L14 -46 L10.6 -38 L6.6 -35.4 L1 -38 L-3.4 -46 Z'), LIGHT_GOLD, { depth: 2.8 });
  flat(ctx, shape('M-1.6 -54.4 L5 -51.8 L4.4 -48.6 L-0.4 -49.4 Z M13.6 -54.4 L8 -51.8 L8.6 -48.6 L12.6 -49.4 Z'), VOID);
  eyes(ctx, -51.4, EYE, HALO);
  stroke(ctx, shape('M6.6 -52 L7.4 -45.6 L5.6 -45 M3.6 -41.4 H10'), INK, 1.1);
  stroke(ctx, shape('M1 -48 L1.6 -41 M12 -48 L11.6 -43'), '#7a5a20', 0.9);
}

export const pope = {
  box: { left: 40, right: 40, top: 106, bottom: 5 },
  portrait: { y: 102, scale: 1 },
  paint(ctx, { bob, step, pray }) {
    const s = step * 2;
    shoes(ctx, step, '#6b1222');
    ctx.save();
    ctx.translate(0, bob);
    sunHalo(ctx);
    // manto por trás
    part(ctx, shape(`M-11 -44 Q-19 -26 ${-24 + s} -7 L${-19 + s} -9 L${-15 + s} -3 L-10 -8 L12 -8 L${16 + s} -3 L${20 + s} -9 L${25 + s} -7 Q20 -26 13 -44 Z`), MANTLE, { depth: 4 });
    robe(ctx, IVORY, { step, half: 14, hem: -7 });
    stroke(ctx, shape(`M${-7 + s} -8 L-5 -24 M${9 + s} -8 L7 -24`), '#85795f', 1.1);
    part(ctx, shape(`M-3 -30 h9 L${7 + s} -8 L${2 + s} -4.6 L${-3.6 + s} -8 Z`), LIGHT_GOLD, { depth: 1.8 });
    cross(ctx, 1.6 + s * 0.6, -16, 12, MANTLE);
    part(ctx, shape('M-11.4 -28 Q0 -25 12.4 -28 L12.4 -24 Q0 -21 -11.4 -24 Z'), MANTLE, { depth: 1 });
    if (!pray) {
      sleeve(ctx, 1, IVORY, LIGHT_GOLD);
      sleeve(ctx, -1, IVORY, LIGHT_GOLD);
      // chama sagrada na palma
      glow(ctx, -16, -28, 14, 'rgba(255,215,110,0.7)');
      hand(ctx, -15, -20, '#8d8577');
      flat(ctx, shape('M-16 -39 Q-9 -31 -12 -26 Q-16 -22 -20 -26 Q-22 -31 -16 -39 Z'), '#ffd765');
      flat(ctx, shape('M-16 -33 Q-12.6 -29 -14.4 -26 Q-16 -24.4 -17.8 -26 Q-19 -29 -16 -33 Z'), '#fffbe6');
    }
    // murça com pálio
    part(ctx, shape('M-10 -45 Q2 -48 13 -45 L20 -35 L17 -29 Q2 -23 -14 -29 L-17 -35 Z'), MANTLE, { depth: 3 });
    part(ctx, shape('M-10 -43 Q2 -32 13 -43 L15.6 -39 Q7 -30.6 5 -29 L4.6 -16 L-0.6 -16 L-1 -29 Q-5 -31 -12.6 -39 Z'), '#cfc6b0', { depth: 1.4 });
    for (const [x, y] of [[-7, -36.4], [2, -31], [10.4, -36.4], [2, -21]]) cross(ctx, x, y, 5, INK);
    mask(ctx);
    tiara(ctx);
    if (pray) prayingArms(ctx, IVORY, LIGHT_GOLD, '#8d8577');
    ctx.restore();
  }
};

export const popeStaff = {
  box: { left: 22, right: 22, top: 76, bottom: 34 },
  tip: { x: 0, y: -50, color: 'rgba(255,225,130,1)' },
  paint(ctx) {
    staffShaft(ctx, '#7a6030', -36);
    glow(ctx, 0, -50, 17, 'rgba(255,215,110,0.5)');
    // férula: a cruz de três braços do Papa
    part(ctx, shape('M-2 -34 L-1.8 -40 L-13 -39.6 L-14.6 -42 L-13 -44.4 L-1.8 -44 V-48 L-10 -47.6 L-11.4 -50 L-10 -52.4 L-1.8 -52 V-56 L-7 -55.6 L-8.4 -58 L-7 -60.4 L-1.8 -60 L-2.4 -65 L0 -70 L2.4 -65 L1.8 -60 L7 -60.4 L8.4 -58 L7 -55.6 L1.8 -56 V-52 L10 -52.4 L11.4 -50 L10 -47.6 L1.8 -48 V-44 L13 -44.4 L14.6 -42 L13 -39.6 L1.8 -40 L2 -34 Z'), LIGHT_GOLD, { depth: 1.4 });
    flat(ctx, oval(0, -50, 1.7), '#fffbe6');
    part(ctx, shape('M-4 -37 h8 l-1.6 6 h-4.8 z'), IRON, { depth: 1.2 });
    hand(ctx, 0, 0, '#8d8577');
  }
};
