import { clamp } from '../../data/utils.js';
import { bake, drawSprite } from '../engine/bake.js';
import { glow } from '../engine/ink.js';
import { warrior, sword } from '../characters/warrior.js';
import { deacon, deaconStaff } from '../characters/deacon.js';
import { priest, priestStaff } from '../characters/priest.js';
import { bishop, bishopStaff } from '../characters/bishop.js';
import { pope, popeStaff } from '../characters/pope.js';

const FIGURE_SCALE = 0.8;     // tamanho do desenho em relação ao mapa
const WALK_FRAMES = 8, IDLE_FRAMES = 6;
const REST_ANGLE = -1.05;     // espada erguida à frente do corpo
const SWING_ARC = 2.7;        // abertura do golpe, em radianos
const SWING_SHARE = 0.55;     // parte da duração do ataque gasta no golpe; o resto é recuo
const BLADE = 60;

const FIGURES = {
  guerreiro: { body: warrior, weapon: sword, hand: { x: 14, y: -24 }, drawWeapon: drawSword },
  diacono: { body: deacon, weapon: deaconStaff, hand: { x: 18, y: -23 }, drawWeapon: drawStaff },
  padre: { body: priest, weapon: priestStaff, hand: { x: 20, y: -23 }, drawWeapon: drawStaff },
  bispo: { body: bishop, weapon: bishopStaff, hand: { x: 20, y: -23 }, drawWeapon: drawStaff },
  papa: { body: pope, weapon: popeStaff, hand: { x: 24, y: -23 }, drawWeapon: drawStaff }
};

export const hasFigure = id => id in FIGURES;

function walkPose(p, t) {
  if (Math.hypot(p.vx, p.vy) > 20) {
    const frame = Math.floor(p.walkT * 13) % WALK_FRAMES;
    const phase = frame / WALK_FRAMES * Math.PI * 2;
    return { key: `anda-${frame}`, step: Math.sin(phase), bob: -Math.abs(Math.sin(phase)) * 1.8 };
  }
  const frame = Math.floor(t * 5) % IDLE_FRAMES;
  return { key: `parado-${frame}`, step: 0, bob: Math.sin(frame / IDLE_FRAMES * Math.PI * 2) * 0.7 };
}

function drawTrail(ctx, from, to, fade) {
  const ccw = to < from;
  ctx.globalAlpha = fade * 0.6;
  ctx.fillStyle = '#cfd6e6';
  ctx.beginPath();
  ctx.arc(0, 0, BLADE, from, to, ccw);
  ctx.arc(0, 0, BLADE * 0.55, to, from + (to - from) * 0.35, !ccw);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawSword(ctx, p, aim, sprite) {
  let angle = REST_ANGLE;
  if (p.spinT > 0) {
    const progress = 1 - p.spinT / p.spinDur;
    angle = aim + progress * Math.PI * 4;
    drawTrail(ctx, angle - 1.6, angle, 1 - progress * 0.5);
  } else if (p.attackAnim > 0) {
    const progress = 1 - p.attackAnim / p.attackDur;
    const side = p.combo % 2 === 0 ? -1 : 1;
    const start = aim - side * SWING_ARC / 2, end = aim + side * SWING_ARC / 2;
    const k = clamp(progress / SWING_SHARE, 0, 1);
    const swing = start + (end - start) * (1 - (1 - k) ** 3);
    const back = clamp((progress - SWING_SHARE) / (1 - SWING_SHARE), 0, 1);
    angle = swing + (REST_ANGLE - swing) * back * back;
    if (back < 1) drawTrail(ctx, start, swing, 1 - back);
  } else if (p.dashT > 0) {
    angle = aim;
  }
  ctx.rotate(angle);
  drawSprite(ctx, sprite);
}

// O cajado sobe, bate no chão e a ponta acende; parado, a luz só respira.
function drawStaff(ctx, p, aim, sprite, { tip }) {
  const progress = p.attackAnim > 0 ? 1 - p.attackAnim / p.attackDur : 1;
  const lift = Math.sin(clamp(progress / 0.4, 0, 1) * Math.PI);
  const flare = p.attackAnim > 0 ? (1 - progress) ** 2 : 0;
  ctx.translate(lift * 2, -lift * 9);
  ctx.rotate(lift * clamp(aim + 0.5, -0.1, 0.5));
  drawSprite(ctx, sprite);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha *= 0.22 + Math.sin(p.game.time * 3) * 0.07 + flare * 0.7;
  glow(ctx, tip.x, tip.y, 16 + flare * 26, tip.color);
}

// Desenha o herói com os pés em (0, 0). Ele olha para a mira, não para onde anda.
export function drawFigure(ctx, p, t) {
  const id = p.sub.id, { body, weapon, hand, drawWeapon } = FIGURES[id];
  const scale = p.game.pixelRatio * FIGURE_SCALE;
  const side = p.aimDir.x < 0 ? -1 : 1;
  const aim = Math.atan2(p.aimDir.y, p.aimDir.x * side);
  const pose = walkPose(p, t);
  ctx.save();
  ctx.scale(side * FIGURE_SCALE, FIGURE_SCALE);
  if (p.dashT > 0) ctx.rotate(0.16);
  drawSprite(ctx, bake(`${id}-${pose.key}`, body.box, scale, c => body.paint(c, pose), { flash: p.hurtT > 0.2 }));
  ctx.translate(hand.x, hand.y + pose.bob);
  drawWeapon(ctx, p, aim, bake(`${id}-arma`, weapon.box, scale, weapon.paint), weapon);
  ctx.restore();
}

export function drawFigurePortrait(ctx, id) {
  const { body } = FIGURES[id];
  const { y, scale } = body.portrait;
  ctx.translate(48, y);
  ctx.scale(scale, scale);
  drawSprite(ctx, bake(`${id}-retrato`, body.box, 2, c => body.paint(c, { step: 0, bob: 0 })));
}
