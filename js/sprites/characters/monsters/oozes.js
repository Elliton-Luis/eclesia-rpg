import { INK, part, flat, stroke, shape, oval, limb, glow, shard, eyes, teeth, EVIL, EVIL_HALO } from './kit.js';

function blob(ctx, color, squash, bubbles) {
  const w = 21 + squash * 3, h = 27 - squash * 5;
  part(ctx, shape(`M${-w - 3} 0 Q${-w - 2} -6 ${-w + 1} ${-h * 0.45} Q${-w + 4} ${-h} 0 ${-h} Q${w - 4} ${-h} ${w - 1} ${-h * 0.45} Q${w + 2} -6 ${w + 3} 0 Q${w * 0.4} 4 0 2 Q${-w * 0.5} 4 ${-w - 3} 0 Z`), color, { depth: 5 });
  for (const [x, y, r] of bubbles) { flat(ctx, oval(x, y, r), 'rgba(255,255,255,0.13)'); stroke(ctx, oval(x, y, r), 'rgba(10,6,18,0.4)', 1); }
}

export const slime = {
  box: { left: 34, right: 34, top: 46, bottom: 8 }, height: 30,
  paint(ctx, { step }) {
    shard(ctx, -5, -19, 17, -0.25);
    shard(ctx, 5, -20, 12, 0.3);
    blob(ctx, '#3f5a35', step, [[-12, -9, 3], [13, -13, 2.2], [9, -5, 1.6]]);
    eyes(ctx, 4, -14, 11, EVIL, EVIL_HALO, 1.3);
    flat(ctx, shape('M-3 -7 Q5 -3 12 -7 Q9 -1 4 -1 Q-1 -1 -3 -7 Z'), INK);
    teeth(ctx, -1, 10, -6.4, 3.4);
  }
};

export const sludge = {
  box: { left: 38, right: 38, top: 62, bottom: 8 }, height: 40,
  paint(ctx, { step }) {
    const MUD = '#3d3340';
    for (const s of [-1, 1]) part(ctx, shape(`M${s * 14} -13 Q${s * 30} ${-22 - step * s * 4} ${s * 27} -33 Q${s * 33} -20 ${s * 24} -4 Z`), MUD, { depth: 3 });
    shard(ctx, -8, -27, 20, -0.4);
    shard(ctx, 3, -29, 25, 0.05);
    shard(ctx, 11, -25, 14, 0.5);
    part(ctx, shape(`M-27 0 Q-22 -10 -18 -22 Q-14 ${-36 + step * 2} 1 -36 Q17 -36 19 -20 Q22 -8 28 0 Q14 5 6 2 Q-6 6 -14 2 Z`), MUD, { depth: 6 });
    stroke(ctx, shape('M-13 -8 q2 6 0 9 M12 -6 q3 4 1 8'), '#6b9a4a', 2.4);
    flat(ctx, shape('M-7 -15 Q3 -20 13 -15 Q14 -4 3 -3 Q-8 -4 -7 -15 Z'), INK);
    teeth(ctx, -5, 12, -15.6, 4);
    eyes(ctx, 3, -25, 12, '#a8e060', 'rgba(120,220,60,0.55)', 1.4);
  }
};

export const wisp = {
  box: { left: 34, right: 34, top: 74, bottom: 5 }, height: 46, fly: true,
  paint(ctx, { wing }) {
    ctx.translate(0, -26 + wing * 2);
    glow(ctx, 0, -4, 34, 'rgba(110,230,150,0.45)');
    part(ctx, shape(`M-14 2 Q-18 -14 -9 -22 Q-9 ${-32 - wing * 3} -1 ${-40 - wing * 3} Q-1 -28 7 -27 Q13 ${-34 + wing * 2} 13 ${-36 + wing * 3} Q20 -14 14 2 Q8 14 0 13 Q-9 14 -14 2 Z`), '#3f8a62', { depth: 5 });
    part(ctx, shape('M-9 2 Q-10 -11 0 -13 Q11 -11 10 2 L6 5 L5 10 H-4 L-5 5 Z'), '#c0c0a4', { depth: 2.6 });
    flat(ctx, shape('M-6 -3 L-1 -1 L-3 3 L-7 2 Z M8 -3 L3 -1 L5 3 L9 2 Z M0 4 l1 3 h-2 z'), INK);
    glow(ctx, -4, 0, 6, 'rgba(160,255,180,0.9)');
    glow(ctx, 6, 0, 6, 'rgba(160,255,180,0.9)');
  }
};

export const spider = {
  box: { left: 50, right: 50, top: 54, bottom: 6 }, height: 34,
  paint(ctx, { step, bob }) {
    const SHELL = '#34263c';
    const legs = (color, width) => {
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
        const lift = Math.max(0, i % 2 ? step : -step) * 4, x = s * (7 + i * 2), kx = s * (22 + i * 5), ky = -34 + i * 6 - lift, fx = s * (25 + i * 6 + (i > 1 ? 3 : 0));
        stroke(ctx, shape(`M${x} -15 L${kx} ${ky} L${fx} ${-1 - lift}`), color, width);
      }
    };
    legs(INK, 6);
    legs('#4a3350', 3.2);
    ctx.translate(0, bob);
    shard(ctx, -8, -28, 18, -0.4);
    shard(ctx, 2, -31, 13, 0.1);
    part(ctx, oval(-3, -21, 17, 14), SHELL, { depth: 5 });
    flat(ctx, shape('M-8 -28 L2 -28 L-2 -22 L3 -15 H-9 L-4 -22 Z'), '#8f2430');
    part(ctx, oval(11, -14, 10.5, 9), SHELL, { depth: 3.4 });
    for (const [x, y, r] of [[8, -17, 2.4], [15, -17, 2.4], [5, -13, 1.5], [18, -13, 1.5], [10, -12, 1.4], [14, -12, 1.4]]) { glow(ctx, x, y, r * 3, EVIL_HALO); flat(ctx, oval(x, y, r), EVIL); }
    for (const x of [8, 15]) part(ctx, shape(`M${x - 2.4} -8 h4.6 l-1 9 z`), '#b3a88c', { depth: 1 });
  }
};
