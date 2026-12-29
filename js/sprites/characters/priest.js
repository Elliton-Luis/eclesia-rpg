import { INK, part, flat, stroke, shape, oval, glow, limb } from '../engine/ink.js';
import { SKIN, GOLD, IRON, BONE, VOID, shoes, robe, cross, sleeve, hand, eyes, staffShaft, chain, prayingArms } from './clergy-parts.js';

const CASSOCK = '#393543', CAPE = '#28242f', STOLE = '#5a2f7a', BEARD = '#8b8791', EYE = '#ffd76a', HALO = 'rgba(255,180,60,0.75)';

function holyBook(ctx) {
  ctx.save();
  ctx.translate(-17, -19);
  ctx.rotate(-0.16);
  glow(ctx, 0, 0, 15, 'rgba(255,190,80,0.4)');
  part(ctx, shape('M-7.6 -9.4 h15 v19 h-15 z'), '#5b2027', { depth: 2.2 });
  flat(ctx, shape('M-7 7 h13.8 v2 h-13.8 z'), BONE);
  for (const [x, y] of [[-7.6, -9.4], [3.8, -9.4], [-7.6, 6], [3.8, 6]]) part(ctx, shape(`M${x} ${y} h3.6 v3.6 h-3.6 z`), GOLD, { depth: 0.8, line: 0.8 });
  cross(ctx, 0, -0.6, 11, '#ffe39a');
  ctx.restore();
}

function head(ctx) {
  part(ctx, shape('M-6 -46 Q-8 -61 4 -62 Q14 -61 14 -50 L13 -43 L4 -39 Z'), SKIN, { depth: 3 });
  part(ctx, shape('M13 -51 l4 4 l-3.4 1.6 z'), SKIN, { depth: 0.8 });
  // barba cerrada
  part(ctx, shape('M-7 -52 L-3 -48 L3 -46.4 L8 -47 L14 -46.6 L13 -40 L9.6 -35 L7 -37 L4 -32 L0.6 -36.6 L-4 -37 Z'), BEARD, { depth: 2.6 });
  stroke(ctx, shape('M5.6 -43.4 H11'), INK, 1.4);
  flat(ctx, shape('M-7 -61 H16 V-50.6 L6.6 -49 L-7 -51 Z'), VOID);
  eyes(ctx, -53, EYE, HALO);
  // chapéu de aba larga
  ctx.save();
  ctx.translate(-0.5, -4.6);
  part(ctx, shape('M-10 -58 Q-11 -72 1 -73.6 Q15 -74 15 -58 Z'), CAPE, { depth: 3.4 });
  part(ctx, shape('M-10.4 -62 Q2 -58.6 15.4 -62 L15.6 -57 Q2 -53.6 -10.4 -57 Z'), '#6e1420', { depth: 1.2 });
  part(ctx, shape('M-24 -57 Q-10 -62 -9 -59 Q3 -55 15 -59 Q22 -61 27 -55 Q15 -50.4 3 -51 Q-13 -51 -24 -57 Z'), CAPE, { depth: 2 });
  ctx.restore();
}

export const priest = {
  box: { left: 34, right: 34, top: 90, bottom: 5 },
  portrait: { y: 112, scale: 1.4 },
  paint(ctx, { bob, step, pray }) {
    shoes(ctx, step);
    ctx.save();
    ctx.translate(0, bob);
    robe(ctx, CASSOCK, { step, half: 15, hem: -7 });
    // botões da batina
    for (let y = -34; y < -9; y += 4.2) flat(ctx, oval(1 + step * (y + 34) * 0.05, y, 1), GOLD);
    part(ctx, shape('M-11.4 -28 Q0 -25 12 -28 L12 -23 Q0 -20 -11.4 -23 Z'), '#6e1420', { depth: 1.2 });
    // estola do exorcista
    part(ctx, shape(`M-7.6 -41 L-2.6 -41 L${-2.4 + step} -11 L${-5 + step} -13 L${-8 + step} -11 Z`), STOLE, { depth: 1.6 });
    part(ctx, shape(`M4.6 -41 L9.6 -41 L${10 + step} -11 L${7.4 + step} -13 L${4.6 + step} -11 Z`), STOLE, { depth: 1.6 });
    cross(ctx, -5.2 + step, -17.6, 6, '#e2bf6b');
    cross(ctx, 7.4 + step, -17.6, 6, '#e2bf6b');
    if (!pray) {
      sleeve(ctx, 1, CASSOCK, '#6e1420');
      sleeve(ctx, -1, CASSOCK, '#6e1420');
      chain(ctx, 'M-9 -26 Q-14 -8 -17 -13');
      holyBook(ctx);
      part(ctx, limb(-21, -13, -14, -12.4, 2.6), SKIN, { depth: 1 });
    }
    // murça curta e colarinho
    part(ctx, shape('M-9 -44 Q1 -48 11 -44 L18 -33 L13 -30 L10 -32.6 L6 -29 L1 -32 L-4 -29 L-9 -32.6 L-13 -29.6 L-17 -33 Z'), CAPE, { depth: 3 });
    flat(ctx, shape('M-1.6 -40.6 h6 v3.4 h-6 z'), '#d8d2c4');
    head(ctx);
    if (pray) prayingArms(ctx, CASSOCK, '#6e1420');
    ctx.restore();
  }
};

export const priestStaff = {
  box: { left: 20, right: 20, top: 66, bottom: 34 },
  tip: { x: 0, y: -44, color: 'rgba(255,200,90,1)' },
  paint(ctx) {
    staffShaft(ctx, '#54382a', -34);
    glow(ctx, 0, -44, 15, 'rgba(255,190,80,0.45)');
    part(ctx, shape('M-2.4 -32 L-2 -40.6 L-10 -40 L-13 -43.6 L-10 -47 L-2.4 -46.4 L-3 -55 L0 -60 L3 -55 L2.4 -46.4 L10 -47 L13 -43.6 L10 -40 L2 -40.6 L2.4 -32 Z'), '#8b93a8', { depth: 1.8 });
    part(ctx, oval(0, -43.6, 3), GOLD, { depth: 1 });
    // terço enrolado
    stroke(ctx, shape('M-2 -31 Q3 -29 2 -26 M-2 -27 Q3 -25 2 -22 M2 -30 Q9 -24 6 -15'), INK, 2.2);
    ctx.setLineDash([0.1, 2.2]);
    stroke(ctx, shape('M-2 -31 Q3 -29 2 -26 M-2 -27 Q3 -25 2 -22 M2 -30 Q9 -24 6 -15'), '#c8a25a', 1.8);
    ctx.setLineDash([]);
    cross(ctx, 6, -11.6, 7, INK);
    cross(ctx, 6, -11.6, 5.6, '#e2bf6b');
    part(ctx, shape('M-3 -34 h6 v4 h-6 z'), IRON, { depth: 1 });
    hand(ctx, 0, 0);
  }
};
