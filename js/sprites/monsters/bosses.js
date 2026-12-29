import { render, bakeAway, drawSprite } from '../engine/bake.js';
import { krol } from '../characters/bosses/krol.js';
import { boneKing } from '../characters/bosses/bone-king.js';
import { titan } from '../characters/bosses/titan.js';
import { mastema } from '../characters/bosses/mastema.js';
import { tarraske } from '../characters/bosses/tarraske.js';
import { ophanim } from '../characters/bosses/ophanim.js';

const WALK_FRAMES = 8;
const RAISE_TIME = 0.35; // acima disto o chefe prepara o golpe; abaixo, ele já desceu a arma

const BOSSES = {
  krol_chefe: { body: krol, size: 0.85 },
  gere_osso: { body: boneKing, size: 0.85 },
  titan: { body: titan, size: 1 },
  demonio: { body: mastema, size: 1 },
  general: { body: tarraske, size: 1 },
  arcano: { body: ophanim, size: 1 }
};

export const isBossFigure = id => id in BOSSES;

export function bossHeight(id) { return BOSSES[id].body.height * BOSSES[id].size; }

function poseKey(m, t) {
  if (m.stunned > 0 && m.aggro > 0) return m.stunned > RAISE_TIME ? 'raise' : 'slam';
  const moving = Math.hypot(m.vx, m.vy) > 12;
  return `${moving ? 'anda' : 'parado'}-${Math.floor(t * (moving ? 10 : 4)) % WALK_FRAMES}`;
}

function poseOf(key) {
  const [move, frame] = key.split('-');
  if (frame === undefined) return { pose: key, step: 0, bob: 0 };
  const phase = frame / WALK_FRAMES * Math.PI * 2;
  if (move === 'anda') return { pose: 'move', step: Math.sin(phase), bob: -Math.abs(Math.sin(phase)) * 3 };
  return { pose: 'move', step: 0, bob: Math.sin(phase) * 1.4 };
}

// Roda no Worker.
export function renderBoss({ id, pose, scale, flash }) {
  const { body } = BOSSES[id];
  return render(body.box, scale, ctx => body.paint(ctx, poseOf(pose)), { flash, outline: 2.2 });
}

const prepared = new Set();
const bossSprite = (id, pose, scale, flash, priority) => bakeAway(`${id}-${pose}`, { type: 'boss', id, pose, scale, flash }, priority);

function prepare(id, scale) {
  if (prepared.has(`${id}-${scale}`)) return;
  prepared.add(`${id}-${scale}`);
  const frames = Array.from({ length: WALK_FRAMES }, (_, i) => i);
  for (const pose of ['parado-0', 'raise', 'slam', ...frames.map(i => `anda-${i}`), ...frames.map(i => `parado-${i}`)]) bossSprite(id, pose, scale, false, 2);
}

// Desenha o chefe com os pés em (0, 0).
export function drawBoss(ctx, m, t, pixelRatio) {
  const id = m.def.id, { body, size } = BOSSES[id], scale = pixelRatio * size;
  if (body.draw) { body.draw(ctx, m, t, scale); return; }
  prepare(id, scale);
  const sprite = bossSprite(id, poseKey(m, t), scale, m.hitT > 0, 0) || m.lastSprite;
  if (!sprite) return;
  m.lastSprite = sprite;
  ctx.save();
  ctx.scale(m.facing < 0 ? -size : size, size);
  drawSprite(ctx, sprite);
  ctx.restore();
}
