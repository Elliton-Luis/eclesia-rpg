import { INK, part, flat, stroke, shape, oval, limb, glow } from '../engine/ink.js';
import { GOLD, IRON, BONE, VOID, cross, chain } from '../characters/clergy-parts.js';

const WOOD = '#543a2a', STRAW = '#a3854a', STEEL = '#626a7c';

// O que cada um usa na cabeça. Referência: rosto entre y -62 e -39, virado para a direita.
export const HEADGEAR = {
  hood(ctx, c) {
    part(ctx, shape('M-9 -38 Q-15 -52 -9 -62 Q-13 -66 -18 -65 Q-7 -73 5 -70 Q17 -66 16.6 -52 L15 -46 Q14 -58 5 -60 Q-4 -59 -4 -48 Q-4 -41 2 -37 Q-4 -34 -9 -38 Z'), c, { depth: 3 });
  },
  darkHood(ctx, c) {
    flat(ctx, shape('M-6 -38 L-7 -62 L16 -62 L15 -40 Z'), VOID);
    HEADGEAR.hood(ctx, c);
    glow(ctx, 8, -51, 12, 'rgba(255,50,40,0.8)');
    flat(ctx, shape('M1 -53 L6 -51 L2 -49.6 Z M13 -53 L9 -51 L12 -49.6 Z'), '#ff6a5a');
  },
  widow(ctx, c) {
    part(ctx, shape('M-11 -36 Q-15 -58 3 -65 Q18 -62 15.6 -52 Q8 -59 1 -58 Q-3 -50 -3 -40 L-6 -31 Z'), c, { depth: 3 });
  },
  straw(ctx) {
    part(ctx, shape('M-9 -58 Q-8 -72 4 -72 Q15 -72 15 -58 Z'), STRAW, { depth: 3 });
    part(ctx, shape('M-22 -56 Q3 -65 27 -56 Q14 -51 3 -52 Q-10 -51 -22 -56 Z'), STRAW, { depth: 2 });
    stroke(ctx, shape('M-9 -60 Q3 -56 15 -60'), '#6e1420', 3);
  },
  cap(ctx, c) {
    part(ctx, shape('M-10 -55 Q-12 -70 3 -70 Q18 -69 15 -56 Q3 -60 -10 -55 Z'), c, { depth: 3 });
    part(ctx, shape('M-4 -68 Q-14 -80 -20 -78 Q-15 -70 -8 -62 Z'), '#8f2a2a', { depth: 2 });
  },
  wizard(ctx, c) {
    part(ctx, shape('M-10 -58 Q-6 -78 -14 -92 Q8 -86 15 -58 Z'), c, { depth: 4 });
    part(ctx, shape('M-22 -56 Q3 -66 27 -56 Q14 -50 3 -51 Q-10 -50 -22 -56 Z'), c, { depth: 2 });
    stroke(ctx, shape('M-10 -61 Q3 -57 15 -61'), GOLD, 2.6);
  },
  kettle(ctx) {
    part(ctx, shape('M-9 -56 Q-9 -72 3 -73 Q15 -72 15 -56 Z'), STEEL, { depth: 3.4 });
    part(ctx, shape('M-17 -56 Q3 -62 23 -56 L21 -52 Q3 -57 -15 -52 Z'), STEEL, { depth: 1.8 });
  },
  miner(ctx) {
    part(ctx, shape('M-10 -55 Q-11 -71 3 -71 Q17 -71 16 -55 Z'), WOOD, { depth: 3 });
    glow(ctx, 13, -63, 22, 'rgba(255,200,90,0.8)');
    part(ctx, oval(12, -63, 4.4), '#ffd98a', { depth: 1.2 });
  },
  bald() {},
  hair(ctx, c) {
    part(ctx, shape('M-9 -44 Q-13 -66 4 -67 Q18 -66 14.6 -53 Q9 -60 2 -58 Q-3 -54 -4 -46 Z'), c, { depth: 2.6 });
  },
  long(ctx, c) {
    part(ctx, shape('M-10 -30 Q-15 -66 4 -67 Q18 -66 14.6 -52 Q8 -60 1 -58 Q-3 -50 -2 -31 Z'), c, { depth: 2.8 });
  }
};

function shaft(ctx, x, top) {
  part(ctx, limb(x, -1, x, top, 1.9), WOOD, { depth: 1 });
}

// O que cada um segura na mão da frente, em volta de (18, -23).
export const PROPS = {
  hammer(ctx) {
    part(ctx, limb(18, -14, 18, -44, 2.2), WOOD, { depth: 1 });
    part(ctx, shape('M8 -54 h20 v12 h-20 z'), STEEL, { depth: 2.6 });
  },
  mug(ctx) {
    part(ctx, shape('M13 -33 h11 v13 h-11 z'), WOOD, { depth: 2 });
    stroke(ctx, shape('M24 -30 q6 3 0 8'), INK, 3);
    flat(ctx, shape('M12 -33 q3 -5 6 -2 q4 -4 7 1 v3 h-13 z'), '#e6dcc4');
  },
  purse(ctx) {
    part(ctx, shape('M14 -26 Q10 -14 18 -12 Q27 -14 23 -26 Q25 -30 22 -31 H15 Q12 -30 14 -26 Z'), '#6d4c30', { depth: 2.4 });
    flat(ctx, oval(18.5, -19, 2.6), '#d9a93f');
  },
  orbStaff(ctx) {
    shaft(ctx, 19, -58);
    glow(ctx, 19, -66, 26, 'rgba(170,90,255,0.75)');
    part(ctx, oval(19, -66, 6.4), '#a06ae0', { depth: 2.4 });
    stroke(ctx, shape('M13 -58 Q10 -68 16 -73 M25 -58 Q28 -68 22 -73'), INK, 3.4);
    stroke(ctx, shape('M13 -58 Q10 -68 16 -73 M25 -58 Q28 -68 22 -73'), GOLD, 1.8);
  },
  orb(ctx) {
    glow(ctx, 19, -33, 24, 'rgba(120,150,255,0.75)');
    part(ctx, oval(19, -33, 7), '#7c86e0', { depth: 2.8 });
  },
  book(ctx) {
    part(ctx, shape('M9 -34 L20 -31 L30 -36 V-20 L20 -15 L9 -19 Z'), '#5b2027', { depth: 2 });
    flat(ctx, shape('M11 -34 L20 -31.6 V-18 L11 -20.6 Z M21 -31.6 L28.6 -35 V-21.4 L21 -18 Z'), BONE);
    stroke(ctx, shape('M13 -30 l5 1.4 M13 -26 l5 1.4 M23 -29 l4 -1.8 M23 -25 l4 -1.8'), '#6b5f49', 1);
  },
  spear(ctx) {
    shaft(ctx, 19, -62);
    part(ctx, shape('M19 -82 L24 -66 L19 -60 L14 -66 Z'), STEEL, { depth: 1.8 });
  },
  brokenSpear(ctx) {
    shaft(ctx, 19, -34);
    part(ctx, shape('M16 -33 L18 -42 L20 -35 L23 -40 L22 -32 Z'), '#8a6a48', { depth: 1 });
  },
  fork(ctx) {
    shaft(ctx, 19, -52);
    stroke(ctx, shape('M12 -70 V-57 Q19 -50 26 -57 V-70 M19 -53 V-72'), INK, 4.4);
    stroke(ctx, shape('M12 -70 V-57 Q19 -50 26 -57 V-70 M19 -53 V-72'), '#8891a4', 2.2);
  },
  shovel(ctx) {
    shaft(ctx, 19, -56);
    part(ctx, shape('M12 -70 Q19 -80 26 -70 V-56 H12 Z'), STEEL, { depth: 2.4 });
  },
  pick(ctx) {
    shaft(ctx, 19, -56);
    part(ctx, shape('M3 -50 Q19 -68 35 -50 Q19 -59 3 -50 Z'), STEEL, { depth: 2 });
  },
  rod(ctx) {
    const rod = shape('M16 -8 Q22 -50 38 -70');
    stroke(ctx, rod, INK, 4);
    stroke(ctx, rod, '#7a5a3a', 2);
    stroke(ctx, shape('M38 -70 Q40 -50 37 -34'), '#cfd6e6', 0.8);
    flat(ctx, oval(37, -33, 2), '#b8433a');
  },
  staff(ctx) {
    shaft(ctx, 19, -58);
    part(ctx, shape('M15 -58 Q12 -70 20 -71 Q27 -69 24 -62 Q20 -66 20 -58 Z'), WOOD, { depth: 1.6 });
  },
  cane(ctx) {
    const cane = shape('M20 -1 L19 -27 Q18 -34 12 -31');
    stroke(ctx, cane, INK, 5);
    stroke(ctx, cane, '#6b4a34', 2.8);
  },
  candle(ctx) {
    glow(ctx, 19, -42, 26, 'rgba(255,180,70,0.7)');
    part(ctx, shape('M16 -36 h6 v14 h-6 z'), '#d8cdb0', { depth: 1.4 });
    flat(ctx, shape('M19 -47 Q23 -40 19 -36 Q15 -40 19 -47 Z'), '#ffcf6a');
  },
  lantern(ctx) {
    chain(ctx, 'M18 -22 V-17');
    glow(ctx, 18, -10, 26, 'rgba(255,180,70,0.7)');
    part(ctx, shape('M13 -16 h10 l1.6 12 h-13.2 z'), '#ffc766', { depth: 1.6 });
    part(ctx, shape('M11 -15 L18 -20 L25 -15 Z'), IRON, { depth: 1 });
  },
  basket(ctx) {
    part(ctx, shape('M5 -28 h26 l-4 14 h-18 z'), '#7d5f3a', { depth: 2.6 });
    flat(ctx, shape('M6 -28 Q10 -36 16 -30 Q21 -38 30 -28 Z'), '#c4bca8');
    stroke(ctx, shape('M8 -23 H28 M9.6 -18.6 H26.6'), INK, 1.1);
  },
  sword(ctx) {
    part(ctx, shape('M16 -28 h6 L20.6 2 L19 5 L17.4 2 Z'), '#8b94a6', { depth: 1.8 });
    part(ctx, shape('M10 -30 h18 v4 h-18 z'), GOLD, { depth: 1.2 });
    part(ctx, limb(19, -30, 19, -38, 2), '#3f2a24', { depth: 1 });
  }
};

export const EXTRAS = {
  apron(ctx) { part(ctx, shape('M-7 -36 H9 L12 -10 Q1 -6 -9 -10 Z'), '#4b3428', { depth: 2.4 }); },
  whiteApron(ctx) { part(ctx, shape('M-7 -34 H9 L12 -10 Q1 -6 -9 -10 Z'), '#a59b86', { depth: 2.4 }); },
  pack(ctx) {
    part(ctx, shape('M-11 -46 Q-29 -47 -28 -27 Q-28 -12 -12 -13 Z'), '#5e432f', { depth: 4 });
    part(ctx, limb(-26, -48, -10, -50, 4.6), '#7a3a34', { depth: 1.8 });
  },
  cape(ctx) { part(ctx, shape('M-7 -42 Q-19 -28 -21 -8 L-15 -11 L-12 -3 L8 -5 L8 -40 Z'), '#561521', { depth: 3 }); },
  tabard(ctx) {
    part(ctx, shape('M-7 -40 H9 L10 -10 L1 -6 L-8 -10 Z'), '#a3977f', { depth: 2.4 });
    cross(ctx, 1, -26, 15, '#6e1420');
  },
  armor(ctx) {
    part(ctx, shape('M-11 -41 Q1 -45 13 -41 L12 -22 Q1 -17 -10 -22 Z'), STEEL, { depth: 3.4 });
    stroke(ctx, shape('M1.6 -42 V-20'), INK, 1.2);
  },
  shawl(ctx, c) { part(ctx, shape('M-12 -42 Q1 -46 14 -42 L17 -30 L8 -26 L2 -20 L-5 -26 L-15 -30 Z'), c, { depth: 2.6 }); },
  surplice(ctx) { part(ctx, shape('M-10 -41 Q1 -45 12 -41 L15 -17 Q1 -12 -13 -17 Z'), '#b8b2a2', { depth: 3 }); }
};
