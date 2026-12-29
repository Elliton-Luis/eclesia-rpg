import { rand } from '../data/utils.js';
import { Particle, FloatText, Ring } from '../entities/effects.js';

const MAX_SPARKS = 40; // desenhos curtos ao mesmo tempo, para não pesar
const EMBERS = 16;     // brasas por segundo nas masmorras

export const effects = {
  blessingFx(p, color, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      this.particles.push(new Particle({
        x: p.x + Math.cos(a) * rand(10, 40), y: p.y + rand(-10, 30),
        vx: -Math.cos(a) * 40, vy: -90 - Math.random() * 60, life: 0.9, color, size: rand(3, 6), grav: -160
      }));
    }
  },

  sparkleFx(p, color, n) {
    for (let i = 0; i < n; i++) {
      this.particles.push(new Particle({
        x: p.x + rand(-24, 24), y: p.y + rand(-20, 20),
        vx: rand(-50, 50), vy: rand(-50, 50), life: 0.6, color, size: rand(2, 4), grav: 0
      }));
    }
  },

  pillarFx(x, y, r) {
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * 6.283;
      const d = Math.random() * r;
      const col = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#fff3b0' : '#ffd23f';
      this.particles.push(new Particle({
        x: x + Math.cos(a) * d, y: y - Math.random() * 30,
        vx: Math.cos(a) * rand(30, 120), vy: rand(-260, -60), life: rand(0.6, 1.2),
        color: col, size: rand(4, 9), grav: 0
      }));
    }
    for (let k = 1; k <= 5; k++) {
      this.delayed.push({ t: k * 0.12, fn: () => {
        this.burst(x, y, '#fff3b0', 22, 220);
        this.ring(x, y, r * (0.4 + k * 0.12), 0.5, k % 2 ? '#ffd23f' : '#ffffff', 5);
      } });
    }
  },

  // Papa: aparição rara (10% por partida). Ensina a Bênção Suprema.
  beamEffect(x, y, ux, uy, range, color) {
    for (let i = 0; i < 26; i++) {
      const k = (i / 25) * range;
      const jx = x + ux * k + rand(-6, 6);
      const jy = y + uy * k + rand(-6, 6);
      this.particles.push(new Particle({ x: jx, y: jy, vx: rand(-20, 20), vy: rand(-60, -10), life: 0.4, color, size: rand(3, 6), grav: 0 }));
    }
  },

  slashEffect(x, y, ad) {
    const px = -ad.y, py = ad.x;
    for (let i = 0; i < 10; i++) {
      const across = rand(-12, 12);
      const along = rand(-20, 20);
      this.particles.push(new Particle({
        x: x + px * across + ad.x * along,
        y: y + py * across + ad.y * along,
        vx: ad.x * rand(0, 60) + px * rand(-80, 80),
        vy: ad.y * rand(0, 60) + py * rand(-80, 80),
        life: 0.25, color: i % 2 ? '#fff' : '#ffd6a5', size: 4, grav: 0
      }));
    }
  },

  healEffect(p) {
    for (let i = 0; i < 14; i++) {
      this.particles.push(new Particle({
        x: p.x + rand(-14, 14), y: p.y + rand(-10, 16),
        vx: rand(-20, 20), vy: rand(-90, -40), life: 0.7,
        color: '#7cff8a', size: rand(3, 6), grav: -200
      }));
    }
  },

  // Desenho curto com forma própria (sprites/fx.js).
  fx(kind, o) { this.rings.push(Object.assign(new Ring(o.x, o.y, o.r, o.life, o.color, o.width), o, { kind })); },

  pillar(x, y, color, width = 40, life = 0.7) { this.fx('pillar', { x, y, r: 300, life, color, width }); },

  arcFx(x, y, angle, r, color, side) { this.fx('slash', { x, y, r, life: 0.22, color, angle, side }); },

  sparkFx(x, y, color, r) {
    if (this.rings.length < MAX_SPARKS) this.fx('spark', { x, y, r, life: 0.2, color, angle: rand(0, 1) });
  },

  boltFx(x1, y1, x2, y2, color) {
    const points = Array.from({ length: 6 }, (_, i) => {
      const k = i / 5, off = i % 5 ? 14 : 0;
      return [x1 + (x2 - x1) * k + rand(-off, off), y1 + (y2 - y1) * k + rand(-off, off)];
    });
    this.fx('bolt', { x: x1, y: y1, r: Math.hypot(x2 - x1, y2 - y1), life: 0.25, color, points });
  },

  // A alma sobe do monstro morto.
  soulFx({ x, y, w, def, elite }) {
    if (this.particles.length < 300) for (let i = 0; i < 7; i++) {
      this.particles.push(new Particle({ x: x + rand(-w, w) * 0.4, y: y + rand(-10, 10), vx: rand(-16, 16), vy: rand(-90, -30), life: rand(0.6, 1.1), color: i % 2 ? '#d8c4ff' : def.color, size: rand(3, 6), grav: -60 }));
    }
    this.ring(x, y, w * 1.4, 0.3, def.color, 4);
    if (elite) { this.pillar(x, y + w / 2, '#ff5a48', 46); this.shake += 6; }
  },

  bossFallFx({ x, y, def }) {
    for (let i = 0; i < 9; i++) this.delayed.push({ t: i * 0.16, fn: () => {
      const px = x + rand(-120, 120), py = y + rand(-70, 90);
      this.pillar(px, py, def.color, 36);
      this.burst(px, py, i % 2 ? '#fff' : def.color, 14, 320);
      this.shake += 5;
    } });
    this.delayed.push({ t: 1.5, fn: () => { this.pillar(x, y, '#fff', 130, 1.1); this.ring(x, y, 420, 1, '#ffe9a0', 12); this.sfx.explosion(); } });
  },

  emberTick(dt) {
    if (!this.dungeon || this.particles.length > 200 || Math.random() > dt * EMBERS) return;
    const { x, y, w, h } = this.cam;
    this.particles.push(new Particle({ x: x + rand(0, w), y: y + rand(0, h), vx: rand(-14, 14), vy: rand(-40, -14), life: rand(1.4, 2.8), color: this.dungeon.color, size: rand(1.5, 3.4) }));
  },

  ring(x, y, r, life, color, width) {
    this.rings.push(new Ring(x, y, r, life, color, width));
  },

  burst(x, y, color, n, speed, size, grav) {
    if (this.particles.length > 350) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      const s = speed * (0.3 + Math.random() * 0.7);
      this.particles.push(new Particle({
        x, y,
        vx: Math.cos(a) * s, vy: Math.sin(a) * s - speed * 0.25,
        life: 0.4 + Math.random() * 0.4,
        color, size: (size || 4) * (0.6 + Math.random() * 0.8),
        grav: grav !== undefined ? grav : 0
      }));
    }
  },

  text(x, y, str, color, size) {
    if (this.texts.length > 40) return;
    this.texts.push(new FloatText(x, y, str, color, size));
  },

};
