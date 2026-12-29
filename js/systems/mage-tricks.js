import { T } from '../data/constants.js';
import { Projectile } from '../entities/projectile.js';

// Truques dos itens de chefe nas mãos dos magos: todo ganho tem um risco.
const CRASH = { harm: 0.12, dizzy: 2 };
const SHADOW = { radius: 120, dmg: 1.6, harm: 0.03 };
const QUAKE = { radius: 130, dmg: 1.4, knock: 420, dizzy: 0.8 };
const EMBER_HARM = 0.02;
const BLADE = { chance: 0.25, betray: 0.1, dmg: 0.9, harm: 0.03, speed: 620 };

export const mageTricks = {
  mageLeap(angle, d) {
    const p = this.player, from = { x: p.x, y: p.y };
    const landed = this.teleport(angle, d.dist, d.color, p.hasTrick('voo'));
    if (p.hasTrick('sombra')) {
      this.trickBlast(from, SHADOW, '#8a5cff');
      this.hurtSelf(SHADOW.harm);
    }
    if (p.hasTrick('abalo')) {
      this.trickBlast(p, QUAKE, '#d8b27a');
      this.shake += 8;
      p.dizzyT = Math.max(p.dizzyT, QUAKE.dizzy);
    }
    if (!landed) {
      this.hurtSelf(CRASH.harm);
      p.dizzyT = CRASH.dizzy;
      this.text(p.x, p.y - 44, 'Errou o pulo!', '#ffb35c', 17);
      this.shake += 7;
      this.sfx.hurt();
    }
  },

  trickBlast({ x, y }, { radius, dmg, knock = 0 }, color) {
    const amount = this.calcStatDmg(T.MAGIC, dmg);
    for (const m of [...this.monsters]) {
      const d = Math.hypot(m.x - x, m.y - y) || 1;
      if (m.dying || m.dead || d > radius + m.w / 2) continue;
      m.vx += (m.x - x) / d * knock;
      m.vy += (m.y - y) / d * knock;
      this.damageMonster(m, amount, T.MAGIC);
    }
    this.ring(x, y, radius, 0.45, color, 6);
    this.burst(x, y, color, 22, 260);
  },

  // O preço do truque nunca mata: deixa pelo menos 1 de vida.
  hurtSelf(part) {
    const p = this.player, cost = Math.ceil(p.maxHp * part);
    if (this.cheats.hp || this.cheats.ghost) return;
    p.hp = Math.max(1, p.hp - cost);
    p.hurtT = 0.3;
    this.text(p.x, p.y - 20, `-${cost}`, '#c86bff', 15);
  },

  emberPrice() { if (this.player.hasTrick('brasa')) this.hurtSelf(EMBER_HARM); },

  tryLooseBlade() {
    const p = this.player;
    if (!p.hasTrick('lamina') || Math.random() > BLADE.chance) return;
    if (Math.random() < BLADE.betray) {
      this.hurtSelf(BLADE.harm);
      return;
    }
    this.projectiles.push(new Projectile({
      x: p.x, y: p.y - 24, vx: p.aimDir.x * BLADE.speed, vy: p.aimDir.y * BLADE.speed, dmg: this.calcStatDmg(T.MAGIC, BLADE.dmg),
      type: T.MAGIC, color: '#dfe6f5', size: 10, life: 1.6, owner: 'player', trail: true, homing: true
    }));
  }
};
