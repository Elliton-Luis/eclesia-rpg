import { rand } from '../data/utils.js';
import { TILE } from '../data/constants.js';

// Golpes de área com aviso no chão, comuns a todos os chefes. Cada chefe tem a sua cor e a sua ordem.
const ARTS = {
  krol_chefe: { color: '#ff8a4c', list: ['rain', 'wave'] },
  gere_osso: { color: '#e6dcc4', list: ['spiral', 'rain'] },
  titan: { color: '#e0a04a', list: ['wave', 'rain'] },
  demonio: { color: '#ff5a3c', list: ['rain', 'spiral', 'wave'] },
  general: { color: '#ffd27f', list: ['rain', 'wave', 'spiral'] },
  arcano: { color: '#b48cff', list: ['spiral', 'wave', 'rain'] }
};
const FIRST_ART = 4;
const PAUSE = { calm: 7, rage: 4.5 }; // segundos entre os golpes
const RAGE_AT = 0.5, RAGE_SPEED = 1.3;
const LEASH = 1150;     // px: longe disto o chefe desiste, volta à arena e se cura
const WAVE = { speed: 380, reach: 620, gap: 1.5, tick: 0.05, thick: 20 };

export const bossArts = {
  // O chefe espera na arena: só acorda quando o herói entra nela ou o ataca.
  bossSees(m, d2) {
    if (!m.awake) {
      const p = this.player, { lair } = m;
      const near = lair ? p.x > lair.x * TILE && p.x < (lair.x + lair.w) * TILE && p.y > lair.y * TILE && p.y < (lair.y + lair.h) * TILE : d2 < m.def.aggro;
      m.awake = near || m.hp < m.maxHp;
    } else if (d2 > LEASH) {
      if (m.raging) m.speedJit /= RAGE_SPEED;
      Object.assign(m, { raging: false, awake: false, aggro: 0, x: m.home.x, y: m.home.y, vx: 0, vy: 0, hp: m.maxHp });
      if (this.boss === m) { this.boss = null; this.bossAggroed = false; }
    }
    return m.awake;
  },

  bossArtTick(m, dt) {
    const art = ARTS[m.def.id];
    if (!art) return;
    if (!m.raging && m.hp < m.maxHp * RAGE_AT) this.enrage(m, art.color);
    m.artCd = (m.artCd ?? FIRST_ART) - dt;
    if (m.artCd > 0) return;
    m.artCd = m.raging ? PAUSE.rage : PAUSE.calm;
    m.artTurn = (m.artTurn || 0) + 1;
    this[`${art.list[m.artTurn % art.list.length]}Art`](m, art.color);
  },

  enrage(m, color) {
    m.raging = true;
    m.speedJit *= RAGE_SPEED;
    this.banner(`${m.def.name.split(',')[0]} ENFURECEU!`.toUpperCase(), color, 2.2);
    this.pillar(m.x, m.y + m.h / 2, color, 70);
    this.ring(m.x, m.y, 320, 0.8, color, 9);
    this.burst(m.x, m.y, color, 50, 420, 6);
    this.shake += 14;
    this.sfx.boss();
  },

  // Círculo no chão que enche e depois explode.
  strike(m, x, y, r, delay, color, power = 0.8) {
    this.marks.push({ x, y, r, life: delay, max: delay, color });
    this.delayed.push({ t: delay, fn: () => {
      if (m.dying || m.dead) return;
      const p = this.player;
      this.pillar(x, y, color, r * 0.5, 0.35);
      this.burst(x, y, color, 14, 280);
      this.ring(x, y, r * 1.25, 0.35, color, 6);
      this.shake += 3;
      if (Math.hypot(p.x - x, p.y - y) < r + p.w * 0.3) this.damagePlayer(Math.round(m.def.dmg * power));
    } });
  },

  rainArt(m, color) {
    const drops = m.raging ? 12 : 7;
    for (let i = 0; i < drops; i++) this.delayed.push({ t: i * 0.22, fn: () => {
      const p = this.player, spread = i % 3 ? 170 : 0; // um em cada três cai onde o herói está
      this.strike(m, p.x + rand(-spread, spread), p.y + rand(-spread, spread), 66, 0.95, color);
    } });
    this.sfx.skill();
  },

  spiralArt(m, color) {
    const arms = m.raging ? 4 : 3, turns = m.raging ? 16 : 11, start = rand(0, 6.28), way = Math.random() < 0.5 ? 1 : -1;
    for (let i = 0; i < turns; i++) this.delayed.push({ t: 0.3 + i * 0.13, fn: () => {
      if (m.dying || m.dead) return;
      for (let k = 0; k < arms; k++) {
        const a = start + way * i * 0.27 + k * Math.PI * 2 / arms;
        this.shootEnemy(m, Math.cos(a) * 80, Math.sin(a) * 80, { speed: 235, life: 4, color });
      }
    } });
    this.sfx.skill();
  },

  // Onda que cresce pelo chão. Há uma abertura: passe por ela ou esquive.
  waveArt(m, color) {
    const { x, y } = m, p = this.player;
    const gap = Math.atan2(p.y - y, p.x - x) + rand(0.7, 1.6) * (Math.random() < 0.5 ? 1 : -1);
    this.marks.push({ x, y, r: 90, life: 0.7, max: 0.7, color });
    const wave = { hit: false }, steps = WAVE.reach / WAVE.speed / WAVE.tick;
    this.delayed.push({ t: 0.7, fn: () => {
      if (m.dying || m.dead) return;
      this.shake += 8;
      this.sfx.explosion();
      this.rings.push({ kind: 'wave', x, y, r: WAVE.reach, life: WAVE.reach / WAVE.speed, max: WAVE.reach / WAVE.speed, color, width: 12, gap, open: WAVE.gap, update(dt) { this.life -= dt; } });
      for (let i = 1; i <= steps; i++) this.delayed.push({ t: i * WAVE.tick, fn: () => {
        if (wave.hit || this.isDodging()) return;
        const dx = p.x - x, dy = p.y - y, turn = Math.atan2(dy, dx) - gap;
        const off = Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn)));
        if (off < WAVE.gap / 2 || Math.abs(Math.hypot(dx, dy) - i * WAVE.tick * WAVE.speed) > WAVE.thick) return;
        wave.hit = true;
        this.damagePlayer(Math.round(m.def.dmg * 0.9));
      } });
    } });
  }
};
