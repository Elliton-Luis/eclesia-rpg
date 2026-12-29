import { bake, drawSprite } from '../engine/bake.js';
import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';

// Peças visuais dos baús raros. Todas usam as unidades da figura, com os pés em (0, 0), e servem nas 10 classes.
const EYES = [[3, -52], [10, -52]];
const SHARD = '#1b1530', ARCANE = '#7f8cff';

const wing = {
  box: { left: 54, right: 6, top: 36, bottom: 32 },
  paint(ctx) {
    for (const [d, color] of [
      ['M0 0 Q-20 -30 -46 -30 Q-50 -14 -46 2 L-40 -3 L-39 13 L-32 6 L-29 20 L-22 11 L-17 23 L-11 12 L-4 18 Z', '#5a3d28'],
      ['M0 -2 Q-18 -25 -40 -26 Q-42 -12 -37 -2 L-31 -7 L-28 5 L-21 -2 L-16 9 L-10 1 L-3 8 Z', '#8a6240'],
      ['M0 -4 Q-14 -20 -31 -22 Q-31 -13 -25 -8 L-20 -12 L-16 -4 L-10 -9 L-3 -1 Z', '#cdb084']
    ]) part(ctx, shape(d), color, { depth: 2 });
  }
};

const blade = {
  box: { left: 6, right: 6, top: 26, bottom: 14 },
  paint(ctx) {
    part(ctx, shape('M-2.6 3 V-17 L0 -23 L2.6 -17 V3 Z'), '#aab2c4', { depth: 1.2 });
    part(ctx, shape('M-5 2 H5 V5 H-5 Z'), '#b58a3c', { depth: 0.8 });
    part(ctx, shape('M-1.4 5 h2.8 v6 h-2.8 z'), '#4a2b24', { depth: 0.6 });
  }
};

const horns = {
  box: { left: 34, right: 38, top: 98, bottom: -44 },
  paint(ctx) {
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(3, 0);
      ctx.scale(s, 1);
      part(ctx, shape('M9 -55 Q30 -56 26 -91 Q18 -76 7 -68 Z'), '#5a2026', { depth: 2.4 });
      stroke(ctx, shape('M17 -58 L20 -68 M22 -64 L23.4 -75'), INK, 1.2);
      ctx.restore();
    }
  }
};

const crown = {
  box: { left: 20, right: 20, top: 26, bottom: 8 },
  paint(ctx) {
    for (const [x, h, a] of [[-11, 13, -0.35], [11, 13, 0.35], [-5.6, 17, -0.14], [5.6, 17, 0.14], [0, 22, 0]]) {
      ctx.save();
      ctx.translate(x, 0);
      ctx.rotate(a);
      part(ctx, shape(`M-3.4 0 L-2.6 ${-h * 0.6} L0 ${-h} L2.6 ${-h * 0.6} L3.4 0 Z`), SHARD, { depth: 1.2 });
      stroke(ctx, shape(`M0 -2 V${-h * 0.75}`), ARCANE, 0.9);
      ctx.restore();
    }
    part(ctx, shape('M-14 -3 Q0 3 14 -3 L13 2 Q0 7 -13 2 Z'), '#332a55', { depth: 1.2 });
  }
};

const shoulders = {
  box: { left: 30, right: 32, top: 58, bottom: -22 },
  paint(ctx) {
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(1.5, 0);
      ctx.scale(s, 1);
      part(ctx, shape('M7 -42 L10 -49 L16 -47 L20 -53 L23 -44 L27 -40 L24 -31 L16 -29 L9 -33 Z'), '#7b7164', { depth: 3 });
      stroke(ctx, shape('M13 -44 L16 -38 L13 -34 M20 -45 L21 -38'), INK, 1.1);
      flat(ctx, oval(17, -39, 1.8, 2.4), '#ffb35c');
      ctx.restore();
    }
  }
};

// Parado, as asas caem fechadas como uma capa; correndo ou esquivando, elas se abrem.
const FOLDED = -1.4, OPEN = -0.12, FOLDED_SIZE = 0.8;
function drawWings(ctx, { p, t, scale }) {
  const speed = Math.min(1, Math.hypot(p.vx, p.vy) / 240), spread = p.dodgeT > 0 ? 1 : speed * 0.75;
  const flap = Math.sin(t * (2 + spread * 9)) * (0.03 + spread * 0.16);
  const sprite = bake('dom-asa', wing.box, scale, wing.paint);
  for (const s of [1, -1]) {
    ctx.save();
    ctx.translate(1 - s * 5, -40);
    const size = FOLDED_SIZE + (1 - FOLDED_SIZE) * spread;
    ctx.scale(s * size, size);
    ctx.rotate(FOLDED + (OPEN - FOLDED) * spread + flap);
    drawSprite(ctx, sprite);
    ctx.restore();
  }
}

// Gola de penas presa por um broche de ouro.
const collar = {
  box: { left: 24, right: 28, top: 52, bottom: -20 },
  paint(ctx) {
    for (const [x, a] of [[-13, 0.6], [-7, 0.3], [9, -0.3], [16, -0.6]]) {
      ctx.save();
      ctx.translate(x, -42);
      ctx.rotate(a);
      part(ctx, shape('M-4.4 -3 Q0 -6 4.4 -3 L3 7 L0 12 L-3 7 Z'), '#8a6240', { depth: 1.4 });
      ctx.restore();
    }
    part(ctx, oval(1.4, -35, 3.4), '#d8a63c', { depth: 1.2 });
    flat(ctx, oval(1.4, -35, 1.4), '#8c1c26');
  }
};

function drawCape(ctx, { p, t }) {
  const drag = Math.min(1, Math.hypot(p.vx, p.vy) / 260) * 12;
  const wave = i => Math.sin(t * 4 + i * 1.7) * 2.6;
  let hem = '';
  for (let i = 0; i <= 6; i++) hem += ` L${-29 - drag + i * 10} ${(i % 2 ? -7 : 2) + wave(i)}`;
  const cape = shape(`M-10 -44${hem} L12 -44 Z`);
  stroke(ctx, cape, INK, 3.4);
  flat(ctx, cape, '#1a1030');
  ctx.globalAlpha *= 0.7;
  stroke(ctx, shape(`M-8 -40 L${-16 - drag} ${-8 + wave(1)} M0 -40 L${-4 - drag * 0.6} ${-6 + wave(3)}`), '#6a45c8', 1.6);
}

function drawBlades(ctx, { t, scale }) {
  const sprite = bake('dom-lamina', blade.box, scale, blade.paint);
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(-27 + i * 3, -66 + i * 17 + Math.sin(t * 2.4 + i * 2) * 3);
    ctx.rotate(-0.5 - i * 0.35);
    drawSprite(ctx, sprite);
    ctx.restore();
  }
}

function drawMist(ctx, { t }) {
  for (let i = 0; i < 5; i++) {
    const life = (t * 0.5 + i / 5) % 1;
    ctx.save();
    ctx.globalAlpha *= Math.sin(life * Math.PI) * 0.6;
    glow(ctx, Math.sin(i * 2.3 + t) * 18, -2 - life * 16, 8 + life * 9, '#3fd99a');
    ctx.restore();
  }
}

function drawEyeFire(ctx, { t }) {
  for (const [x, y] of EYES) {
    const flick = Math.sin(t * 17 + x) * 1.6;
    glow(ctx, x, y, 9, 'rgba(255,110,30,0.8)');
    flat(ctx, shape(`M${x - 2.8} ${y + 1.4} Q${x - 4} ${y - 5} ${x - 6 + flick * 0.5} ${y - 12 - flick} Q${x + 1} ${y - 7} ${x + 2.8} ${y + 1.4} Z`), '#ff7a2b');
    flat(ctx, oval(x, y, 2.2, 1.6), '#fff0a8');
  }
}

function drawCrown(ctx, { t, scale, top }) {
  ctx.translate(3, -top + 7 + Math.sin(t * 2) * 1.6);
  glow(ctx, 0, -6, 24, 'rgba(127,140,255,0.5)');
  drawSprite(ctx, bake('dom-coroa', crown.box, scale, crown.paint));
}

const still = (key, look) => (ctx, { scale }) => drawSprite(ctx, bake(key, look.box, scale, look.paint));
const BEHIND = { bruma_cova: drawMist, capa_sombra: drawCape, asas_coruja: drawWings, laminas_general: drawBlades, chifres_pacto: still('dom-chifres', horns) };
const FRONT = { asas_coruja: still('dom-gola', collar), ombros_titan: still('dom-ombros', shoulders), olhos_chama: drawEyeFire, coroa_negra: drawCrown };

function drawLayer(ctx, layer, looks, info) {
  for (const id in layer) {
    if (!looks.includes(id)) continue;
    ctx.save();
    layer[id](ctx, info);
    ctx.restore();
  }
}
export const drawLooksBehind = (ctx, looks, info) => drawLayer(ctx, BEHIND, looks, info);
export const drawLooksFront = (ctx, looks, info) => drawLayer(ctx, FRONT, looks, info);

// O sangue negro corre por cima da pele e da roupa, sem sair da silhueta.
const VEINS = 'M2 -30 L-5 -36 L-3 -43 L-6 -49 M2 -30 L8 -36 L7 -43 L12 -48 M2 -30 L0 -20 L-6 -13 L-5 -5 M2 -30 L6 -19 L12 -14 L11 -6 M-5 -36 L-13 -33 L-16 -24 M8 -36 L15 -32 L18 -23 M0 -20 L4 -12';
export function paintVeins(ctx, bob) {
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  ctx.translate(0, bob);
  stroke(ctx, shape(VEINS), '#0d0716', 3.2);
  stroke(ctx, shape(VEINS), '#b05cff', 1.1);
  ctx.restore();
}
