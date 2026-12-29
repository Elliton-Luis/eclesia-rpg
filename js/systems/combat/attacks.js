import { T } from '../../data/constants.js';
import { rand, dist } from '../../data/utils.js';
import { Particle } from '../../entities/effects.js';
import { Projectile } from '../../entities/projectile.js';

export const attacks = {
  doAttack() {
    const p = this.player;
    if (p.attackCd > 0 || this.isDodging()) return;
    const atk = p.mw || p.sub.attack;
    // Arqueiro: ataque principal prepara o tiro carregado antes de disparar.
    if (atk.charge && atk.kind === 'ranged' && !p.charging) {
      p.charging = true;
      p.chargeT = atk.charge;
      p.attackCd = 0.06;
      this.sfx.buff();
      return;
    }
    // Treino de reflexos: reduz o cooldown de ataque/disparo (até 2x mais rápido).
    const cd = atk.cd / (1 + (p.atkSpd || 0) * 0.1) / p.giftMult('attackSpeed');
    p.attackCd = cd;
    p.attackAnim = cd;
    p.attackDur = cd;
    p.combo = (p.combo + 1) % (atk.combo || 1);
    p.comboT = 0.8;
    this.tryLooseBlade();
    this.strikeWith(atk);
    this.echo(() => this.strikeWith(atk));
  },

  strikeWith(atk) {
    if (atk.kind === 'melee') {
      this.meleeHit();
      this.sfx.swing();
    } else if (atk.kind === 'aura') {
      this.auraPulse(atk);
      this.sfx.holy();
    } else if (atk.kind === 'auto') {
      this.shootModern(atk);
      this.sfx.shoot();
    } else {
      this.shootPlayer(atk.dmg, atk);
      this.sfx.shoot();
    }
  },

  // Progressão do tiro carregado do Arqueiro: partículas de brilho e disparo
  // quando a preparação completa.
  chargeTick(dt) {
    const p = this.player;
    if (!p || !p.charging) return;
    const atk = p.sub.attack;
    p.chargeT -= dt;
    if (Math.random() < 0.6) {
      const a = p.aimAng;
      const px = p.x + Math.cos(a) * 20;
      const py = p.y + Math.sin(a) * 18;
      this.particles.push(new Particle({
        x: px + rand(-4, 4), y: py + rand(-4, 4),
        vx: Math.cos(a) * rand(20, 50) + rand(-12, 12),
        vy: Math.sin(a) * rand(20, 50) + rand(-12, 12),
        life: 0.3, color: '#fff3b0', size: rand(2, 4), grav: 0
      }));
    }
    if (p.chargeT <= 0) {
      p.charging = false;
      this.fireChargedArrow();
      this.echo(() => this.fireChargedArrow());
    }
  },

  // Flecha Perfurante (Arqueiro): upgrade comprado na Guarnição do Templo que
  // faz todas as flechas do Arqueiro atravessarem os inimigos pelo restante da
  // run. Vigora em qualquer flecha do Arqueiro (tiro comum, rajada e tiro
  // carregado); a Chuva de Flechas já era naturalmente perfurante.
  arrowPiercing() {
    const sub = this.player.sub;
    return sub.id === 'arqueiro' && !!(this.shopN && this.shopN.flechaPerfurante);
  },

  fireChargedArrow() {
    const p = this.player;
    const atk = p.sub.attack;
    const dmg = this.calcStatDmg(atk.type, atk.chargedDmg || 2.5);
    const speed = atk.chargedSpeed || 1600;
    this.projectiles.push(new Projectile({
      x: p.x + Math.cos(p.aimAng) * 18, y: p.y + Math.sin(p.aimAng) * 18,
      vx: Math.cos(p.aimAng) * speed, vy: Math.sin(p.aimAng) * speed,
      dmg, type: atk.type, color: '#fff6d8', size: (atk.size || 6) + 2, life: 1.6,
      pierce: !!atk.pierce || this.arrowPiercing(), owner: 'player', trail: true
    }));
    this.burst(p.x + Math.cos(p.aimAng) * 22, p.y + Math.sin(p.aimAng) * 22, '#fff3b0', 8, 160);
    this.ring(p.x, p.y, 26, 0.35, '#fff3b0', 4);
    this.shake += 8;
    this.sfx.shoot();
  },

  shootModern(atk) {
    const p = this.player;
    const n = atk.n || 1;
    for (let i = 0; i < n; i++) {
      const off = (i - (n - 1) / 2) * (atk.spread || 0) + (Math.random() - 0.5) * (atk.jitter || 0) / 100;
      const ang = p.aimAng + off;
      const dmg = this.calcStatDmg(atk.type, atk.dmg);
      this.projectiles.push(new Projectile({
        x: p.x + Math.cos(ang) * 16, y: p.y + Math.sin(ang) * 16,
        vx: Math.cos(ang) * atk.speed, vy: Math.sin(ang) * atk.speed,
        dmg, type: atk.type, color: atk.color, size: atk.size || 8, life: 1.3,
        pierce: !!atk.pierce, owner: 'player', trail: true
      }));
    }
  },

  meleeHit() {
    const p = this.player;
    const atk = p.sub.attack;
    const ad = p.aimDir;
    const range = atk.range;
    const base = this.calcStatDmg(atk.type, atk.dmg);
    let hit = false;
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      const dx = m.x - p.x, dy = m.y - p.y;
      const dd = Math.hypot(dx, dy);
      if (dd > range + m.w / 2) continue;
      if (dd < 0.001) { this.damageMonster(m, base, atk.type); hit = true; continue; }
      const dot = (dx * ad.x + dy * ad.y) / dd;
      if (dot < 0.3) continue;
      this.damageMonster(m, base, atk.type);
      hit = true;
    }
    if (hit) this.sfx.hit();
    // Impacto do golpe na ponta da arma: para o martelo longo do Inventor, o
    // clarão nasce na altura da cabeça do martelo (proporcional ao alcance).
    const impactDist = p.sub.id === 'inventor' ? Math.round(atk.range * 0.55) : 14;
    this.slashEffect(p.x + ad.x * impactDist, p.y + ad.y * impactDist, ad);
    this.arcFx(p.x, p.y, Math.atan2(ad.y, ad.x), range, atk.color, p.combo % 2 ? 1 : -1);
  },

  // Armas de curta distância também ferem por simples contato físico.
  // O dano de contato é ~50% do dano do ataque normal, com um intervalo
  // por inimigo (espelha o toque dos monstros no jogador).
  contactHit() {
    const p = this.player;
    const atk = p.sub.attack;
    if (!atk || atk.kind !== 'melee') return;
    const dmg = Math.max(1, Math.round(this.calcStatDmg(atk.type, atk.dmg) * 0.5));
    for (const m of this.monsters) {
      if (m.dying || m.dead || m.contactCd > 0) continue;
      if (Math.hypot(m.x - p.x, m.y - p.y) > p.w / 2 + m.w / 2 + 2) continue;
      m.contactCd = 0.8;
      this.damageMonster(m, dmg, atk.type);
    }
  },

  shootPlayer(mult, atk) {
    const p = this.player;
    const dmg = this.calcStatDmg(atk.type, mult);
    this.projectiles.push(new Projectile({
      x: p.x + Math.cos(p.aimAng) * 16, y: p.y + Math.sin(p.aimAng) * 16,
      vx: Math.cos(p.aimAng) * atk.speed, vy: Math.sin(p.aimAng) * atk.speed,
      dmg, type: atk.type, color: atk.color, size: atk.size || 8, life: 1.2,
      pierce: !!atk.pierce || this.arrowPiercing(), owner: 'player', trail: true
    }));
  },

  auraPulse(atk) {
    const p = this.player;
    const base = this.calcStatDmg(atk.type, atk.dmg);
    let hit = false;
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      if (dist(m, p) < atk.radius + m.w / 2) { this.damageMonster(m, base, atk.type); hit = true; }
    }
    if (hit) this.sfx.hit();
    this.ring(p.x, p.y, atk.radius, 0.45, atk.color, 5);
    this.burst(p.x, p.y, atk.color, 16, 180);
  },

  tickAura(dt) {
    const p = this.player;
    const au = p.sub.aura;
    if (!au || !p || this.isDodging()) return;
    this.auraT = (this.auraT || 0) - dt;
    if (this.auraT > 0) return;
    this.auraT = au.tick;
    if (this.cheats.hp) p.hp = p.maxHp;
    const dmg = Math.round(this.calcStatDmg(au.type || T.HOLY, au.dmg));
    let hit = false;
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      if (dist(m, p) < au.radius + m.w / 2) { this.damageMonster(m, dmg, au.type || T.HOLY); hit = true; }
    }
    if (hit) {
      this.ring(p.x, p.y, au.radius, 0.25, '#fff3b0', 2);
      if (Math.random() < 0.5) this.burst(p.x, p.y, '#fff3b0', 3, 60);
    }
  },
};
