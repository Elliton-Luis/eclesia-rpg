import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';
import { SKIN, GOLD, IRON, BONE, VOID, shoes, robe, cross, sleeve, hand, eyes, staffShaft, chain, prayingArms } from './clergy-parts.js';

const TEAL = '#1a4146', HOOD = '#14323a', ALB = '#7f8a86', FLAME = '#8ff5e0', HALO = 'rgba(70,235,210,0.75)';

function censer(ctx, sway) {
  const x = -17 + sway * 4, y = -9;
  chain(ctx, `M-15 -21 L${x - 2.6} ${y - 5} M-15 -21 L${x + 2.6} ${y - 5}`);
  glow(ctx, x, y, 11, 'rgba(70,235,210,0.5)');
  part(ctx, shape(`M${x - 5} ${y - 2} Q${x - 4} ${y - 8} ${x} ${y - 10} Q${x + 4} ${y - 8} ${x + 5} ${y - 2} Z`), GOLD, { depth: 1.6 });
  part(ctx, shape(`M${x - 5.6} ${y - 2} h11.2 q-1 7 -5.6 7 q-4.6 0 -5.6 -7 z`), GOLD, { depth: 1.8 });
  flat(ctx, shape(`M${x - 2.6} ${y - 6} l1.2 0 v3 h-1.6 z M${x + 0.6} ${y - 6.6} h1.4 l0.6 3.6 h-2 z`), FLAME);
}

function head(ctx) {
  part(ctx, shape('M-5 -44 Q-7 -61 4 -62 Q14 -61 14 -50 Q13 -41 6 -39 Q-1 -39 -5 -44 Z'), SKIN, { depth: 3 });
  stroke(ctx, shape('M4 -43 L9 -43.4'), INK, 1.2);
  // a sombra do capuz cobre metade do rosto
  flat(ctx, shape('M-6 -45 L-7 -64 L16 -64 L15 -49.5 L8.6 -46.8 L6.6 -49 L4 -46.6 Z'), VOID);
  eyes(ctx, -52.5, FLAME, HALO);
  part(ctx, shape('M-10 -38 Q-16 -52 -10 -62 Q-14 -66 -20 -66 Q-8 -74 5 -70 Q18 -66 17 -52 L15 -46 Q14 -58 5 -60 Q-4 -59 -4 -48 Q-4 -41 2 -37 Q-4 -34 -10 -38 Z'), HOOD, { depth: 3.4 });
  stroke(ctx, shape('M15.4 -48 Q14.6 -59 5 -61 Q-5 -60 -5 -48 Q-5 -42 0 -38'), GOLD, 1.2);
}

export const deacon = {
  box: { left: 34, right: 30, top: 80, bottom: 5 },
  portrait: { y: 112, scale: 1.45 },
  paint(ctx, { bob, step, pray }) {
    shoes(ctx, step);
    ctx.save();
    ctx.translate(0, bob);
    robe(ctx, ALB, { step, half: 14, hem: -7 });
    robe(ctx, TEAL, { step, half: 14, hem: -17 });
    stroke(ctx, shape(`M${-13 + step * 1.6} -20 Q0 -16.6 ${13.4 + step * 1.6} -20`), GOLD, 1.4);
    // estola na diagonal, como usa o diácono
    part(ctx, shape('M-9 -42 L-3 -43 L12 -19 L10 -8 L5 -9 L6 -18 Z'), BONE, { depth: 1.6 });
    cross(ctx, -1.8, -36, 6, '#6e1420');
    cross(ctx, 8.4, -14, 6, '#6e1420');
    part(ctx, shape('M-11 -27 Q0 -24 11.6 -27 L11.6 -24 Q0 -21 -11 -24 Z'), '#3f2a24', { depth: 1 });
    if (!pray) {
      sleeve(ctx, 1, TEAL, GOLD);
      sleeve(ctx, -1, TEAL, GOLD);
      censer(ctx, step);
      hand(ctx, -15, -21);
    }
    part(ctx, shape('M-13 -39 Q-10 -46 1 -45 Q12 -46 15 -38 Q9 -32 1 -34 Q-7 -32 -13 -39 Z'), HOOD, { depth: 2.4 });
    head(ctx);
    if (pray) prayingArms(ctx, TEAL, GOLD);
    ctx.restore();
  }
};

export const deaconStaff = {
  box: { left: 16, right: 20, top: 62, bottom: 34 },
  tip: { x: 8, y: -36, color: 'rgba(90,245,220,1)' },
  paint(ctx) {
    staffShaft(ctx, '#4a3a34', -42);
    // gancho de ferro e lanterna
    stroke(ctx, shape('M0 -40 Q0 -54 8 -53 Q12 -52 9 -47'), INK, 4.6);
    stroke(ctx, shape('M0 -40 Q0 -54 8 -53 Q12 -52 9 -47'), '#7b8296', 2.4);
    glow(ctx, 8, -36, 13, 'rgba(70,235,210,0.6)');
    part(ctx, shape('M2.6 -42 L8 -47.4 L13.4 -42 Z'), IRON, { depth: 1.2 });
    flat(ctx, shape('M3.6 -42 h8.8 v11 h-8.8 z'), '#123c40');
    flat(ctx, shape('M8 -41 Q12 -36 10.4 -33 Q8 -30.6 5.6 -33 Q4.6 -36.6 8 -41 Z'), FLAME);
    flat(ctx, shape('M8 -37 Q9.6 -34.6 8 -32.6 Q6.4 -34.6 8 -37 Z'), '#ffffff');
    stroke(ctx, shape('M3.6 -42 V-31 M12.4 -42 V-31 M8 -42 V-39'), INK, 1.3);
    part(ctx, shape('M2.4 -31.4 h11.2 l-1.6 3.4 h-8 z'), IRON, { depth: 1 });
    hand(ctx, 0, 0);
    flat(ctx, oval(0, 26, 0.1), INK);
  }
};
