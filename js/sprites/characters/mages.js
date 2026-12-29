import { INK, part, flat, stroke, shape, oval, limb, glow } from '../engine/ink.js';
import { SKIN, GOLD, BONE, VOID, shoes, robe, sleeve, hand, eyes, cross } from './clergy-parts.js';

const flame = (x, y, k) => shape(`M${x} ${y - 20 * k} Q${x + 3 * k} ${y - 12 * k} ${x + 7 * k} ${y - 10 * k} Q${x + 10 * k} ${y - 2 * k} ${x + 5 * k} ${y + 4 * k} Q${x} ${y + 7 * k} ${x - 5 * k} ${y + 4 * k} Q${x - 10 * k} ${y - 3 * k} ${x - 5 * k} ${y - 9 * k} Q${x - 3 * k} ${y - 13 * k} ${x} ${y - 20 * k} Z`);

const HOOD_OPENING = 'M-5 -40 Q-8 -59 5 -62 Q18 -59 14.6 -41 Q9 -36 4 -36 Q-1 -36 -5 -40 Z';

/* ---------- Elemental: mago velho de barba, com capuz e manto queimado ---------- */
const NAVY = '#24346a', DEEP = '#18224a', BLUE = '#5f8cff', ICE = '#d6e6ff', EMBER = '#ff8a3c';

export const elementalist = {
  box: { left: 32, right: 30, top: 104, bottom: 5 },
  portrait: { y: 104, scale: 1.16 },
  paint(ctx, { bob, step }) {
    shoes(ctx, step);
    ctx.save();
    ctx.translate(0, bob);
    robe(ctx, NAVY, { step, half: 15, hem: -7 });
    // a barra ainda queima
    glow(ctx, step * 2, -9, 20, 'rgba(255,110,30,0.4)');
    stroke(ctx, shape(`M${-13 + step * 2} -9 l3 -6 l2 4 l3 -8 l3 6 l3 -5 l3 6 l3 -7 l3 5 l2 -3`), INK, 4);
    stroke(ctx, shape(`M${-13 + step * 2} -9 l3 -6 l2 4 l3 -8 l3 6 l3 -5 l3 6 l3 -7 l3 5 l2 -3`), EMBER, 1.8);
    part(ctx, shape('M-3 -42 H5 L7 -17 L1 -12 L-5 -17 Z'), DEEP, { depth: 1.8 });
    flat(ctx, flame(1, -26, 0.5), EMBER);
    flat(ctx, flame(1, -25, 0.26), '#ffe2a8');
    part(ctx, shape('M-11 -25 Q0 -22 11.6 -25 L11.6 -21.6 Q0 -18.6 -11 -21.6 Z'), GOLD, { depth: 1 });
    sleeve(ctx, 1, NAVY, GOLD);
    sleeve(ctx, -1, NAVY, GOLD);
    hand(ctx, -15, -20);
    glow(ctx, -15, -25, 9, 'rgba(255,130,40,0.7)');
    flat(ctx, flame(-15, -25, 0.36), EMBER);
    // capuz de ponta caída: a brasa da ponta nunca apaga
    glow(ctx, -21, -90, 15, 'rgba(70,120,255,0.7)');
    part(ctx, shape('M-14 -36 Q-18 -58 -8 -69 Q-5 -81 -23 -86 Q2 -96 14 -76 Q22 -61 17 -38 Q8 -31 1 -33 Q-6 -31 -14 -36 Z'), NAVY, { depth: 4 });
    stroke(ctx, shape('M-7 -68 Q0 -74 8 -73'), INK, 1.4);
    part(ctx, flame(-22, -86, 0.5), '#3558c8', { depth: 1.2 });
    flat(ctx, flame(-22, -85, 0.28), ICE);
    stroke(ctx, shape(HOOD_OPENING), INK, 5);
    stroke(ctx, shape(HOOD_OPENING), GOLD, 2.4);
    flat(ctx, shape(HOOD_OPENING), VOID);
    part(ctx, shape('M-3.6 -50 L13.4 -50 L12.6 -41 L4 -37 L-3 -41 Z'), SKIN, { depth: 2, line: 1 });
    flat(ctx, shape('M-4.4 -58 H14 L13.8 -48.6 L6 -47 L-4.4 -48.6 Z'), VOID);
    eyes(ctx, -51, ICE, 'rgba(90,140,255,0.85)');
    part(ctx, shape('M-4 -45 L1 -42.6 L5.4 -44.4 L9.6 -42.6 L14 -45 L13 -32 L9 -26 L7 -18 L2 -24 L-3 -32 Z'), '#c3c6d4', { depth: 3 });
    stroke(ctx, shape('M2 -37 L4 -28 M8.4 -37 L7.4 -27'), INK, 1);
    ctx.restore();
  }
};

export const fireOrb = {
  box: { left: 24, right: 24, top: 34, bottom: 22 },
  tip: { x: 0, y: 0, color: 'rgba(255,130,40,1)' },
  paint(ctx) {
    glow(ctx, 0, -2, 21, 'rgba(255,120,30,0.65)');
    part(ctx, flame(0, 1, 1.1), '#a83a16', { depth: 3 });
    flat(ctx, flame(0, 2, 0.8), EMBER);
    flat(ctx, flame(0, 3, 0.46), '#ffe2a8');
    stroke(ctx, oval(0, 1, 13, 4.4, -0.35), INK, 4.2);
    stroke(ctx, oval(0, 1, 13, 4.4, -0.35), GOLD, 2.2);
  }
};

/* ---------- Psíquico: manto vermelho, máscara com o olho da mente, flutua ---------- */
const CRIMSON = '#6a1a26', WINE = '#40121f', VIOLET = '#c88cff', VIOLET_HALO = 'rgba(160,80,255,0.75)';

export const psychic = {
  box: { left: 40, right: 36, top: 88, bottom: 6 },
  portrait: { y: 106, scale: 1.2 },
  paint(ctx, { bob, step }) {
    ctx.translate(0, -5 + bob);
    glow(ctx, 0, -1, 18, 'rgba(150,70,255,0.4)');
    // sem pés: o manto se desfaz antes de tocar o chão
    part(ctx, shape(`M-9 -30 Q-17 -14 ${-15 - step * 3} 2 L-9 -5 L${-5 - step * 2} 4 L0 -5 L${5 - step * 2} 5 L8 -5 L${15 - step * 3} 1 Q16 -14 11 -30 Z`), WINE, { depth: 3 });
    robe(ctx, CRIMSON, { step: 0, half: 14, hem: -13 });
    part(ctx, shape('M-4 -42 H6 L4 -10 L1 -6 L-2 -10 Z'), WINE, { depth: 1.8 });
    stroke(ctx, shape('M1 -32 V-14 M-2 -28 H4 M-1.4 -20 H3.4'), GOLD, 1.6);
    part(ctx, shape('M-11 -26 Q0 -23 11.6 -26 L11.6 -22.6 Q0 -19.6 -11 -22.6 Z'), GOLD, { depth: 1 });
    sleeve(ctx, 1, CRIMSON, GOLD);
    sleeve(ctx, -1, CRIMSON, GOLD);
    hand(ctx, -16, -21);
    // estilhaços que a mente dele sustenta
    for (const [x, y, s, a] of [[-26, -34, 7, 0.3], [-24, -52, 5, -0.4], [24, -52, 6, 0.5]]) {
      ctx.save();
      ctx.translate(x, y - step * 2);
      ctx.rotate(a);
      glow(ctx, 0, 0, s * 1.7, VIOLET_HALO);
      part(ctx, shape(`M0 ${-s} L${s * 0.5} 0 L0 ${s} L${-s * 0.5} 0 Z`), '#5a3a92', { depth: 1.2 });
      ctx.restore();
    }
    part(ctx, shape('M-14 -36 L-15 -50 L-7 -44 Q1 -40 9 -44 L17 -50 L16 -36 Q8 -32 1 -34 Q-6 -32 -14 -36 Z'), WINE, { depth: 2.4 });
    // astrolábio que gira atrás do capuz
    stroke(ctx, oval(4, -55, 24, 24), INK, 4.6);
    stroke(ctx, oval(4, -55, 24, 24), GOLD, 2.2);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + step * 0.05;
      flat(ctx, oval(4 + Math.cos(a) * 24, -55 + Math.sin(a) * 24, 2.4), GOLD);
    }
    part(ctx, shape('M-14 -36 Q-18 -71 4 -73 Q25 -70 18 -37 Q8 -31 1 -33 Q-6 -31 -14 -36 Z'), CRIMSON, { depth: 4 });
    stroke(ctx, shape(HOOD_OPENING), INK, 5);
    flat(ctx, shape(HOOD_OPENING), VOID);
    // máscara sem boca: só o olho da mente enxerga
    part(ctx, shape('M-3.4 -57 Q5 -61 13.8 -57 L13.2 -46 Q10 -39 5.4 -37 Q0.6 -39 -2.8 -46 Z'), '#d5cab2', { depth: 2.4 });
    stroke(ctx, shape('M11 -57 L9.4 -53.6 M2 -42 L4 -44'), INK, 1);
    glow(ctx, 5.4, -50, 12, VIOLET_HALO);
    part(ctx, shape('M-2 -50 Q5.4 -57 12.6 -50 Q5.4 -43 -2 -50 Z'), GOLD, { depth: 1 });
    flat(ctx, shape('M0 -50 Q5.4 -54.6 10.8 -50 Q5.4 -45.4 0 -50 Z'), '#f0dcff');
    flat(ctx, oval(5.6, -50, 1.8, 2.8), '#5b1fa8');
  }
};

export const psychicOrb = {
  box: { left: 24, right: 24, top: 24, bottom: 24 },
  tip: { x: 0, y: 0, color: 'rgba(170,90,255,1)' },
  paint(ctx) {
    glow(ctx, 0, 0, 21, VIOLET_HALO);
    part(ctx, oval(0, 0, 8.6), '#5b2f9e', { depth: 3 });
    flat(ctx, shape('M-6 0 Q0 -5.6 6 0 Q0 5.6 -6 0 Z'), VIOLET);
    flat(ctx, oval(0, 0, 1.6, 3.6), INK);
    for (const a of [-0.5, 0.7]) { stroke(ctx, oval(0, 0, 15, 4.6, a), INK, 3.6); stroke(ctx, oval(0, 0, 15, 4.6, a), GOLD, 1.7); }
  }
};

/* ---------- Abençoador: peregrino de verde, chapéu alto e livro de luz ---------- */
const GREEN = '#1f4a36', PINE = '#15342a', LINEN = '#b9b49c', LIGHT = '#bfe8ff', LIGHT_HALO = 'rgba(110,200,255,0.7)';

export const blesser = {
  box: { left: 34, right: 34, top: 104, bottom: 5 },
  portrait: { y: 104, scale: 1.16 },
  paint(ctx, { bob, step }) {
    shoes(ctx, step);
    ctx.save();
    ctx.translate(0, bob);
    robe(ctx, LINEN, { step, half: 15, hem: -7 });
    robe(ctx, GREEN, { step, half: 15, hem: -13 });
    part(ctx, shape('M-6 -42 L-1 -42 L-1 -13 L-3.6 -10 L-7 -13 Z'), LINEN, { depth: 1.2 });
    part(ctx, shape('M3 -42 L8 -42 L9 -13 L6 -10 L3 -13 Z'), LINEN, { depth: 1.2 });
    cross(ctx, -3.9, -17, 6, '#2f6fa8');
    cross(ctx, 6, -17, 6, '#2f6fa8');
    part(ctx, shape('M-11 -27 Q0 -24 11.6 -27 L11.6 -23.4 Q0 -20.4 -11 -23.4 Z'), '#3f2a24', { depth: 1 });
    // cantil e concha de peregrino
    part(ctx, oval(-9, -17, 4, 5), '#6b4a34', { depth: 1.6 });
    sleeve(ctx, 1, GREEN, LINEN);
    sleeve(ctx, -1, GREEN, LINEN);
    hand(ctx, -15, -20);
    part(ctx, shape('M-14 -38 Q-10 -46 1 -45 Q12 -46 16 -37 L10 -31 L1 -34 L-8 -31 Z'), PINE, { depth: 2.4 });
    part(ctx, shape('M-6 -44 Q-8 -61 4 -62 Q15 -61 14 -50 Q13 -41 6 -38 Q-1 -38 -6 -44 Z'), SKIN, { depth: 3 });
    flat(ctx, shape('M-6 -52 L-7 -64 L16 -64 L15 -52.4 L4 -50.6 Z'), VOID);
    eyes(ctx, -53.4, LIGHT, LIGHT_HALO);
    part(ctx, shape('M-8 -52 L-3 -46.6 L3 -45.6 L14 -47 L13 -38 L8 -32 L3 -29 L-2 -34 L-6 -39 Z'), '#8b8274', { depth: 2.4 });
    stroke(ctx, shape('M5.4 -43 H10.4'), INK, 1.2);
    part(ctx, shape('M-5 -62 L-1 -88 Q4 -92 12 -88 L15 -62 Z'), GREEN, { depth: 3.6 });
    part(ctx, shape('M-5.6 -66 L15.6 -66 L15.4 -60 L-6 -60 Z'), LINEN, { depth: 1.2 });
    part(ctx, shape('M-21 -57 Q4 -69 29 -57 Q17 -54 4 -56 Q-10 -54 -21 -57 Z'), GREEN, { depth: 2.2 });
    part(ctx, shape('M1 -63 q4 -8 8 0 q-4 4.4 -8 0 z'), BONE, { depth: 1 });
    ctx.restore();
  }
};

export const lightBook = {
  box: { left: 26, right: 26, top: 30, bottom: 18 },
  tip: { x: 0, y: -8, color: 'rgba(120,205,255,1)' },
  paint(ctx) {
    glow(ctx, 0, -9, 20, LIGHT_HALO);
    part(ctx, shape('M-18 -10 L0 -5 L18 -10 L18 6 L0 11 L-18 6 Z'), '#2a4a78', { depth: 2.4 });
    part(ctx, shape('M-16 -13 Q-7 -14 0 -7 L0 7 Q-7 1 -16 3 Z'), '#d8d2ba', { depth: 1.6 });
    part(ctx, shape('M16 -13 Q7 -14 0 -7 L0 7 Q7 1 16 3 Z'), '#d8d2ba', { depth: 1.6 });
    stroke(ctx, shape('M-13 -9 q5 -0.6 9 3 M-13 -5 q5 -0.6 9 3 M13 -9 q-5 -0.6 -9 3 M13 -5 q-5 -0.6 -9 3'), '#5a6a86', 1);
    cross(ctx, 0, -19, 15, INK);
    cross(ctx, 0, -19, 12, LIGHT);
    part(ctx, limb(-2, 10, 3, 10, 3.2), SKIN, { depth: 1 });
  }
};
