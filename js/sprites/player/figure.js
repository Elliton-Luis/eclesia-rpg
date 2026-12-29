import { clamp } from '../../data/utils.js';
import { bake, drawSprite } from '../engine/bake.js';
import { INK, glow, shape, stroke } from '../engine/ink.js';
import { SKINS } from '../../data/skins.js';
import { dyed } from '../engine/dye.js';
import { drawLooksBehind, drawLooksFront, paintVeins } from './looks.js';
import { warrior, sword } from '../characters/warrior.js';
import { deacon, deaconStaff } from '../characters/deacon.js';
import { priest, priestStaff } from '../characters/priest.js';
import { bishop, bishopStaff } from '../characters/bishop.js';
import { pope, popeStaff } from '../characters/pope.js';
import { archer, bow, arrow } from '../characters/archer.js';
import { inventor, hammer } from '../characters/inventor.js';
import { elementalist, fireOrb, psychic, psychicOrb, blesser, lightBook } from '../characters/mages.js';

const FIGURE_SCALE = 0.8;     // tamanho do desenho em relação ao mapa
const WALK_FRAMES = 8, IDLE_FRAMES = 6;
const REST_ANGLE = -1.05;     // espada erguida à frente do corpo
const SWING_ARC = 2.7;        // abertura do golpe, em radianos
const SWING_SHARE = 0.55;     // parte da duração do ataque gasta no golpe; o resto é recuo
const BLADE = 60;

const FIGURES = {
  guerreiro: { body: warrior, weapon: sword, hand: { x: 14, y: -24 }, drawWeapon: drawSword },
  arqueiro: { body: archer, weapon: bow, hand: { x: 19, y: -27 }, drawWeapon: drawBow },
  inventor: { body: inventor, weapon: hammer, hand: { x: 16, y: -23 }, drawWeapon: drawSword },
  elemental: { body: elementalist, weapon: fireOrb, hand: { x: 27, y: -30 }, drawWeapon: drawFloating },
  psiquico: { body: psychic, weapon: psychicOrb, hand: { x: 28, y: -34 }, drawWeapon: drawFloating },
  abencoador: { body: blesser, weapon: lightBook, hand: { x: 24, y: -26 }, drawWeapon: drawFloating },
  diacono: { body: deacon, weapon: deaconStaff, hand: { x: 18, y: -23 }, drawWeapon: drawStaff },
  padre: { body: priest, weapon: priestStaff, hand: { x: 20, y: -23 }, drawWeapon: drawStaff },
  bispo: { body: bishop, weapon: bishopStaff, hand: { x: 20, y: -23 }, drawWeapon: drawStaff },
  papa: { body: pope, weapon: popeStaff, hand: { x: 24, y: -23 }, drawWeapon: drawStaff }
};

// O corpo gira em torno do próprio centro, encolhido e um pouco fora do chão.
const ROLL_CENTER = -28, ROLL_TUCK = 0.8, ROLL_HOP = 12;
function applyDodge(ctx, p, side) {
  const progress = 1 - p.dodgeT / p.dodge.dur;
  if (p.dodge.speed) {
    const spin = (p.dodgeDir.x < 0 ? -1 : 1) * side;
    ctx.translate(0, ROLL_CENTER - Math.sin(progress * Math.PI) * ROLL_HOP);
    ctx.rotate(progress * Math.PI * 2 * spin);
    ctx.scale(ROLL_TUCK, ROLL_TUCK);
    ctx.translate(0, -ROLL_CENTER);
  } else if (p.dodge.dist) {
    // o mago reaparece como um risco de luz que se abre
    ctx.globalAlpha *= 0.3 + progress * 0.7;
    ctx.scale(0.15 + 0.85 * progress, 1.35 - 0.35 * progress);
  }
}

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

// O arco segue a mira. A corda recua com a carga e a flecha some logo após o tiro.
function drawBow(ctx, p, aim, sprite, { tips }) {
  const charge = p.charging && p.chargeMax > 0 ? 1 - Math.max(0, p.chargeT) / p.chargeMax : 0;
  const progress = p.attackAnim > 0 ? 1 - p.attackAnim / p.attackDur : 1;
  const pull = p.charging ? -12 - charge * 9 : progress < 1 ? tips.x - 8 * progress : -11;
  ctx.rotate(aim);
  const string = shape(`M${tips.x} ${-tips.y} L${pull} 0 L${tips.x} ${tips.y}`);
  stroke(ctx, string, INK, 2.2);
  stroke(ctx, string, '#cfc2a2', 1);
  if (progress > 0.5) drawSprite(ctx, bake('arqueiro-flecha', arrow.box, sprite.scale, arrow.paint), pull + 8, 0);
  drawSprite(ctx, sprite);
  if (charge > 0) glow(ctx, pull + 42, 0, 8 + charge * 16, 'rgba(255,225,130,0.9)');
}

// Orbes e livro flutuam ao lado do mago e avançam na direção do tiro.
function drawFloating(ctx, p, aim, sprite, { tip }) {
  const progress = p.attackAnim > 0 ? 1 - p.attackAnim / p.attackDur : 1;
  const thrust = Math.sin(clamp(progress, 0, 1) * Math.PI) * 9, flare = p.attackAnim > 0 ? (1 - progress) ** 2 : 0;
  ctx.translate(Math.cos(aim) * thrust, Math.sin(aim) * thrust + Math.sin(p.game.time * 2.6) * 2);
  drawSprite(ctx, sprite);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha *= 0.2 + Math.sin(p.game.time * 3) * 0.07 + flare * 0.7;
  glow(ctx, tip.x, tip.y, 16 + flare * 24, tip.color);
}

// Desenha o herói com os pés em (0, 0). Ele olha para a mira, não para onde anda.
export function drawFigure(ctx, p, t) {
  const id = p.sub.id, { body, weapon, hand, drawWeapon } = FIGURES[id];
  const scale = p.game.pixelRatio * FIGURE_SCALE;
  const side = p.aimDir.x < 0 ? -1 : 1;
  const aim = Math.atan2(p.aimDir.y, p.aimDir.x * side);
  const pose = walkPose(p, t), dodging = p.dodgeT > 0;
  if (dodging && p.dodge.haste) Object.assign(pose, { key: `prece-${pose.key}`, pray: true });
  ctx.save();
  ctx.scale(side * FIGURE_SCALE, FIGURE_SCALE);
  if (p.dashT > 0) ctx.rotate(0.16);
  if (dodging) applyDodge(ctx, p, side);
  const { aura, ghost } = SKINS[p.skin] || {};
  if (aura) glow(ctx, 0, -6, 34 + Math.sin(t * 2.4) * 4, `${aura}66`);
  if (ghost) ctx.globalAlpha *= ghost;
  const looks = p.looks(), info = { p, t, scale, top: body.box.top }, veins = looks.includes('veias_negras');
  if (looks.length) drawLooksBehind(ctx, looks, info);
  const paint = c => {
    c.save();
    dyed(p.skin, x => body.paint(x, pose))(c);
    c.restore();
    if (veins) paintVeins(c, pose.bob);
  };
  drawSprite(ctx, bake(`${id}-${p.skin || ''}-${pose.key}${veins ? '-veias' : ''}`, body.box, scale, paint, { flash: p.hurtT > 0.2 }));
  if (looks.length) drawLooksFront(ctx, looks, info);
  if (!dodging) {
    ctx.translate(hand.x, hand.y + pose.bob);
    drawWeapon(ctx, p, aim, bake(`${id}-${p.skin || ''}-arma`, weapon.box, scale, dyed(p.skin, weapon.paint)), weapon);
  }
  ctx.restore();
}

export function drawFigurePortrait(ctx, id, skin = null) {
  const { body } = FIGURES[id];
  const { y, scale } = body.portrait;
  ctx.translate(48, y);
  ctx.scale(scale, scale);
  drawSprite(ctx, bake(`${id}-${skin || ''}-retrato`, body.box, 2, dyed(skin, c => body.paint(c, { step: 0, bob: 0 }))));
}
