import { INK, part, flat, stroke, shape, oval, limb, glow, shard, eyes, teeth, claws, biped, rags, BONE, IRON, RUST, LEATHER, DARK, EVIL, EVIL_HALO } from './kit.js';

function skull(ctx, x, y, k = 1, color = BONE, eye = EVIL, halo = EVIL_HALO) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  part(ctx, shape('M-10 -2 Q-12 -15 1 -16 Q13 -15 12 -3 L9 2 L8.6 8 H-3 L-4 2 Z'), color, { depth: 3.4 });
  flat(ctx, shape('M-4 -6 Q0 -8 2 -4 Q1 1 -3 0 Q-6 -2 -4 -6 Z M6 -5 Q9 -8 11 -4 Q11 0 8 0 Q5 -1 6 -5 Z M3 0 l1.6 3 h-3 z'), DARK);
  stroke(ctx, shape('M-1 4.4 V8 M2 4.4 V8 M5 4.4 V8 M-3 4.4 H8'), INK, 1);
  for (const ex of [-1.2, 8.4]) { glow(ctx, ex, -3, 6, halo); flat(ctx, oval(ex, -3, 1.6), eye); }
  ctx.restore();
}

function sword(ctx, x, y, angle, color = '#6b6260', length = 38) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  part(ctx, shape(`M-3 -4 L-3.4 ${-length + 6} L0 ${-length} L3.4 ${-length + 7} L2 ${-length * 0.6} L4 ${-length * 0.5} L3 -4 Z`), color, { depth: 1.8 });
  part(ctx, shape('M-8 -6 h16 v3.6 h-16 z'), RUST, { depth: 1 });
  part(ctx, limb(0, -2, 0, 7, 2), LEATHER, { depth: 0.8 });
  ctx.restore();
}

function ribs(ctx) {
  part(ctx, limb(0, -38, 0, -18, 2.4), BONE, { depth: 1 });
  for (const [y, w] of [[-38, 10], [-33, 10.5], [-28, 9], [-23, 6.5]]) { stroke(ctx, shape(`M${-w} ${y + 3} Q0 ${y - 4} ${w} ${y + 3}`), INK, 4.6); stroke(ctx, shape(`M${-w} ${y + 3} Q0 ${y - 4} ${w} ${y + 3}`), BONE, 2.4); }
}

export const skeleton = {
  box: { left: 38, right: 50, top: 80, bottom: 5 }, height: 64,
  paint(ctx, pose) {
    biped(ctx, pose, {
      skin: BONE, cloth: '#1c1722', legs: BONE, boot: '#8f866f', w: 9, waist: 5, legW: 2.4, armW: 2.2, hand: [18, -24],
      behind(c) { part(c, shape('M-9 -40 Q-20 -24 -18 -6 L-12 -11 L-7 -4 L0 -10 L6 -38 Z'), '#4a1a26', { depth: 2.6 }); },
      chest(c) { ribs(c); shard(c, 1, -26, 11, 0.1); rags(c, -18, 8, '#3a2a30'); },
      offhand(c, x, y) { part(c, oval(x - 1, y - 4, 9.5, 11), RUST, { depth: 3 }); part(c, oval(x - 1, y - 4, 3.2), IRON, { depth: 1 }); },
      weapon: (c, x, y) => sword(c, x, y, 0.5),
      head: c => skull(c, 1, -50)
    });
  }
};

export const zombie = {
  box: { left: 40, right: 46, top: 76, bottom: 5 }, height: 62,
  paint(ctx, pose) {
    const FLESH = '#59664d';
    biped(ctx, pose, {
      skin: FLESH, cloth: '#3b3436', legs: '#2f2a34', boot: '#453a33', w: 12, armW: 4, legW: 4.6, lean: 0.1, hand: [27, -31], backHand: [16, -36],
      behind(c) { shard(c, -8, -38, 20, -0.5); shard(c, -2, -41, 13, -0.15); },
      chest(c) { flat(c, shape('M-2 -32 L8 -35 L9 -24 L1 -22 Z'), '#5a1c24'); stroke(c, shape('M0 -31 L8 -32 M1 -27.6 L8.6 -29 M1.6 -24.4 L8.6 -25.6'), BONE, 1.7); rags(c, -20, 11, '#3b3436'); },
      over(c) { claws(c, 28, -29, 1, 4); },
      head(c) {
        part(c, shape('M-8 -48 Q-9 -62 4 -63 Q17 -62 15 -48 L12 -41 Q4 -36 -4 -41 Z'), FLESH, { depth: 3.6 });
        part(c, shape('M-8 -53 Q-9 -65 4 -65 L1 -60 L-2 -62 L-3 -55 Z'), '#2c2226', { depth: 1.8 });
        flat(c, shape('M1 -46 Q7 -50 14 -46 L11 -39 Q6 -38 2 -40 Z'), INK);
        teeth(c, 3, 12, -46.6, 3);
        eyes(c, 6, -53, 9, '#d8e07a', 'rgba(200,230,90,0.55)');
      }
    });
  }
};

export const mummy = {
  box: { left: 40, right: 48, top: 78, bottom: 5 }, height: 64,
  paint(ctx, pose) {
    const CLOTH = '#8b7f66';
    const wraps = c => stroke(c, shape('M-12 -38 L10 -33 M-13 -32 L12 -28 M-11 -25 L11 -30 M-10 -20 L10 -23'), 'rgba(26,18,28,0.75)', 1.7);
    biped(ctx, pose, {
      skin: CLOTH, w: 12.5, armW: 4.4, legW: 5, boot: '#746a55', hand: [24, -33], backHand: [-20, -20],
      behind(c) { stroke(c, shape('M-12 -36 Q-28 -38 -34 -26'), INK, 5.6); stroke(c, shape('M-12 -36 Q-28 -38 -34 -26'), CLOTH, 3.4); shard(c, -7, -39, 17, -0.4); },
      chest(c) { wraps(c); part(c, oval(1, -31, 5.4), '#a07a34', { depth: 1.6 }); flat(c, oval(1, -31, 2.6), '#3a8a8a'); },
      head(c) {
        part(c, shape('M-9 -49 Q-10 -65 3 -66 Q16 -65 14 -49 Q11 -40 3 -40 Q-6 -40 -9 -49 Z'), CLOTH, { depth: 3.6 });
        flat(c, shape('M-6 -56 L14 -54 L14 -49 L-6 -51 Z'), DARK);
        stroke(c, shape('M-7 -61 L12 -59 M-9 -47 L13 -45 M-7 -43 L10 -42'), 'rgba(26,18,28,0.75)', 1.6);
        eyes(c, 5, -52.6, 9, '#6be0d0', 'rgba(60,220,200,0.6)');
      }
    });
  }
};

export const deadKnight = {
  box: { left: 48, right: 58, top: 92, bottom: 5 }, height: 72,
  paint(ctx, pose) {
    const PLATE = '#41404e';
    biped(ctx, pose, {
      skin: PLATE, w: 15, top: -45, hip: -19, waist: 11, legW: 5.6, armW: 5.2, boot: '#2c2b38', hand: [21, -26], backHand: [-20, -22],
      behind(c) { part(c, shape('M-13 -46 Q-29 -26 -25 -4 L-17 -11 L-11 -2 L-3 -9 L6 -44 Z'), '#40182a', { depth: 3.4 }); shard(c, -12, -46, 22, -0.7); },
      chest(c) { stroke(c, shape('M1 -46 V-24 M-13 -32 Q1 -26 14 -32'), INK, 1.4); shard(c, 5, -29, 13, 0.35); rags(c, -21, 12, '#40182a'); },
      weapon: (c, x, y) => sword(c, x, y, 0.35, '#5c6272', 54),
      over(c) { for (const s of [-1, 1]) part(c, shape(`M${s * 8} -47 Q${s * 23} -50 ${s * 22} -36 Q${s * 14} -34 ${s * 9} -38 Z`), PLATE, { depth: 2.6 }); },
      head(c) {
        part(c, shape('M-10 -50 Q-11 -69 3 -70 Q17 -69 16 -50 L10 -42 H-3 Z'), PLATE, { depth: 4 });
        for (const s of [-1, 1]) part(c, shape(`M${3 + s * 11} -62 L${3 + s * 23} -76 L${3 + s * 12} -70 Z`), IRON, { depth: 1.6 });
        flat(c, shape('M-3 -58 H14 L12 -52 L7 -51 L6 -44 L4 -51 L-1 -52 Z'), DARK);
        eyes(c, 6, -55, 9, '#6ab8ff', 'rgba(60,140,255,0.65)');
      }
    });
  }
};

// Manto longo dos que falam com os mortos. `grand` é a versão rara.
function darkPriest(ctx, { step, bob }, { robe, trim, grand, eye, halo }) {
  ctx.translate(0, bob);
  if (grand) for (const [x, l, a] of [[-13, 24, -0.75], [-6, 30, -0.35], [3, 25, 0.02]]) shard(ctx, x, -42, l, a);
  part(ctx, shape(`M-9 -44 Q1 -49 11 -44 Q15 -22 ${19 + step * 2} -1 L12 -5 L7 1 L1 -4 L-6 1 L-11 -4 L${-18 + step * 2} 0 Q-15 -22 -9 -44 Z`), robe, { depth: 5 });
  part(ctx, shape('M-3 -40 H5 L7 -4 L1 -1 L-5 -4 Z'), trim, { depth: 2 });
  part(ctx, shape('M-9 -42 Q-19 -34 -20 -20 L-10 -19 L-5 -34 Z'), robe, { depth: 2.4 });
  // livro proibido, aceso por dentro
  glow(ctx, -17, -21, 16, halo);
  part(ctx, shape('M-26 -27 L-11 -25 V-13 L-26 -15 Z'), '#3a1a24', { depth: 1.8 });
  stroke(ctx, shape('M-21 -22 l6 4 M-15 -22.6 l-6 5'), eye, 1.4);
  part(ctx, limb(21, 0, 21, -58, 2), LEATHER, { depth: 1 });
  shard(ctx, 21, -56, grand ? 24 : 18, 0, 9);
  part(ctx, shape('M16 -50 Q13 -60 19 -64 L18 -56 L24 -56 L23 -64 Q29 -60 26 -50 Z'), BONE, { depth: 1.4 });
  part(ctx, shape('M9 -42 Q20 -36 24 -24 L15 -20 L6 -33 Z'), robe, { depth: 2.4 });
  part(ctx, oval(21, -22, 3.4), BONE, { depth: 1.2 });
  skull(ctx, 2, -49, 0.86, BONE, eye, halo);
  part(ctx, shape('M-9 -40 Q-17 -56 -8 -66 Q3 -74 12 -67 Q19 -60 16 -50 Q13 -60 4 -60 Q-5 -58 -5 -46 L-1 -38 Z'), robe, { depth: 3 });
  if (grand) part(ctx, shape('M-9 -63 L-13 -78 L-4 -70 L2 -84 L8 -71 L17 -78 L14 -62 Q3 -68 -9 -63 Z'), '#8a6c30', { depth: 2 });
}

export const necromancer = {
  box: { left: 40, right: 42, top: 92, bottom: 5 }, height: 68,
  paint: (ctx, pose) => darkPriest(ctx, pose, { robe: '#2f2a3c', trim: '#4a2036', eye: '#8af07a', halo: 'rgba(90,230,80,0.55)' })
};

export const nightPriest = {
  box: { left: 48, right: 46, top: 100, bottom: 5 }, height: 76,
  paint: (ctx, pose) => darkPriest(ctx, pose, { robe: '#2a1836', trim: '#7a5a28', grand: true, eye: EVIL, halo: EVIL_HALO })
};

function ghost(ctx, wing, { color, inner, eye, halo, arcane }) {
  ctx.translate(0, -10 + wing * 2);
  glow(ctx, 0, -30, 44, halo);
  part(ctx, shape(`M-12 -40 Q-19 -58 1 -60 Q20 -58 14 -40 Q22 -22 ${17 + wing * 3} -2 L10 -9 L${5 + wing * 2} 6 L-1 -7 L${-9 + wing * 3} 5 L-12 -8 L${-20 + wing * 3} -1 Q-21 -22 -12 -40 Z`), color, { depth: 6 });
  flat(ctx, shape('M-7 -40 Q-10 -54 2 -55 Q13 -54 11 -41 Q9 -33 2 -32 Q-5 -33 -7 -40 Z'), DARK);
  for (const s of [-1, 1]) {
    part(ctx, shape(`M${s * 11} -34 Q${s * 27} ${-34 - wing * 3} ${s * 28} ${-20 - wing * 3} L${s * 20} -21 Q${s * 15} -20 ${s * 12} -23 Z`), color, { depth: 2.4 });
    part(ctx, shape(`M${s * 21} ${-22 - wing * 3} l${s * 1} 12 l${s * 3} -7 l${s * 2} 8 l${s * 2} -9 l${s * 2} 5 l${-s * 2} -10 z`), inner, { depth: 1.2 });
  }
  eyes(ctx, 2.4, -46, 9, eye, halo, 1.3);
  flat(ctx, shape('M-1 -39 Q2 -42 6 -39 L5 -34 H0 Z'), inner);
  if (!arcane) return shard(ctx, 1, -18, 13, 0);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + wing * 0.3; shard(ctx, Math.cos(a) * 30, -58 + Math.sin(a) * 9, 14, 0.2 * Math.cos(a)); }
}

export const wraith = {
  box: { left: 48, right: 48, top: 84, bottom: 8 }, height: 60, fly: true,
  paint: (ctx, { wing }) => ghost(ctx, wing, { color: '#3f5663', inner: '#8fa8ac', eye: '#a8f0ff', halo: 'rgba(110,200,230,0.42)' })
};

export const arcaneSpectre = {
  box: { left: 54, right: 54, top: 96, bottom: 8 }, height: 66, fly: true,
  paint: (ctx, { wing }) => ghost(ctx, wing, { color: '#3a2c60', inner: '#8b74c0', eye: '#e4b8ff', halo: 'rgba(150,80,255,0.42)', arcane: true })
};
