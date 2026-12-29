import { Particle } from '../entities/effects.js';
import { rand } from '../data/utils.js';

const TELEPORT_STEPS = 20;

export const dodge = {
  startDodge() {
    const p = this.player, d = p.dodge;
    if (p.dodgeCd > 0 || p.dodgeT > 0 || p.dashT > 0) return;
    p.dodgeT = d.dur;
    p.dodgeCd = d.cd;
    p.charging = false;
    const angle = this.dodgeAngle();
    p.dodgeDir = { x: Math.cos(angle), y: Math.sin(angle) };
    if (d.dist) this.teleport(angle, d.dist, d.color);
    else if (d.haste) this.divineLight(d);
    else this.sfx.dash();
  },

  // Quem anda esquiva para onde anda; quem está parado esquiva para a mira.
  dodgeAngle() {
    const { mv, aimAng } = this.player;
    return mv.x || mv.y ? Math.atan2(mv.y, mv.x) : aimAng;
  },

  // Direção das habilidades de teleporte: o cursor vem antes do movimento.
  castAngle() {
    const p = this.player;
    if (this.mouseActive) return Math.atan2(this.aim.y - p.y, this.aim.x - p.x);
    if (p.mv.x || p.mv.y) return Math.atan2(p.mv.y, p.mv.x);
    return p.facing > 0 ? 0 : Math.PI;
  },

  // Para antes da primeira parede: o teleporte não atravessa construções.
  teleport(angle, distance, color) {
    const p = this.player, from = { x: p.x, y: p.y };
    for (let i = 1; i <= TELEPORT_STEPS; i++) {
      const x = from.x + Math.cos(angle) * distance * i / TELEPORT_STEPS;
      const y = from.y + Math.sin(angle) * distance * i / TELEPORT_STEPS;
      if (this.world.solidBox({ x: x - p.w / 2, y: y - p.h / 2, w: p.w, h: p.h })) break;
      p.x = x;
      p.y = y;
    }
    for (const { x, y } of [from, p]) {
      this.burst(x, y, color, 14, 190);
      this.ring(x, y, 34, 0.35, color, 4);
    }
    this.sfx.dash();
  },

  divineLight(d) {
    const p = this.player;
    this.ring(p.x, p.y + p.h / 2, 90, 0.6, d.color, 4);
    this.burst(p.x, p.y, '#fff6d8', 18, 200);
    this.sfx.holy();
  },

  dodgeTick(dt) {
    const p = this.player;
    p.dodgeCd = Math.max(0, p.dodgeCd - dt);
    if (p.dodgeT <= 0) return;
    p.dodgeT = Math.max(0, p.dodgeT - dt);
    const feet = p.y + p.h / 2;
    if (p.dodge.speed && Math.random() < 0.5) {
      this.particles.push(new Particle({ x: p.x + rand(-8, 8), y: feet, vx: -p.dodgeDir.x * 50, vy: rand(-30, -8), life: 0.4, color: '#9c8566', size: rand(3, 6) }));
    } else if (p.dodge.haste && Math.random() < 0.3) {
      this.particles.push(new Particle({ x: p.x + rand(-14, 14), y: feet - rand(0, 30), vy: rand(-50, -20), life: 0.7, color: '#ffe9a0', size: rand(2, 4) }));
    }
  },

  // Durante a esquiva o herói não ataca. Curas e proteções continuam livres.
  isDodging() { return this.player.dodgeT > 0; }
};
