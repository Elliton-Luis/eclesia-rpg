import { bake, drawSprite } from '../engine/bake.js';
import { INK, part, flat, stroke, shape, oval, glow } from '../engine/ink.js';
import { SKIN, shoes, robe, sleeve, hand } from '../characters/clergy-parts.js';
import { deacon, deaconStaff } from '../characters/deacon.js';
import { priest, priestStaff } from '../characters/priest.js';
import { bishop, bishopStaff } from '../characters/bishop.js';
import { pope, popeStaff } from '../characters/pope.js';
import { HEADGEAR, PROPS, EXTRAS } from './gear.js';
import { lookOf } from './looks.js';

const SCALE = 0.74;
const FEET = 20;
const BOX = { left: 40, right: 46, top: 100, bottom: 6 };

const CLERGY = {
  capela: [deacon, deaconStaff, 18],
  padre: [priest, priestStaff, 20],
  bispo: [bishop, bishopStaff, 20],
  papa: [pope, popeStaff, 24]
};

function face(ctx, look) {
  part(ctx, shape('M-6 -46 Q-8 -62 4 -63 Q15 -62 14 -50 Q13 -41 6 -39 Q-2 -39 -6 -46 Z'), SKIN, { depth: 3 });
  if (look.hair) HEADGEAR.long(ctx, look.hair);
  if (look.beard) part(ctx, shape('M-7 -52 L-3 -47 L3 -46 L14 -47 L13 -39 L8 -34 L4 -31 L-1 -36 L-6 -40 Z'), look.beard, { depth: 2.4 });
  part(ctx, shape('M13 -52 l3.6 4 l-3.4 1.4 z'), SKIN, { depth: 0.8, line: 0.9 });
  flat(ctx, oval(3.6, -52, 1.5, 2), INK);
  flat(ctx, oval(10.6, -52, 1.4, 2), INK);
  stroke(ctx, shape('M0.6 -56 L5.6 -55 M13 -56 L9 -55'), INK, 1.5);
  stroke(ctx, shape('M5.4 -44.4 H10.4'), INK, 1.2);
}

function paintPerson(ctx, look) {
  const extras = list => (list || []).forEach(name => EXTRAS[name](ctx, look.shawl));
  shoes(ctx, 0);
  ctx.save();
  ctx.scale(look.wide || 1, 1);
  extras(look.behind);
  robe(ctx, look.robe, { step: 0, half: 13, hem: -7 });
  extras(look.under);
  part(ctx, shape('M-10.6 -27 Q0 -24 11.6 -27 L11.6 -23.4 Q0 -20.4 -10.6 -23.4 Z'), '#3f2a24', { depth: 1 });
  sleeve(ctx, -1, look.robe, '#2f2530');
  hand(ctx, -15, -20);
  extras(look.over);
  ctx.scale(1 / (look.wide || 1), 1);
  face(ctx, look);
  HEADGEAR[look.head](ctx, look.headColor);
  sleeve(ctx, 1, look.robe, '#2f2530');
  if (look.prop) PROPS[look.prop](ctx);
  hand(ctx, 18, -21);
  ctx.restore();
}

function paintAngel(ctx) {
  ctx.translate(0, -6);
  glow(ctx, 0, -42, 62, 'rgba(190,215,255,0.5)');
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.scale(s, 1);
    for (const [len, a] of [[52, 0.5], [50, 0.15], [44, -0.2], [36, -0.55]]) {
      ctx.save();
      ctx.translate(8, -40);
      ctx.rotate(-a);
      part(ctx, shape(`M0 -6 Q${len * 0.6} -14 ${len} -2 Q${len * 0.6} 8 0 6 Z`), '#a9afc0', { depth: 2.4 });
      ctx.restore();
    }
    ctx.restore();
  }
  robe(ctx, '#9da3b8', { step: 0, half: 13, hem: -7 });
  sleeve(ctx, 1, '#9da3b8', '#b58a3c');
  sleeve(ctx, -1, '#9da3b8', '#b58a3c');
  part(ctx, shape('M-6 -44 Q-8 -62 4 -63 Q15 -62 14 -50 Q13 -39 4 -38 Q-3 -38 -6 -44 Z'), '#c9c2b4', { depth: 3 });
  // olhos vendados: o anjo vê sem eles
  part(ctx, shape('M-7 -55 L15 -54 L14.6 -48.6 L-6.6 -49.4 Z'), '#b58a3c', { depth: 1.2 });
  HEADGEAR.long(ctx, '#8d7a55');
  glow(ctx, 3, -76, 26, 'rgba(255,215,110,0.7)');
  stroke(ctx, oval(3, -76, 15, 5), INK, 5);
  stroke(ctx, oval(3, -76, 15, 5), '#e8c777', 2.8);
}

function drawSeal(ctx, n, t) {
  const pulse = Math.sin(t * 3 + n.px * 0.01);
  glow(ctx, 0, -18, 46 + pulse * 6, n.color);
  ctx.save();
  ctx.translate(0, -18);
  for (const [r, speed, sides] of [[20, 0.5, 3], [20, -0.5, 3], [26, 0.25, 8]]) {
    ctx.save();
    ctx.rotate(t * speed);
    let d = '';
    for (let i = 0; i < sides; i++) d += `${i ? 'L' : 'M'}${Math.cos(i / sides * Math.PI * 2) * r} ${Math.sin(i / sides * Math.PI * 2) * r} `;
    stroke(ctx, shape(`${d}Z`), INK, 4.4);
    stroke(ctx, shape(`${d}Z`), n.accent || n.color, 1.8);
    ctx.restore();
  }
  ctx.restore();
}

function drawPerson(ctx, n, t, scale) {
  // respiração: a figura cresce um pouco a partir dos pés, sem gerar outra imagem
  ctx.scale(1, 1 + Math.sin(t * 2.4 + n.px * 0.01) * 0.012);
  const rank = n.kind === 'pope' ? 'papa' : n.kind === 'church' ? n.rank || 'padre' : null;
  if (rank) {
    const [body, staff, handX] = CLERGY[rank] || CLERGY.padre;
    drawSprite(ctx, bake(`npc-${rank}`, body.box, scale, c => body.paint(c, { step: 0, bob: 0 })));
    drawSprite(ctx, bake(`npc-${rank}-cajado`, staff.box, scale, staff.paint), handX, -23);
    return;
  }
  if (n.kind === 'anjo') {
    drawSprite(ctx, bake('npc-anjo', { left: 70, right: 70, top: 100, bottom: 6 }, scale, paintAngel));
    return;
  }
  const look = lookOf(n);
  drawSprite(ctx, bake(`npc-${n.id}`, BOX, scale, c => paintPerson(c, look)));
}

function paintName(ctx, name) {
  ctx.font = '700 11px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(16,10,24,0.85)';
  ctx.strokeText(name, 0, 0);
  ctx.fillStyle = '#e9dcc0';
  ctx.fillText(name, 0, 0);
}

function drawName(ctx, name) {
  const half = name.length * 4 + 8, scale = ctx.getTransform().a;
  drawSprite(ctx, bake(`nome-${name}`, { left: half, right: half, top: 14, bottom: 6 }, scale, c => paintName(c, name), { outline: 0 }), 0, 35);
}

export function drawNpc(ctx, n, t, player) {
  ctx.save();
  ctx.translate(n.px, n.py);
  if (n.kind === 'seal') {
    drawSeal(ctx, n, t);
  } else {
    ctx.fillStyle = 'rgba(12,8,24,0.35)';
    ctx.beginPath();
    ctx.ellipse(0, FEET, 15, 5, 0, 0, 6.283);
    ctx.fill();
    // cada personagem se vira para o jogador
    const size = SCALE * (lookOf(n).size || 1), side = player && player.x < n.px ? -1 : 1;
    ctx.save();
    ctx.translate(0, FEET);
    ctx.scale(size * side, size);
    drawPerson(ctx, n, t, ctx.getTransform().d);
    ctx.restore();
    if (n.confessed && player && player.sub.casta === 'clero') {
      ctx.globalAlpha = 0.7 + Math.sin(t * 5) * 0.3;
      part(ctx, shape('M0 -46 L-6 -56 L6 -56 Z'), '#e8c777', { depth: 1.4 });
      ctx.globalAlpha = 1;
    }
  }
  drawName(ctx, n.name);
  ctx.restore();
}

const portraits = new Map();
const PORTRAIT_SIZE = 208, PORTRAIT_SCALE = 2.5;

export function npcPortrait(n) {
  if (!portraits.has(n.id)) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = PORTRAIT_SIZE;
    const ctx = canvas.getContext('2d');
    ctx.translate(PORTRAIT_SIZE / 2 - 4, PORTRAIT_SIZE + 14);
    ctx.scale(PORTRAIT_SCALE, PORTRAIT_SCALE);
    drawPerson(ctx, n, 0, PORTRAIT_SCALE);
    portraits.set(n.id, canvas.toDataURL());
  }
  return portraits.get(n.id);
}
