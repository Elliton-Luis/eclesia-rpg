import { T } from '../../data/constants.js';
import { rand, dist, rectOverlap } from '../../data/utils.js';
import { Projectile } from '../../entities/projectile.js';

export const skills = {
  castSkill(i) {
    const skills = this.player.allSkills();
    this.castSkillEntry(skills[i]);
  },

  // Conjura uma habilidade pelo id (usado pela hotbar/inventário).
  castSkillId(id) {
    this.castSkillEntry(this.player.learnedSkill(id));
  },

  castSkillEntry(s) {
    const p = this.player;
    if (!s || p.cd[s.id] > 0) return;
    // Relíquias com cdMult encurtam o cooldown de todas as habilidades.
    p.cd[s.id] = (s.cd || 0) * p.relicsCdMult();
    if (s.bless) { this.castBlessing(s); return; }
    switch (s.id) {
      case 'heal': {
        const amt = Math.round(p.maxHp * s.heal);
        p.hp = Math.min(p.maxHp, p.hp + amt);
        this.text(p.x, p.y - 26, '+' + amt, '#7cff8a', 18);
        this.healEffect(p);
        this.sfx.heal();
        break;
      }
      case 'holyWave': this.shootPlayerSkill(s); break;
      case 'shield':
        p.status.shield = s.shield;
        p.status.shieldT = s.dur;
        this.burst(p.x, p.y, '#ffe9a0', 12, 180);
        this.sfx.buff();
        break;
      case 'julgamento': this.shootPlayerSkill(s); break;
      case 'homing': this.shootPlayerSkill(s); break;
      case 'bless':
        p.status.dmg = s.dmg; p.status.spd = s.spd; p.status.dur = s.dur;
        this.burst(p.x, p.y, '#ffe66d', 12, 180);
        this.sfx.buff();
        break;
      case 'spin': this.spinAttack(s); break;
      case 'dash': {
        let ang;
        if (this.mouseActive) ang = Math.atan2(this.aim.y - p.y, this.aim.x - p.x);
        else if (p.mv.x !== 0 || p.mv.y !== 0) ang = Math.atan2(p.mv.y, p.mv.x);
        else ang = p.facing > 0 ? 0 : Math.PI;
        p.dashT = 0.28;
        p.dashDir = { x: Math.cos(ang), y: Math.sin(ang) };
        p.dashDmg = this.calcStatDmg(s.type, s.dmg);
        p.dashType = s.type;
        p.dashHit = new Set();
        this.sfx.dash();
        break;
      }
      case 'spread': this.spreadShot(s); break;
      case 'rain': this.rainArrows(s); break;
      case 'grenade': this.throwGrenade(s); break;
      case 'overclock':
        p.status.dmg = s.dmg; p.status.spd = s.spd; p.status.dur = s.dur;
        this.burst(p.x, p.y, '#7cffb0', 10, 160);
        this.sfx.buff();
        break;
      case 'fireball': this.shootPlayerSkill(s); break;
      case 'meteor': this.meteor(s); break;
      case 'push': this.pushWave(s); break;
      case 'blink': {
        let ang;
        if (this.mouseActive) ang = Math.atan2(this.aim.y - p.y, this.aim.x - p.x);
        else if (p.mv.x !== 0 || p.mv.y !== 0) ang = Math.atan2(p.mv.y, p.mv.x);
        else ang = p.facing > 0 ? 0 : Math.PI;
        const dist = s.dist || 190;
        let tx = p.x, ty = p.y;
        for (let i = 1; i <= 20; i++) {
          const nx = p.x + Math.cos(ang) * dist * (i / 20);
          const ny = p.y + Math.sin(ang) * dist * (i / 20);
          const b = { x: nx - p.w / 2, y: ny - p.h / 2, w: p.w, h: p.h };
          if (this.world.solidBox(b)) break;
          tx = nx; ty = ny;
        }
        this.burst(p.x, p.y, '#d8b4ff', 12, 180);
        p.x = tx; p.y = ty;
        this.burst(p.x, p.y, '#d8b4ff', 12, 180);
        this.sfx.dash();
        break;
      }
      case 'beam': this.beam(s); break;
      case 'aura':
        p.status.dmg = s.dmg; p.status.regen = s.heal; p.status.dur = s.dur;
        this.burst(p.x, p.y, '#c4ffb0', 12, 160);
        this.sfx.buff();
        break;
      case 'reza_maior': this.rezaMaior(s); break;
      case 'estrela': this.shootPlayerSkill(s); break;
      case 'vendaval': this.vendaval(s); break;
      case 'sobreavida':
        p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * s.heal));
        this.healEffect(p);
        this.sfx.heal();
        break;
      case 'passo_luz': this.passoLuz(s); break;
      case 'batismo': this.batismo(s); break;
      case 'caridade': this.caridade(s); break;
      case 'confession': this.confession(s); break;
      case 'uncao': this.uncao(s); break;
      case 'grande_exorcismo': this.grandeExorcismo(s); break;
      case 'palavra_santa': this.rezaMaior(s); break;
      case 'jubileu': this.jubileu(s); break;
      case 'ima': this.magnetSkill(s); break;
    }
  },

  // Ímã: atração ativa. Puxa todas as moedas e corações atualmente visíveis na
  // tela em direção ao jogador (independentemente da distância), exibindo um
  // pulso que sai dele. Nenhum outro objeto (inimigos, projéteis, NPCs) é movido.
  magnetSkill(s) {
    const p = this.player;
    const margin = 40;
    let n = 0;
    for (const pk of this.pickups) {
      if (pk.kind !== 'coin' && pk.kind !== 'heart') continue;
      if (pk.x < this.cam.x - margin || pk.x > this.cam.x + this.cam.w + margin) continue;
      if (pk.y < this.cam.y - margin || pk.y > this.cam.y + this.cam.h + margin) continue;
      pk.pull = true;
      n++;
    }
    // Pulso magnético: ondas partindo do jogador, na medida de toda a tela.
    this.ring(p.x, p.y, 120, 0.5, '#7ec8e3', 5);
    this.ring(p.x, p.y, Math.max(this.cw, this.ch) * 0.5, 0.65, '#7ec8e3', 3);
    this.burst(p.x, p.y, '#7ec8e3', 18, 260);
    this.burst(p.x, p.y, '#ffd23f', 10, 220);
    this.sfx.buff();
    if (n === 0) this.banner('Ímã: nenhuma moeda ou coração visível.', '#9aa0ab', 1.5);
    else this.text(p.x, p.y - 34, 'Ímã: ' + n + ' item(ns) atraído(s)', '#7ec8e3', 15);
  },

  vendaval(s) {
    const p = this.player;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    let hit = false;
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      const d = dist(m, p);
      if (d < s.radius + m.w / 2) {
        this.damageMonster(m, dmg, s.type);
        hit = true;
        const a = Math.atan2(m.y - p.y, m.x - p.x);
        m.vx += Math.cos(a) * (s.knock || 500) * (1 - d / s.radius);
        m.vy += Math.sin(a) * (s.knock || 500) * (1 - d / s.radius);
      }
    }
    this.ring(p.x, p.y, s.radius, 0.4, s.color, 6);
    this.burst(p.x, p.y, s.color, 12, 200);
    this.sfx.skill();
  },

  passoLuz(s) {
    const p = this.player;
    let ang;
    if (this.mouseActive) ang = Math.atan2(this.aim.y - p.y, this.aim.x - p.x);
    else if (p.mv.x !== 0 || p.mv.y !== 0) ang = Math.atan2(p.mv.y, p.mv.x);
    else ang = p.facing > 0 ? 0 : Math.PI;
    const dist = s.dist || 220;
    let tx = p.x, ty = p.y;
    for (let i = 1; i <= 20; i++) {
      const nx = p.x + Math.cos(ang) * dist * (i / 20);
      const ny = p.y + Math.sin(ang) * dist * (i / 20);
      const b = { x: nx - p.w / 2, y: ny - p.h / 2, w: p.w, h: p.h };
      if (this.world.solidBox(b)) break;
      tx = nx; ty = ny;
    }
    this.burst(p.x, p.y, '#ffe9a0', 12, 180);
    p.x = tx; p.y = ty;
    this.burst(p.x, p.y, '#ffe9a0', 12, 180);
    this.sfx.dash();
  },

  shootPlayerSkill(s) {
    const p = this.player;
    const dmg = this.calcStatDmg(s.type || T.HOLY, s.dmg);
    this.projectiles.push(new Projectile({
      x: p.x + Math.cos(p.aimAng) * 18, y: p.y + Math.sin(p.aimAng) * 18,
      vx: Math.cos(p.aimAng) * s.speed, vy: Math.sin(p.aimAng) * s.speed,
      dmg, type: s.type || T.HOLY, color: s.color, size: s.size || 12, life: 1.6,
      pierce: !!s.pierce, aoe: s.radius || 0, owner: 'player', trail: true,
      homing: !!s.homing
    }));
    this.sfx.skill();
  },

  spinAttack(s) {
    const p = this.player;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      if (dist(m, p) < s.radius + m.w / 2) this.damageMonster(m, dmg, s.type);
    }
    p.spinT = 0.5;
    p.spinDur = 0.5;
    this.burst(p.x, p.y, s.color, 16, 220);
    this.ring(p.x, p.y, s.radius, 0.4, s.color, 5);
    this.shake += 5;
    this.sfx.skill();
  },

  dashHit(p) {
    const box = { x: p.x - p.w * 0.7, y: p.y - p.h * 0.5, w: p.w * 1.4, h: p.h };
    for (const m of this.monsters) {
      if (m.dying || m.dead || p.dashHit.has(m)) continue;
      if (rectOverlap(box, m.box())) {
        p.dashHit.add(m);
        this.damageMonster(m, p.dashDmg, p.dashType);
      }
    }
  },

  spreadShot(s) {
    const p = this.player;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    for (let k = 0; k < s.n; k++) {
      const off = (k - (s.n - 1) / 2) * s.spread;
      const ang = p.aimAng + off;
      this.projectiles.push(new Projectile({
        x: p.x + Math.cos(ang) * 16, y: p.y + Math.sin(ang) * 16,
        vx: Math.cos(ang) * s.speed, vy: Math.sin(ang) * s.speed,
        dmg, type: s.type, color: s.color, size: 7, life: 1.1, owner: 'player', trail: true,
        pierce: !!s.pierce || this.arrowPiercing()
      }));
    }
    this.sfx.skill();
  },

  throwGrenade(s) {
    const p = this.player;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    this.projectiles.push(new Projectile({
      x: p.x + Math.cos(p.aimAng) * 16, y: p.y + Math.sin(p.aimAng) * 16,
      vx: Math.cos(p.aimAng) * 420, vy: Math.sin(p.aimAng) * 420,
      dmg, type: s.type, color: '#ffb020', size: 8, life: 1.6,
      aoe: s.radius, explode: true, clearTree: true, owner: 'player', trail: true
    }));
    this.sfx.skill();
  },

  rainArrows(s) {
    const p = this.player;
    const tx = this.mouseActive ? this.aim.x : p.x + Math.cos(p.aimAng) * 160;
    const ty = this.mouseActive ? this.aim.y : p.y + Math.sin(p.aimAng) * 160;
    this.ring(tx, ty, s.radius, 0.5, s.color, 2);
    this.delayed.push({ t: s.delay, fn: () => {
      for (let k = 0; k < s.n; k++) {
        const ang = Math.random() * 6.283;
        const r = rand(s.radius * 0.4, s.radius + 20);
        const px = tx + Math.cos(ang) * r;
        const py = ty + Math.sin(ang) * r;
        this.delayed.push({ t: k * 0.06, fn: () => this.rainArrow(px, py, tx, ty, s) });
      }
    } });
    this.sfx.skill();
  },

  rainArrow(x, y, tx, ty, s) {
    const dx = tx - x, dy = ty - y;
    const l = Math.hypot(dx, dy) || 1;
    const speed = 760;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    this.projectiles.push(new Projectile({
      x, y,
      vx: dx / l * speed, vy: dy / l * speed,
      dmg, type: s.type, color: s.color, size: 6, life: l / speed + 0.25,
      pierce: true, owner: 'player', solid: false, trail: false
    }));
  },

  meteor(s) {
    const p = this.player;
    const tx = this.mouseActive ? this.aim.x : p.x + p.facing * 200;
    const ty = this.mouseActive ? this.aim.y : p.y;
    this.ring(tx, ty, s.radius, 0.7, '#ff5c5c', 4);
    this.delayed.push({ t: s.delay, fn: () => {
      this.burst(tx, ty, '#ff5c5c', 24, 320);
      this.burst(tx, ty, '#ffb020', 14, 200, 5, 500);
      this.shake += 12;
      this.sfx.explosion();
      const dmg = this.calcStatDmg(s.type, s.dmg);
      for (const m of this.monsters) {
        if (m.dying || m.dead) continue;
        if (dist(m, { x: tx, y: ty }) < s.radius + m.w / 2) this.damageMonster(m, dmg, s.type);
      }
    } });
  },

  pushWave(s) {
    const p = this.player;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      const d = dist(m, p);
      if (d < s.radius + m.w / 2) {
        this.damageMonster(m, dmg, s.type);
        const k = (1 - d / s.radius) * 0.5 + 0.5;
        const a = Math.atan2(m.y - p.y, m.x - p.x);
        m.vx += Math.cos(a) * s.knock * k;
        m.vy += Math.sin(a) * s.knock * k;
      }
    }
    this.ring(p.x, p.y, s.radius, 0.4, s.color, 6);
    this.burst(p.x, p.y, s.color, 14, 200);
    this.shake += 6;
    this.sfx.skill();
  },

  beam(s) {
    const p = this.player;
    const tx = this.mouseActive ? this.aim.x : p.x + p.facing * s.range;
    const ty = this.mouseActive ? this.aim.y : p.y;
    const dx = tx - p.x, dy = ty - p.y;
    const d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      const mx = m.x - p.x, my = m.y - p.y;
      const proj = mx * ux + my * uy;
      if (proj > 0 && proj < s.range) {
        const perp = Math.abs(mx * uy - my * ux);
        if (perp < 26 + m.w / 2) this.damageMonster(m, dmg, s.type);
      }
    }
    this.beamEffect(p.x, p.y, ux, uy, s.range, s.color);
    this.shake += 8;
    this.sfx.skill();
  },
};
