import { Particle } from '../entities/effects.js';
import { rand } from '../data/utils.js';

const TELEPORT_STEPS = 20;

export const dodge = {
  startDodge() {
    const p = this.player, d = p.dodge;
    if (p.dodgeCd > 0 || p.dodgeT > 0 || p.dashT > 0 || p.dizzyT > 0) return;
    p.dodgeT = d.dur;
    p.dodgeCd = p.dodgeCdMax = d.cd * p.giftMult('dodge');
    p.charging = false;
    const angle = this.dodgeAngle();
    p.dodgeDir = { x: Math.cos(angle), y: Math.sin(angle) };
    if (d.dist) this.mageLeap(angle, d);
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

  // Para antes da primeira parede. Com `leap`, passa por cima de árvores e pedras.
  // Devolve false se o salto terminou sobre uma delas: a pessoa volta ao último ponto livre.
  teleport(angle, distance, color, leap = false) {
    const p = this.player, from = { x: p.x, y: p.y };
    let landed = true;
    for (let i = 1; i <= TELEPORT_STEPS; i++) {
      const x = from.x + Math.cos(angle) * distance * i / TELEPORT_STEPS;
      const y = from.y + Math.sin(angle) * distance * i / TELEPORT_STEPS;
      const box = { x: x - p.w / 2, y: y - p.h / 2, w: p.w, h: p.h };
      landed = !this.world.solidBox(box);
      if (landed) Object.assign(p, { x, y });
      else if (!leap || this.world.wallBox(box)) { landed = true; break; }
    }
    for (const { x, y } of [from, p]) {
      this.burst(x, y, color, 14, 190);
      this.ring(x, y, 34, 0.35, color, 4);
    }
    this.sfx.dash();
    return landed;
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
    p.dizzyT = Math.max(0, p.dizzyT - dt);
    if (p.dizzyT > 0 && Math.random() < 0.25) {
      this.particles.push(new Particle({ x: p.x + rand(-14, 14), y: p.y - 40, vx: rand(-30, 30), vy: rand(-12, 4), life: 0.5, color: '#ffe66d', size: 3 }));
    }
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
