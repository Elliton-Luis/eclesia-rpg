import { clamp } from '../../data/utils.js';
import { bake, drawSprite } from '../engine/bake.js';
import { warrior, sword } from '../characters/warrior.js';

const FIGURE_SCALE = 0.8;     // tamanho do desenho em relação ao mapa
const WALK_FRAMES = 8, IDLE_FRAMES = 6;
const HAND = { x: 14, y: -24 };
const REST_ANGLE = -1.05;     // espada erguida à frente do corpo
const SWING_ARC = 2.7;        // abertura do golpe, em radianos
const SWING_SHARE = 0.55;     // parte da duração do ataque gasta no golpe; o resto é recuo
const BLADE = 60;

function bodySprite(p, t, scale) {
  const flash = p.hurtT > 0.2;
  if (Math.hypot(p.vx, p.vy) > 20) {
    const frame = Math.floor(p.walkT * 13) % WALK_FRAMES;
    const phase = frame / WALK_FRAMES * Math.PI * 2;
    const pose = { step: Math.sin(phase), bob: -Math.abs(Math.sin(phase)) * 1.8 };
    return bake(`cavaleiro-anda-${frame}`, warrior.box, scale, ctx => warrior.paint(ctx, pose), { flash });
  }
  const frame = Math.floor(t * 5) % IDLE_FRAMES;
  const pose = { step: 0, bob: Math.sin(frame / IDLE_FRAMES * Math.PI * 2) * 0.7 };
  return bake(`cavaleiro-parado-${frame}`, warrior.box, scale, ctx => warrior.paint(ctx, pose), { flash });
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

function drawSword(ctx, p, aim, scale) {
  const blade = bake('espada-do-templo', sword.box, scale, sword.paint);
  let angle = REST_ANGLE;
  ctx.save();
  ctx.translate(HAND.x, HAND.y);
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
  drawSprite(ctx, blade);
  ctx.restore();
}

// Desenha o cavaleiro com os pés em (0, 0). Ele olha para a mira, não para onde anda.
export function drawKnight(ctx, p, t) {
  const scale = p.game.pixelRatio * FIGURE_SCALE;
  const side = p.aimDir.x < 0 ? -1 : 1;
  const aim = Math.atan2(p.aimDir.y, p.aimDir.x * side);
  ctx.save();
  ctx.scale(side * FIGURE_SCALE, FIGURE_SCALE);
  if (p.dashT > 0) ctx.rotate(0.16);
  drawSprite(ctx, bodySprite(p, t, scale));
  drawSword(ctx, p, aim, scale);
  ctx.restore();
}

export function drawKnightPortrait(ctx, scale) {
  drawSprite(ctx, bake('cavaleiro-retrato', warrior.box, scale, c => warrior.paint(c, { step: 0, bob: 0 })));
}
