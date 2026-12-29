import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';
import { SKIN, GOLD, BONE, VOID, shoes, robe, cross, sleeve, hand, eyes, staffShaft, chain, prayingArms } from './clergy-parts.js';

const COPE = '#571222', ALB = '#a99c82', BEARD = '#c3beb8', EYE = '#ff8a4a', HALO = 'rgba(255,80,30,0.75)';

function reliquary(ctx, sway) {
  const x = -17 + sway * 3, y = -10;
  chain(ctx, `M-15 -22 L${x} ${y - 8}`);
  glow(ctx, x, y, 12, 'rgba(255,90,40,0.5)');
  part(ctx, shape(`M${x - 6} ${y - 1} Q${x - 6} ${y - 8} ${x} ${y - 8} Q${x + 6} ${y - 8} ${x + 6} ${y - 1} L${x + 3} ${y + 2} V${y + 5} H${x - 3} V${y + 2} Z`), BONE, { depth: 2 });
  flat(ctx, oval(x - 2.4, y - 1.4, 1.7, 2), INK);
  flat(ctx, oval(x + 2.8, y - 1.4, 1.7, 2), INK);
  flat(ctx, oval(x - 2.2, y - 1.2, 0.8), EYE);
  flat(ctx, oval(x + 3, y - 1.2, 0.8), EYE);
  part(ctx, shape(`M${x - 6} ${y - 5} L${x - 5} ${y - 9.6} L${x - 2} ${y - 7} L${x} ${y - 11} L${x + 2} ${y - 7} L${x + 5} ${y - 9.6} L${x + 6} ${y - 5} Z`), GOLD, { depth: 1 });
}

function mitre(ctx) {
  // fitas da mitra
  part(ctx, shape('M-8 -60 L-14 -42 L-10 -40 L-8 -44 L-5 -58 Z'), COPE, { depth: 1.4 });
  part(ctx, shape('M-9.6 -57 Q-14 -72 1 -90 Q18 -72 14.6 -57 Q3 -53 -9.6 -57 Z'), COPE, { depth: 4 });
  part(ctx, shape('M0.4 -88 L3.8 -88 L5.4 -57 L0.4 -56.6 Z'), GOLD, { depth: 1, line: 0.8 });
  part(ctx, shape('M-10.4 -63 Q3 -59 15.2 -63 L15 -56 Q3 -52 -10 -56 Z'), GOLD, { depth: 1.6 });
  for (const x of [-6, 11.4]) flat(ctx, oval(x, -59.4, 1.3), '#6e1420');
  flat(ctx, shape('M2.6 -62.4 l2.2 3.4 l-2.2 3.4 l-2.2 -3.4 z'), '#ff5a3a');
  stroke(ctx, shape('M-7 -67 Q-6 -76 -0.6 -82 M11.6 -67 Q11 -76 6 -82'), GOLD, 1.1);
}

function head(ctx) {
  part(ctx, shape('M-6 -46 Q-8 -61 4 -61 Q14 -60 13.6 -50 L12 -42 L3 -39 Z'), SKIN, { depth: 3 });
  // barba longa em pontas
  part(ctx, shape('M-7 -53 L-3 -48.6 L3 -47 L8 -47.6 L14 -47 L14 -38 L10.6 -31 L8.4 -34 L5 -23 L1.4 -31 L-2.4 -28 L-4 -36 L-8 -40 Z'), BEARD, { depth: 3 });
  stroke(ctx, shape('M2 -40 L4.6 -30 M9.6 -40 L8.4 -35'), '#8c8590', 1);
  stroke(ctx, shape('M5.4 -44 H11'), INK, 1.4);
  flat(ctx, shape('M-7 -60 H15 V-51.4 L7 -49.6 L-7 -52 Z'), VOID);
  eyes(ctx, -52.6, EYE, HALO);
  mitre(ctx);
}

export const bishop = {
  box: { left: 36, right: 34, top: 100, bottom: 5 },
  portrait: { y: 104, scale: 1.08 },
  paint(ctx, { bob, step, pray }) {
    const s = step * 2;
    shoes(ctx, step, '#4a1220');
    ctx.save();
    ctx.translate(0, bob);
    robe(ctx, ALB, { step, half: 13, hem: -7 });
    stroke(ctx, shape(`M${-4 + s} -9 L-2 -26 M${6 + s} -9 L5 -26`), '#756a5a', 1.1);
    // pluvial aberto na frente, com barras douradas
    part(ctx, shape(`M-8 -44 L1 -38 L-3 -24 L${-6 + s} -8 L${-9 + s} -4 L${-13 + s} -8 L${-17 + s} -3 L${-21 + s} -8 Q-15 -28 -13 -40 Z`), COPE, { depth: 4 });
    part(ctx, shape(`M10 -44 L2 -38 L7 -24 L${10 + s} -8 L${13 + s} -4 L${16 + s} -8 L${19 + s} -3 L${22 + s} -8 Q17 -28 15 -40 Z`), COPE, { depth: 4 });
    part(ctx, shape(`M-5 -42 L1.4 -38 L-1.6 -24 L${-4.6 + s} -7 L${-8.4 + s} -5 L-5.6 -25 Z`), GOLD, { depth: 1.4 });
    part(ctx, shape(`M8 -42 L2 -38 L5.6 -24 L${8.6 + s} -7 L${12.4 + s} -5 L9.4 -25 Z`), GOLD, { depth: 1.4 });
    cross(ctx, -5.4 + s * 0.6, -14, 5, COPE);
    cross(ctx, 9 + s * 0.6, -14, 5, COPE);
    if (!pray) {
      sleeve(ctx, 1, COPE, GOLD);
      sleeve(ctx, -1, COPE, GOLD);
      reliquary(ctx, step);
      hand(ctx, -15, -22, '#7c1a2a');
    }
    // gola alta e firmal
    part(ctx, shape('M-15 -40 L-12 -50 L-5 -44 Q2 -41 9 -44 L15 -50 L18 -39 Q9 -33 2 -35 Q-7 -33 -15 -40 Z'), '#551020', { depth: 2.6 });
    stroke(ctx, shape('M-12 -49 L-5 -43 M15 -49 L9 -43'), GOLD, 1.3);
    head(ctx);
    if (pray) prayingArms(ctx, COPE, GOLD, '#7c1a2a');
    ctx.restore();
  }
};

export const bishopStaff = {
  box: { left: 20, right: 24, top: 72, bottom: 34 },
  tip: { x: 3, y: -47, color: 'rgba(255,110,50,1)' },
  paint(ctx) {
    staffShaft(ctx, '#3a2a30', -34);
    glow(ctx, 3, -47, 15, 'rgba(255,90,40,0.45)');
    // voluta com espinhos
    const curl = shape('M0 -34 Q-5 -44 -5.6 -51 Q-4 -62 5 -61.6 Q14 -60 13.4 -50 Q12 -41 4 -41.6 Q-1.4 -43 0.4 -48.4');
    for (const d of ['M-5 -54 l-6 -4 l7.6 -1 z', 'M1 -61 l0 -7 l5 6 z', 'M11 -57.6 l6 -4 l-3 7.6 z', 'M13 -47 l6.6 1.6 l-7.6 3 z']) part(ctx, shape(d), GOLD, { depth: 0.8, line: 1.2 });
    stroke(ctx, curl, INK, 6);
    stroke(ctx, curl, GOLD, 3.6);
    stroke(ctx, curl, '#e6c479', 1.1);
    part(ctx, shape('M4 -52.6 l3.8 4.4 l-3.8 4.6 l-3.8 -4.6 z'), '#d8321f', { depth: 1.2 });
    part(ctx, shape('M-4 -36 h8 l-1.4 5.6 h-5.2 z'), GOLD, { depth: 1.2 });
    hand(ctx, 0, 0, '#7c1a2a');
  }
};
