import { bake, drawSprite } from '../engine/bake.js';
import { krol } from '../characters/bosses/krol.js';
import { boneKing } from '../characters/bosses/bone-king.js';
import { titan } from '../characters/bosses/titan.js';
import { mastema } from '../characters/bosses/mastema.js';
import { tarraske } from '../characters/bosses/tarraske.js';
import { devourer } from '../characters/bosses/devourer.js';

const WALK_FRAMES = 8;
const RAISE_TIME = 0.35; // acima disto o chefe prepara o golpe; abaixo, ele já desceu a arma

const BOSSES = {
  krol_chefe: { body: krol, size: 0.85 },
  gere_osso: { body: boneKing, size: 0.85 },
  titan: { body: titan, size: 1 },
  demonio: { body: mastema, size: 1 },
  general: { body: tarraske, size: 1 },
  arcano: { body: devourer, size: 1 }
};

export const isBossFigure = id => id in BOSSES;

export function bossHeight(id) { return BOSSES[id].body.height * BOSSES[id].size; }

function bossPose(m, t) {
  if (m.stunned > 0 && m.aggro > 0) {
    const pose = m.stunned > RAISE_TIME ? 'raise' : 'slam';
    return { key: pose, pose, step: 0, bob: 0 };
  }
  const moving = Math.hypot(m.vx, m.vy) > 12;
  const frame = Math.floor(t * (moving ? 10 : 4)) % WALK_FRAMES;
  const phase = frame / WALK_FRAMES * Math.PI * 2;
  if (moving) return { key: `anda-${frame}`, pose: 'move', step: Math.sin(phase), bob: -Math.abs(Math.sin(phase)) * 3 };
  return { key: `parado-${frame}`, pose: 'move', step: 0, bob: Math.sin(phase) * 1.4 };
}

// Desenha o chefe com os pés em (0, 0).
export function drawBoss(ctx, m, t, scale) {
  const id = m.def.id, { body, size } = BOSSES[id];
  const pose = bossPose(m, t);
  const sprite = bake(`${id}-${pose.key}`, body.box, scale * size, c => body.paint(c, pose), { flash: m.hitT > 0, outline: 2.2 });
  ctx.save();
  ctx.scale(m.facing < 0 ? -size : size, size);
  drawSprite(ctx, sprite);
  ctx.restore();
}
