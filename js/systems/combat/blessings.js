import { T } from '../../data/constants.js';
import { dist } from '../../data/utils.js';
import { BLESSINGS } from '../../data/blessings.js';
import { Projectile } from '../../entities/projectile.js';

export const blessings = {
  // Bênçãos: cada bênção aproveita os mesmos efeitos/ajudantes já usados pelas
  // habilidades (área, disparo, raio, teleporte, cura, buff, escudo).
  castBlessing(b) {
    const p = this.player;
    switch (b.bless) {
      case 'nova':
        this.rezaMaior(b);
        // Identidade própria entre as duas novas de luz: Luz brilha com
        // faíscas suaves ao redor do fiel; a Fúria abala o chão.
        if (b.id === 'bencao_furia') this.shake += 8;
        else if (b.id === 'bencao_luz') this.blessingFx(p, b.color, 6);
        break;
      case 'heal': {
        const amt = Math.round(p.maxHp * b.heal);
        p.hp = Math.min(p.maxHp, p.hp + amt);
        if (b.purge) { p.status.venom = 0; p.status.venomCd = 0; p.status.dmg = 0; p.status.spd = 0; p.status.dur = 0; }
        this.text(p.x, p.y - 26, '+' + amt, '#7cff8a', 18);
        this.healEffect(p);
        this.blessingFx(p, '#7cff8a', 10);
        this.sfx.heal();
        break;
      }
      case 'buff':
        p.status.dmg = b.dmg; p.status.spd = b.spd; p.status.dur = b.dur;
        this.burst(p.x, p.y, b.color, 12, 180);
        this.blessingFx(p, b.color, 12);
        this.sfx.buff();
        break;
      case 'shield':
        p.status.shield = b.shield; p.status.shieldT = b.dur;
        this.burst(p.x, p.y, '#ffe9a0', 12, 180);
        this.blessingFx(p, '#ffe9a0', 10);
        this.sfx.buff();
        break;
      case 'blink': this.passoLuz(b); break;
      case 'barrage': this.blessBarrage(b); break;
      case 'bolt': this.shootPlayerSkill(b); break;
      case 'beam': this.beam(b); break;
      case 'supreme': this.useSupreme(); break;
      case 'fulmen': this.useFulmen(); break;
      case 'pao': this.usePao(); break;
    }
  },

  blessBarrage(b) {
    const p = this.player;
    const dmg = this.calcStatDmg(b.type, b.dmg);
    for (let k = 0; k < b.n; k++) {
      const off = (k - (b.n - 1) / 2) * (b.spread || 0);
      const ang = p.aimAng + off;
      this.projectiles.push(new Projectile({
        x: p.x + Math.cos(ang) * 16, y: p.y + Math.sin(ang) * 16,
        vx: Math.cos(ang) * b.speed, vy: Math.sin(ang) * b.speed,
        dmg, type: b.type, color: b.color, size: b.size || 7, life: 1.4,
        pierce: !!b.pierce, owner: 'player', trail: true
      }));
    }
    this.sfx.skill();
  },

  useSupreme() {
    const p = this.player;
    if (!p || !p.supremeBlessed) { this.banner('Nenhuma Bênção Suprema foi concedida.', '#fff', 1.5); return; }
    if (p.supremeUses <= 0) { this.banner('A Bênção Suprema já foi consumida.', '#ffd23f', 1.6); return; }
    const b = BLESSINGS.bencao_suprema;
    p.supremeUses = 0;
    const x = p.x, y = p.y;
    const r = b.radius;

    // Apresentação visual única para o milagre mais poderoso do jogo.
    this.pillarFx(x, y, r);
    this.ring(x, y, r, 0.9, '#fff3b0', 8);
    this.ring(x, y, r * 1.25, 0.9, '#ffd23f', 6);
    this.ring(x, y, r * 0.55, 0.8, '#ffffff', 5);
    this.burst(x, y, '#fff3b0', 42, 460);
    this.burst(x, y, '#ffffff', 28, 320, 6, 700);
    this.shake += 26;
    this.sfx.explosion();
    this.banner('☀️ A LUZ DO SENHOR DESCEU SOBRE A TERRA!', '#fff3b0', 3.4);

    let n = 0;
    for (const m of this.monsters.slice()) {
      if (m.dying || m.dead) continue;
      if (Math.hypot(m.x - x, m.y - y) <= r + m.w / 2) {
        this.burst(m.x, m.y, '#ffffff', 14, 240);
        this.ring(m.x, m.y, m.w, 0.4, '#fff3b0', 4);
        this.hitkill(m);
        n++;
      }
    }
    this.text(x, y - 30, n + ' ser(es) aniquilado(s)', '#ffffff', 18);
    this.hud();
  },

  rezaMaior(s) {
    const p = this.player;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    let hit = false;
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      if (dist(m, p) < s.radius + m.w / 2) { this.damageMonster(m, dmg, s.type); hit = true; }
    }
    this.ring(p.x, p.y, s.radius, 0.5, s.color, 5);
    this.burst(p.x, p.y, s.color, 16, 200);
    if (hit) this.sfx.hit();
    this.sfx.skill();
  },

  // Jubileu: ano de graça — a palavra do Papa purga toda a tela e cura o fiel.
  jubileu(s) {
    const p = this.player;
    const dmg = s.dmg || 360;
    let n = 0;
    for (const m of this.visibleMonsters()) {
      this.damageMonster(m, dmg, s.type || T.HOLY);
      this.burst(m.x, m.y - 8, '#fff9c4', 12, 190);
      n++;
    }
    if (s.heal) p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * s.heal));
    this.pillarFx(p.x, p.y, 170);
    this.ring(p.x, p.y, 120, 0.9, '#fff9c4', 8);
    this.ring(p.x, p.y, 220, 0.9, '#fff3b0', 6);
    this.ring(p.x, p.y, 320, 0.9, '#ffe9b0', 5);
    this.burst(p.x, p.y, '#ffffff', 42, 460);
    this.burst(p.x, p.y, '#fff3b0', 30, 340);
    this.shake += 20;
    this.sfx.explosion();
    this.sfx.holy();
    if (n === 0) this.banner('O Jubileu não encontra inimigos para perdoar.', '#fff9c4', 1.2);
    else this.text(p.x, p.y - 34, 'Jubileu: ' + n + ' inimigo(s) purgado(s)!', '#fff9c4', 16);
  },

  // Batismo: águas sagradas congelam todos os inimigos presentes na tela.
  batismo(s) {
    const p = this.player;
    const dur = s.freeze || 3;
    let n = 0;
    for (const m of this.visibleMonsters()) {
      m.frozenT = Math.max(m.frozenT || 0, dur);
      this.burst(m.x, m.y - 6, '#bfe8ff', 10, 150);
      this.ring(m.x, m.y, m.w * 0.8, 0.4, '#d6f2ff', 3);
      n++;
    }
    this.ring(p.x, p.y, 100, 0.65, '#bfe8ff', 4);
    this.burst(p.x, p.y, '#bfe8ff', 20, 240);
    this.sfx.holy();
    if (n > 0) this.text(p.x, p.y - 34, 'Batismo: ' + n + ' inimigo(s) congelado(s)!', '#d6f2ff', 16);
  },

  // Bênção da Caridade: luz derramada fere todos os inimigos da tela de uma vez.
  caridade(s) {
    const p = this.player;
    const dmg = this.calcStatDmg(s.type, s.dmg);
    let n = 0;
    for (const m of this.visibleMonsters()) {
      this.damageMonster(m, dmg, s.type);
      this.burst(m.x, m.y - 6, '#ffe66d', 8, 130);
      n++;
    }
    this.ring(p.x, p.y, 220, 0.65, '#ffe66d', 5);
    this.burst(p.x, p.y, '#ffe66d', 22, 260);
    this.pillarFx(p.x, p.y, 90);
    if (n > 0) this.shake += 4;
    this.sfx.holy();
    if (n === 0) this.banner('Nenhum inimigo para abençoar.', '#ffe66d', 1.2);
  },

  // Confissão: o Padre se recolhe espiritualmente e fica imune a qualquer dano.
  confession(s) {
    const p = this.player;
    p.status.immune = s.immune || 10;
    this.ring(p.x, p.y, 60, 0.8, '#ffe66d', 3);
    this.burst(p.x, p.y, '#ffe66d', 14, 140);
    this.sfx.buff();
    this.text(p.x, p.y - 34, 'Confissão: imune por ' + Math.round(p.status.immune) + 's', '#ffe66d', 15);
  },

  // Unção dos Enfermos: cura toda a vida e fortalece o dano por 15s.
  uncao(s) {
    const p = this.player;
    p.hp = p.maxHp;
    p.status.dmg = s.dmg || 0.30;
    p.status.dur = s.dur || 15;
    p.status.uncaoT = s.dur || 15;
    this.text(p.x, p.y - 26, 'Vida cheia!', '#7cff8a', 17);
    this.healEffect(p);
    this.ring(p.x, p.y, 70, 0.8, '#ffd27f', 4);
    this.burst(p.x, p.y, '#ffd27f', 18, 200);
    this.sfx.heal();
    this.sfx.buff();
    this.text(p.x, p.y - 42, '+30% de dano por 15s', '#ffd27f', 14);
  },

  // Grande Exorcismo: luz sagrada varre a tela, ferindo todos os inimigos visíveis.
  grandeExorcismo(s) {
    const p = this.player;
    const dmg = s.dmg || 140;
    let n = 0;
    for (const m of this.visibleMonsters()) {
      this.damageMonster(m, dmg, s.type || T.HOLY);
      this.burst(m.x, m.y - 8, '#fff3b0', 10, 170);
      n++;
    }
    this.pillarFx(p.x, p.y, 150);
    this.ring(p.x, p.y, 90, 0.9, '#fff3b0', 8);
    this.ring(p.x, p.y, 170, 0.9, '#fff3b0', 6);
    this.ring(p.x, p.y, 250, 0.9, '#ffe9b0', 5);
    this.burst(p.x, p.y, '#ffffff', 36, 400);
    this.burst(p.x, p.y, '#fff3b0', 26, 300);
    this.shake += 18;
    this.sfx.explosion();
    this.sfx.holy();
    if (n === 0) this.banner('Nenhum inimigo para exorcizar.', '#fff3b0', 1.2);
    else this.text(p.x, p.y - 34, 'Grande Exorcismo: ' + n + ' inimigo(s) purgado(s)!', '#fff3b0', 16);
  },
};
