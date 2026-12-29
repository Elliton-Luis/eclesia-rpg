import { T } from '../../data/constants.js';

export const damage = {
  calcStatDmg(type, mult) {
    const p = this.player;
    const w = p.weapon.dmg;
    const stat = type === T.PHYS ? p.str : p.int;
    // Obras de Caridade: a casta Clero amplia o dano mágico/sagrado conforme a
    // Caridade acumulada na jornada (+4% por 5 pts, teto +40%).
    let bonus = 1;
    if (p.sub.casta === 'clero' && (type === T.HOLY || type === T.MAGIC)) {
      bonus += this.charityBonus();
    }
    return Math.round((w + stat * 0.7) * mult * (1 + (p.status.dmg || 0)) * bonus * p.giftMult('damage'));
  },

  nearestMonster(x, y, maxD) {
    let best = null, bd = maxD;
    for (const m of this.monsters) {
      if (m.dying || m.dead) continue;
      const d = Math.hypot(m.x - x, m.y - y);
      if (d < bd) { bd = d; best = m; }
    }
    return best;
  },

  damageMonster(m, base, type, src) {
    if (m.dying || m.dead) return;
    const mult = m.weakMult(type);
    const crit = src === 'echo' ? 1 : this.rollCrit();
    let dmg = Math.max(1, Math.round(base * mult * crit));
    if (m.shield > 0) {
      const absorbed = Math.min(m.shield, dmg);
      m.shield -= absorbed;
      dmg -= absorbed;
      this.text(m.x, m.y - 34, 'Escudo -' + absorbed, '#ffe9a0', 13);
      if (dmg <= 0) { this.sfx.shield(); return; }
    }
    m.hp -= dmg;
    m.hitT = 0.12;
    this.stats.dmgDealt += dmg;
    const p = this.player, leech = p.giftSum('leech');
    if (leech) p.hp = Math.min(p.maxHp, p.hp + dmg * leech);
    const color = mult > 1 ? '#ffd23f' : mult < 1 ? '#9aa0aa' : '#ffffff';
    const size = mult > 1 ? 16 : mult < 1 ? 12 : 14;
    this.text(m.x, m.y - 20, crit > 1 ? `${dmg}!` : dmg, crit > 1 ? '#ff9a3c' : color, crit > 1 ? size + 9 : size);
    this.sparkFx(m.x, m.y - 8, crit > 1 ? '#ff9a3c' : '#fff', crit > 1 ? 46 : 24);
    this.burst(m.x, m.y - 8, color, mult > 1 ? 8 : 5, 130);
    this.shake += mult > 1 ? 4 : 2;
    this.sfx.hit();
    this.addCombo(1);
    if (this.comboStreak > this.stats.maxCombo) this.stats.maxCombo = this.comboStreak;
    if (m.isBoss && dmg > 0 && m.hp > 0) this.checkBossPhase(m);
    if (src !== 'echo') this.chainFrom(m, dmg / mult, type);
    if (m.hp <= 0) this.killMonster(m);
  },

  // Monstros na tela: alvo das habilidades que atingem "a tela inteira".
  visibleMonsters() {
    const { x, y, w, h } = this.cam;
    return this.monsters.filter(m => !m.dying && !m.dead &&
      m.x + m.w / 2 > x && m.x - m.w / 2 < x + w && m.y + m.h / 2 > y && m.y - m.h / 2 < y + h);
  },

  addCombo(k) {
    this.comboStreak = this.comboStreak || 0;
    this.comboStreak += k;
    this.comboT = 2.5;
  },

  hitkill(m) {
    if (m.dying || m.dead) return;
    m.hp = 0;
    this.killMonster(m);
  },
};
