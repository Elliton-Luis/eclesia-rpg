import { bake, drawSprite } from '../../engine/bake.js';
import { INK, part, flat, stroke, shape, oval, glow } from '../../engine/ink.js';

// O Arcano: um anjo das rodas (ofanim) que o cristal corrompeu. Os anéis giram um dentro do outro,
// por isso ele é desenhado a cada quadro, e não em imagens prontas como os outros chefes.
const CENTER = -100, TURN = Math.PI * 2;
const VIOLET = '#c77dff', HOT = '#ffe9ff', WHITE = '#ffffff';

// `tilt` e `roll` são as velocidades em que o anel tomba e gira; `spin` é a dos olhos sobre ele.
const RINGS = [
  { r: 86, w: 9, eyes: 9, size: 1, tilt: 0.55, roll: 0.16, spin: 0.35, start: 0.5, gold: ['#a67c35', '#5d421f'], thorns: 5 },
  { r: 66, w: 7.5, eyes: 7, size: 0.86, tilt: -0.8, roll: -0.27, spin: -0.5, start: 1.9, gold: ['#8f6a3a', '#4c361f'] },
  { r: 47, w: 6, eyes: 5, size: 0.72, tilt: 1.1, roll: 0.42, spin: 0.7, start: 3.4, gold: ['#75528f', '#3b2852'] }
];
const WINGS = [[-1.05, 1], [-0.32, 0.92], [0.42, 0.78]];

function paintWing(ctx) {
  // penas podres, da ponta para a raiz
  for (let i = 6; i >= 0; i--) {
    const a = -0.32 + i * 0.13, len = 112 - i * 11;
    ctx.save();
    ctx.translate(12 + i * 2, i * 2);
    ctx.rotate(a);
    part(ctx, shape(`M0 -5 Q${len * 0.55} -13 ${len} -1 L${len - 9} 2 L${len - 6} 6 L${len - 20} 5 Q${len * 0.5} 11 0 6 Z`), i % 2 ? '#2a2140' : '#352a4e', { depth: 2.6 });
    stroke(ctx, shape(`M6 0 Q${len * 0.5} -4 ${len - 12} 1`), '#171024', 1);
    ctx.restore();
  }
  part(ctx, shape('M0 -9 Q30 -24 56 -16 Q36 -6 26 8 Q12 12 0 9 Z'), '#43355f', { depth: 3 });
}

function paintCrystal(ctx) {
  glow(ctx, 0, 0, 52, 'rgba(150,60,255,0.55)');
  part(ctx, shape('M-3 -44 L15 -24 L20 6 L8 38 L-4 46 L-17 28 L-21 -4 L-14 -27 Z'), '#3b2168', { depth: 6 });
  flat(ctx, shape('M-3 -44 L-14 -27 L-21 -4 L-17 28 L-9 8 L-8 -18 Z'), '#7443c4');
  flat(ctx, shape('M-3 -44 L15 -24 L20 6 L10 4 L5 -20 Z'), '#54309a');
  stroke(ctx, shape('M-3 -44 L-8 -18 L-9 8 L-17 28 M-3 -44 L5 -20 L10 4 L8 38 M-9 22 L-4 46 M10 4 L20 6'), INK, 1.2);
  stroke(ctx, shape('M9 -28 L4 -20 L7 -15 M-12 30 L-6 25 L-7 19'), VIOLET, 1);
}

function paintEye(ctx) {
  part(ctx, shape('M-9 0 Q0 -9.5 9 0 Q0 9.5 -9 0 Z'), '#d9cfc0', { depth: 1.8 });
  flat(ctx, oval(0, 0, 4.3), '#7a2fd0');
  flat(ctx, oval(0, 0, 1.6, 3.9), INK);
  flat(ctx, oval(-1.8, -1.9, 1.1), '#fff');
  stroke(ctx, shape('M-8 1 L-5 2 M8 -1 L5 -2 M6 3 L4 2'), '#a3324a', 0.6);
}

function paintThorn(ctx) {
  part(ctx, shape('M-5 3 L-3 -12 L1 -20 L4 -9 L6 3 Z'), '#3a2660', { depth: 1.8 });
  stroke(ctx, shape('M0 1 L0 -14'), VIOLET, 1);
}

// Metade de um anel: a de trás passa atrás do cristal, a da frente passa na frente.
function drawRingHalf(ctx, ring, clock, scale, front, flash) {
  const lean = ring.start + clock * ring.tilt, flat2d = Math.cos(lean), depth = Math.sin(lean);
  const lower = front === (flat2d > 0 === depth > 0), from = lower ? 0 : Math.PI;
  ctx.save();
  ctx.rotate(ring.start + clock * ring.roll);
  const band = (color, width) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.ellipse(0, 0, ring.r, ring.r * Math.abs(flat2d), 0, from, from + Math.PI);
    ctx.stroke();
  };
  ctx.lineCap = 'round';
  band(INK, ring.w + 4.4);
  band(flash ? WHITE : ring.gold[front ? 0 : 1], ring.w);
  ctx.lineCap = 'butt';
  ctx.setLineDash([2, 7]); // letras gravadas, que ninguém mais lê
  band('rgba(20,10,30,0.65)', ring.w * 0.55);
  ctx.setLineDash([]);

  const place = (count, offset, draw) => {
    for (let i = 0; i < count; i++) {
      const a = (i + offset) / count * TURN + clock * ring.spin, z = Math.sin(a) * depth;
      if (z >= 0 !== front) continue;
      ctx.save();
      ctx.translate(Math.cos(a) * ring.r, Math.sin(a) * flat2d * ring.r);
      ctx.scale(ring.size * (1 + z * 0.22), ring.size * (1 + z * 0.22));
      draw(a, i);
      ctx.restore();
    }
  };
  if (ring.thorns) place(ring.thorns, 0.5, a => {
    ctx.rotate(Math.atan2(Math.sin(a) * flat2d, Math.cos(a)) + Math.PI / 2);
    drawSprite(ctx, bake('arcano-espinho', { left: 9, right: 9, top: 24, bottom: 6 }, scale, paintThorn, { outline: 1.4 }));
  });
  place(ring.eyes, 0, (a, i) => {
    const blink = Math.sin(clock * 1.7 + i * 2.3 + ring.r) > 0.96 ? 0.15 : 1;
    ctx.scale(1, blink);
    drawSprite(ctx, bake('arcano-olho', { left: 12, right: 12, top: 10, bottom: 10 }, scale, paintEye, { outline: 1.5 }));
  });
  ctx.restore();
}

// O olho do centro segue o herói. Antes do golpe, ele se arregala e brilha.
function drawGreatEye(ctx, m, open) {
  const p = m.game.player, dx = p ? p.x - m.x : 0, dy = p ? p.y - m.y : 1, d = Math.hypot(dx, dy) || 1;
  const lid = 9 + open * 6, lx = dx / d * 5, ly = dy / d * 2.6;
  const white = shape(`M-18 0 Q0 ${-lid * 1.7} 18 0 Q0 ${lid * 1.7} -18 0 Z`);
  glow(ctx, 0, 0, 34 + open * 22, open ? 'rgba(255,190,255,0.85)' : 'rgba(190,100,255,0.6)');
  stroke(ctx, white, INK, 4);
  flat(ctx, white, open ? HOT : '#e4d9c9');
  ctx.save();
  ctx.clip(white);
  flat(ctx, oval(lx, ly, 8.4), '#6a1fc0');
  flat(ctx, oval(lx, ly, 5.6), open ? '#ff8ae6' : VIOLET);
  flat(ctx, oval(lx, ly, 2.1, 7.4), INK);
  flat(ctx, oval(lx - 3, ly - 3.4, 1.7), '#fff');
  ctx.restore();
}

// Lágrimas negras que escorrem do cristal.
function drawTears(ctx, clock) {
  for (let i = 0; i < 3; i++) {
    const life = (clock * 0.4 + i / 3) % 1;
    ctx.globalAlpha = 1 - life;
    flat(ctx, oval([-7, 4, 9][i], 40 + life * 52, 2.2, 3.6), '#2a1248');
  }
  ctx.globalAlpha = 1;
}

export const ophanim = {
  height: 190,
  draw(ctx, m, t, scale) {
    const rage = m.stunned > 0 && m.aggro > 0 ? 1 : 0, flash = m.hitT > 0;
    // Relógio próprio: os anéis aceleram antes do golpe sem dar salto.
    const dt = Math.min(0.05, Math.max(0, t - (m.ringSeen ?? t)));
    m.ringSeen = t;
    m.ringClock = (m.ringClock || 0) + dt * (1 + rage * 2.6);
    const clock = m.ringClock;
    ctx.save();
    ctx.translate(0, CENTER + Math.sin(t * 1.6) * 5);
    glow(ctx, 0, 0, 128, 'rgba(120,40,220,0.32)');
    const wing = bake('arcano-asa', { left: 6, right: 134, top: 56, bottom: 74 }, scale, paintWing, { outline: 2 });
    for (const side of [-1, 1]) for (const [angle, size] of WINGS) {
      ctx.save();
      ctx.scale(side * size, size);
      ctx.rotate(angle + Math.sin(t * 2.1 + angle * 2) * 0.09);
      drawSprite(ctx, wing);
      ctx.restore();
    }
    for (const ring of RINGS) drawRingHalf(ctx, ring, clock, scale, false, flash);
    drawTears(ctx, t);
    drawSprite(ctx, bake('arcano-cristal', { left: 56, right: 56, top: 56, bottom: 56 }, scale, paintCrystal, { outline: 2.2, flash }));
    drawGreatEye(ctx, m, rage);
    for (const ring of [...RINGS].reverse()) drawRingHalf(ctx, ring, clock, scale, true, flash);
    ctx.restore();
  }
};
