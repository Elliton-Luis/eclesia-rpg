import { INK, part, flat, stroke, shape, oval, limb, glow, shard, eyes, teeth, claws, biped, rags, BONE, IRON, RUST, LEATHER, DARK, EVIL, EVIL_HALO } from './kit.js';

export const scarecrow = {
  box: { left: 46, right: 56, top: 90, bottom: 5 }, height: 70,
  paint(ctx, pose) {
    const SACK = '#7d6540', STRAW = '#9a7d3c';
    const straw = (c, x, y, s) => stroke(c, shape(`M${x} ${y} l${s * 7} -4 M${x} ${y} l${s * 8} 1 M${x} ${y} l${s * 6} 6`), STRAW, 1.9);
    biped(ctx, pose, {
      skin: '#4a3a30', cloth: '#3a3f33', legs: '#51432f', boot: STRAW, w: 11, top: -43, armW: 3.4, legW: 3, hand: [22, -30], backHand: [-23, -34],
      behind(c) { shard(c, -7, -42, 18, -0.4); straw(c, -8, -40, -1); },
      offhand: (c, x, y) => straw(c, x, y, -1),
      chest(c) { part(c, shape('M-6 -36 h8 v8 h-8 z'), '#6b2a2a', { depth: 1.2 }); stroke(c, shape('M-10 -22 H10'), STRAW, 2.6); rags(c, -20, 10, '#3a3f33'); },
      weapon(c, x, y) {
        part(c, limb(x, y + 26, x, y - 36, 2.2), LEATHER, { depth: 1 });
        part(c, shape(`M${x - 2} ${y - 36} Q${x + 24} ${y - 44} ${x + 30} ${y - 18} Q${x + 18} ${y - 32} ${x - 2} ${y - 29} Z`), '#6f7686', { depth: 2.4 });
      },
      head(c) {
        part(c, shape('M-9 -50 Q-12 -65 3 -66 Q17 -65 15 -50 L10 -42 H-3 Z'), SACK, { depth: 4 });
        flat(c, shape('M-4 -56 L4 -53 L-2 -50 Z M14 -56 L7 -53 L13 -50 Z'), DARK);
        eyes(c, 5, -53, 10, '#ffa63a', 'rgba(255,140,30,0.65)');
        flat(c, shape('M-3 -47 Q5 -43 13 -47 L10 -43 Q5 -41 0 -43 Z'), DARK);
        stroke(c, shape('M-1 -48 v5 M3 -47 v6 M7 -47 v6 M11 -48 v5'), INK, 1.2);
        part(c, shape('M-21 -60 Q3 -69 27 -60 L16 -63 Q14 -78 24 -86 Q2 -88 -8 -64 Z'), '#332a2c', { depth: 3 });
        stroke(c, shape('M-7 -65 Q4 -69 15 -65'), RUST, 2.8);
      }
    });
  }
};

export const shaman = {
  box: { left: 42, right: 44, top: 90, bottom: 5 }, height: 60,
  paint(ctx, pose) {
    const SKIN = '#566b34';
    biped(ctx, pose, {
      skin: SKIN, cloth: '#4c3426', w: 9, top: -34, hip: -14, armW: 3, legW: 3.4, hand: [18, -22],
      behind(c) { part(c, shape('M-8 -35 Q-22 -20 -19 -2 L-12 -8 L-8 0 L0 -6 L4 -32 Z'), '#3d2a34', { depth: 3 }); },
      chest(c) { rags(c, -16, 9, '#4c3426'); for (const x of [-6, -1, 4]) flat(c, shape(`M${x} -29 h3.4 l-1.7 6 z`), BONE); },
      weapon(c, x, y) { part(c, limb(x, y + 20, x, y - 30, 2), LEATHER, { depth: 1 }); shard(c, x, y - 29, 20, 0, 9); for (const s of [-1, 1]) flat(c, shape(`M${x + s * 2} ${y - 26} q${s * 8} 4 ${s * 6} 13 q${-s * 5} -4 ${-s * 6} -13 z`), s < 0 ? '#8f2430' : '#8a6c30'); },
      head(c) {
        for (const s of [-1, 1]) part(c, shape(`M${3 + s * 8} -43 L${3 + s * 23} -51 L${3 + s * 10} -36 Z`), SKIN, { depth: 1.8 });
        for (const [x, h, k] of [[-7, 17, '#8f2430'], [-1, 23, '#4d6a5c'], [6, 24, '#8f2430'], [12, 17, '#8a6c30']]) part(c, shape(`M${x - 3} -50 Q${x - 5} ${-50 - h * 0.7} ${x} ${-52 - h} Q${x + 5} ${-50 - h * 0.7} ${x + 3} -50 Z`), k, { depth: 1.4 });
        // máscara de osso
        part(c, shape('M-9 -52 Q3 -57 15 -52 L13 -38 L4 -29 L-6 -38 Z'), BONE, { depth: 3 });
        flat(c, shape('M-6 -47 L2 -44 L-4 -41 Z M13 -47 L6 -44 L11 -41 Z M2 -36 h4 l-2 4 z'), DARK);
        eyes(c, 4, -44, 10);
        stroke(c, shape('M4 -54 V-47 M-7 -38 l5 1 M13 -38 l-4 1'), '#8f2430', 2);
      }
    });
  }
};

export const imp = {
  box: { left: 46, right: 42, top: 76, bottom: 5 }, height: 56,
  paint(ctx, pose) {
    const HIDE = '#6b2329';
    biped(ctx, pose, {
      skin: HIDE, w: 10, top: -34, hip: -15, waist: 7, armW: 3.2, legW: 3.6, boot: '#2a181e', lean: 0.08, hand: [20, -21], backHand: [-17, -20],
      behind(c) {
        stroke(c, shape('M-6 -16 Q-24 -10 -28 -24'), INK, 5.4); stroke(c, shape('M-6 -16 Q-24 -10 -28 -24'), HIDE, 3);
        flat(c, shape('M-33 -23 L-28 -35 L-23 -23 Z'), HIDE);
        for (const s of [-1, 1]) part(c, shape(`M${s * 6} -34 Q${s * 18} -54 ${s * 34} -48 L${s * 27} -39 L${s * 29} -30 L${s * 19} -32 L${s * 14} -24 Z`), '#401a26', { depth: 2.4 });
      },
      chest(c) { shard(c, 1, -23, 11, 0.1); rags(c, -17, 7, '#2a181e'); },
      over(c) { claws(c, 21, -19, 1, 6); },
      offhand(c, x, y) { claws(c, x, y + 2, -1, 6); },
      head(c) {
        for (const s of [-1, 1]) part(c, shape(`M${3 + s * 6} -51 Q${3 + s * 17} -55 ${3 + s * 13} -68 Q${3 + s * 7} -60 ${3 + s * 1} -56 Z`), '#2a181e', { depth: 1.8 });
        part(c, shape('M-9 -43 Q-10 -56 3 -57 Q17 -56 15 -43 L9 -34 Q3 -31 -3 -34 Z'), HIDE, { depth: 3.4 });
        flat(c, shape('M-3 -41 Q5 -37 13 -41 L9 -35 Q4 -33 0 -35 Z'), INK);
        teeth(c, -1, 12, -40.6, 3);
        eyes(c, 5, -47, 10, '#ffc04a', 'rgba(255,150,30,0.65)', 1.2);
      }
    });
  }
};

export const homunculus = {
  box: { left: 40, right: 42, top: 66, bottom: 5 }, height: 52,
  paint(ctx, pose) {
    const FLESH = '#7a4c56';
    biped(ctx, pose, {
      skin: FLESH, w: 10, top: -31, hip: -13, waist: 9, armW: 3, legW: 4, boot: '#5e3a44', hand: [22, -11], backHand: [-18, -26],
      behind(c) { shard(c, -7, -31, 17, -0.6); shard(c, -1, -35, 12, -0.2); },
      chest(c) { stroke(c, shape('M-7 -28 L7 -15 M-5 -24 l3 -3 M-1 -20 l3 -3 M3 -16.6 l3 -3'), INK, 1.4); part(c, shape('M-8 -17 H9 V-13 H-8 Z'), IRON, { depth: 1 }); },
      over(c) { claws(c, 23, -9, 1, 7); },
      head(c) {
        part(c, shape('M-12 -38 Q-16 -58 3 -59 Q20 -57 17 -39 Q13 -28 3 -28 Q-8 -28 -12 -38 Z'), FLESH, { depth: 4.4 });
        part(c, oval(8, -44, 7.4), BONE, { depth: 2 });
        glow(c, 9, -44, 12, EVIL_HALO);
        flat(c, oval(9, -44, 4), EVIL);
        flat(c, oval(9.6, -44, 1.6, 2.8), INK);
        flat(c, oval(-4, -44, 2.4), INK);
        stroke(c, shape('M-8 -55 L3 -51 M-6 -57 l1 5 M-1 -56 l0 5 M-5 -35 Q3 -31 11 -35 M-2 -36 v4 M3 -35 v4 M8 -36 v4'), INK, 1.4);
      }
    });
  }
};

function soldier(ctx, pose, { tabard, weapon, head, hand, backHand, offhand }) {
  biped(ctx, pose, {
    skin: IRON, cloth: '#3a3e4c', legs: '#33313c', boot: '#292632', w: 12, top: -42, armW: 4.2, legW: 4.6, hand, backHand, offhand, weapon, head,
    behind(c) { shard(c, -10, -42, 18, -0.6); },
    chest(c) { part(c, shape('M-7 -42 H9 L10 -14 L5 -17 L1 -10 L-4 -16 L-8 -13 Z'), tabard, { depth: 2.4 }); shard(c, 1, -24, 12, 0); stroke(c, shape('M-11 -22 Q0 -18 11 -22'), LEATHER, 3); }
  });
}

const visor = (c, crest) => {
  part(c, shape('M-9 -49 Q-10 -64 3 -65 Q16 -64 15 -49 L11 -41 H-3 Z'), IRON, { depth: 3.6 });
  if (crest) part(c, shape('M2 -64 Q-6 -80 -22 -72 Q-12 -70 -7 -58 Z'), '#7a1f2a', { depth: 2 });
  flat(c, shape('M-3 -55 H15 V-50 H-3 Z'), DARK);
  eyes(c, 6.4, -52.4, 9, '#ff6a4a', 'rgba(255,60,30,0.6)');
  stroke(c, shape('M6 -49 V-42 M2 -47 V-43 M10 -47 V-43'), INK, 1.2);
};

export const loyalist = {
  box: { left: 44, right: 56, top: 84, bottom: 5 }, height: 66,
  paint: (ctx, pose) => soldier(ctx, pose, {
    tabard: '#5e1c26', hand: [20, -26],
    offhand(c, x, y) { part(c, shape(`M${x - 11} ${y - 14} Q${x} ${y - 19} ${x + 10} ${y - 14} Q${x + 10} ${y + 8} ${x - 1} ${y + 14} Q${x - 12} ${y + 7} ${x - 11} ${y - 14} Z`), '#5e1c26', { depth: 3 }); stroke(c, shape(`M${x - 1} ${y - 15} V${y + 11} M${x - 10} ${y - 4} H${x + 9}`), IRON, 2.6); },
    weapon(c, x, y) { part(c, limb(x - 6, y + 22, x + 14, y - 44, 2), LEATHER, { depth: 1 }); part(c, shape(`M${x + 11} ${y - 42} L${x + 20} ${y - 62} L${x + 18} ${y - 40} Z`), '#737c8e', { depth: 1.8 }); part(c, shape(`M${x + 14} ${y - 38} q14 -4 15 10 q-10 -5 -18 0 z`), '#737c8e', { depth: 1.6 }); },
    head: c => visor(c, true)
  })
};

export const arquebusier = {
  box: { left: 42, right: 62, top: 78, bottom: 5 }, height: 64,
  paint: (ctx, pose) => soldier(ctx, pose, {
    tabard: '#2c3c50', hand: [20, -27], backHand: [10, -26],
    weapon(c, x, y) { part(c, shape(`M${x - 22} ${y + 6} L${x - 14} ${y - 5} H${x + 14} V${y + 1} H${x - 8} L${x - 16} ${y + 10} Z`), '#5a3a28', { depth: 2 }); part(c, shape(`M${x - 6} ${y - 8} H${x + 32} V${y - 3} H${x - 6} Z`), '#6a7182', { depth: 1.6 }); part(c, shape(`M${x + 30} ${y - 10} h6 v9 h-6 z`), IRON, { depth: 1 }); glow(c, x - 3, y - 11, 7, 'rgba(255,150,40,0.9)'); },
    head(c) { visor(c, false); part(c, shape('M-17 -57 Q3 -67 24 -56 Q12 -60 3 -60 Q-7 -61 -17 -57 Z'), '#4a4f5e', { depth: 1.8 }); }
  })
};
