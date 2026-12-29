import { render, bakeAway, drawSprite } from '../engine/bake.js';
import { goblin, archer } from '../characters/monsters/goblins.js';
import { wolf, bat, bomber } from '../characters/monsters/forest.js';
import { rat, boar, crocodile, werewolf, minotaur } from '../characters/monsters/beasts.js';
import { crow, eagle, gargoyle, drake } from '../characters/monsters/winged.js';
import { slime, sludge, wisp, spider } from '../characters/monsters/oozes.js';
import { skeleton, zombie, mummy, deadKnight, necromancer, nightPriest, wraith, arcaneSpectre } from '../characters/monsters/undead.js';
import { scarecrow, shaman, imp, homunculus, loyalist, arquebusier } from '../characters/monsters/cursed.js';
import { golem, stoneGiant } from '../characters/monsters/stone.js';

const WALK_FRAMES = 6;
const MOVING = 12;

// `size` é a altura do desenho em relação à área de colisão do monstro.
const FIGURES = {
  slime: { body: slime, size: 1.15 }, rato: { body: rat, size: 1.25 }, bat: { body: { ...bat, height: 42, fly: true }, size: 1.7 },
  wolf: { body: { ...wolf, height: 44 }, size: 1.2 }, goblin: { body: { ...goblin, height: 42 }, size: 1.4 }, archer: { body: { ...archer, height: 46 }, size: 1.55 },
  bomber: { body: { ...bomber, height: 44 }, size: 1.5 }, spider: { body: spider, size: 1.15 }, wraith: { body: wraith, size: 1.85 },
  skeleton: { body: skeleton, size: 1.6 }, golem: { body: golem, size: 1.5 }, shaman: { body: shaman, size: 1.7 },
  espantalho: { body: scarecrow, size: 1.6 }, javali: { body: boar, size: 1.05 }, aguia: { body: eagle, size: 1.7 }, crocodilo: { body: crocodile, size: 0.72 },
  lodo_corrupto: { body: sludge, size: 1.4 }, fogo_fatuo: { body: wisp, size: 1.6 }, zumbi: { body: zombie, size: 1.45 }, corvo: { body: crow, size: 1.6 },
  necromante: { body: necromancer, size: 1.85 }, gargula: { body: gargoyle, size: 1.55 }, morteiro: { body: deadKnight, size: 1.5 }, mumia: { body: mummy, size: 1.45 },
  minotauro: { body: minotaur, size: 1.45 }, demoninho: { body: imp, size: 1.6 }, soldado_leal: { body: loyalist, size: 1.5 }, guarda_arquebus: { body: arquebusier, size: 1.7 },
  espectro_arcano: { body: arcaneSpectre, size: 1.8 }, homunculo: { body: homunculus, size: 1.6 },
  lobisomem: { body: werewolf, size: 1.45 }, gigante_pedra: { body: stoneGiant, size: 1.35 }, sacerdote_necro: { body: nightPriest, size: 2 }, dragao_bebe: { body: drake, size: 1.35 }
};

// Folga para o contorno e os brilhos não serem cortados na borda da imagem.
for (const { body } of Object.values(FIGURES)) {
  const { left, right, top, bottom } = body.box;
  body.box = { left: left + 10, right: right + 10, top: top + 14, bottom: bottom + 3 };
}

export const figureHeight = def => def.size * FIGURES[def.id].size;

const STILL = 'parado';

function poseKey(m, t, fly) {
  const moving = fly || Math.hypot(m.vx, m.vy) > MOVING;
  return moving ? Math.floor(t * (fly ? 9 : 10) + m.pose) % WALK_FRAMES : STILL;
}

function poseOf(key) {
  if (key === STILL) return { step: 0, bob: 0, wing: 0, pulse: 0.5 };
  const phase = key / WALK_FRAMES * Math.PI * 2;
  return { step: Math.sin(phase), bob: -Math.abs(Math.sin(phase)) * 2, wing: Math.sin(phase), pulse: (1 + Math.sin(phase)) / 2 };
}

// Roda no Worker.
export function renderFigure({ id, pose, scale, size, flash }) {
  const { body } = FIGURES[id];
  return render(body.box, scale, ctx => body.paint(ctx, poseOf(pose)), { flash, outline: 1.4 / size });
}

const prepared = new Set();
const figureSprite = (id, pose, scale, size, flash, priority) => bakeAway(`bicho-${id}-${pose}`, { type: 'figure', id, pose, scale, size, flash }, priority);

// No primeiro encontro com um monstro, pede todos os passos dele de uma vez.
function prepare(id, scale, size) {
  if (prepared.has(`${id}-${scale}`)) return;
  prepared.add(`${id}-${scale}`);
  for (const flash of [false, true]) for (const pose of [STILL, 0, 1, 2, 3, 4, 5]) figureSprite(id, pose, scale, size, flash, flash ? 4 : 2);
}

// Desenha o monstro com os pés em (0, 0).
export function drawFigure(ctx, m, t, pixelRatio) {
  const def = m.def, { body } = FIGURES[def.id];
  if (m.pose === undefined) m.pose = Math.random() * WALK_FRAMES; // cada um no próprio passo
  const size = figureHeight(def) / body.height, scale = pixelRatio * size, pose = poseKey(m, t, body.fly);
  prepare(def.id, scale, size);
  const sprite = figureSprite(def.id, pose, scale, size, m.hitT > 0, 0) || m.lastSprite;
  if (!sprite) return;
  m.lastSprite = sprite;
  ctx.save();
  // respiração de quem está parado, sem gerar outra imagem
  ctx.scale(m.facing < 0 ? -size : size, size * (pose === STILL ? 1 + Math.sin(t * 3 + m.pose) * 0.02 : 1));
  drawSprite(ctx, sprite);
  ctx.restore();
}
