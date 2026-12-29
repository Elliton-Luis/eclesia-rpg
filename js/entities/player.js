import { T, RUN, HOTBAR_SLOTS } from '../data/constants.js';
import { rand } from '../data/utils.js';
import { BLESSINGS } from '../data/blessings.js';
import { PAO } from '../data/charity.js';
import { RELICS, MAX_RELICS } from '../data/relics.js';
import { giftFor } from '../data/chests.js';
import { DODGES } from '../data/dodge.js';
import { TREASURES } from '../data/treasures.js';
import { Particle } from './effects.js';

const DIZZY_SPEED = 0.45;

const FEET = { w: 20, h: 14 };

export class Player {
  constructor(sub, x, y, game) {
    this.sub = sub;
    this.game = game;
    this.x = x;
    this.y = y;
    this.w = 26;
    this.h = 34;
    this.maxHp = sub.hp;
    this.hp = sub.hp;
    this.spd = sub.speed;
    this.str = sub.str;
    this.int = sub.int;
    this.weapon = Object.assign({}, sub.weapon, { tier: 0, dmg: sub.weapon.base });
    this.gold = 0;
    this.fulmen = 0;
    this.paos = 0;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.ghost = false;
    this.mv = { x: 0, y: 0 };
    this.aimAng = 0;
    this.aimDir = { x: 1, y: 0 };
    this.attackCd = 0;
    this.attackAnim = 0;
    this.attackDur = 1;
    this.charging = false;
    this.chargeT = 0;
    this.chargeMax = 1;
    this.spinT = 0;
    this.spinDur = 1;
    this.combo = 0;
    this.comboT = 0;
    this.invuln = 0;
    this.hurtT = 0;
    this.walkT = 0;
    this.dashT = 0;
    this.dashDir = { x: 1, y: 0 };
    this.dashDmg = 0;
    this.dashType = T.PHYS;
    this.dashHit = new Set();
    this.dodge = DODGES[sub.casta];
    this.dizzyT = 0; // tonto: anda devagar e não esquiva
    this.dodgeT = 0;
    this.dodgeCd = 0;
    this.dodgeCdMax = this.dodge.cd;
    this.dodgeDir = { x: 1, y: 0 };
    this.status = { shield: 0, shieldT: 0, dmg: 0, spd: 0, regen: 0, dur: 0, venom: 0, venomCd: 0, fatigue: 0, immune: 0, uncaoT: 0 };
    this.cd = {};
    this.extraSkills = [];
    this.mw = null;
    this.items = {};
    this.blessings = [];
    // Relíquias equipadas e obtidas nesta jornada (máx MAX_RELICS equipadas).
    this.relics = [];
    this.ownedRelics = [];
    this.passiveRegen = 0;
    // Dons dos baús desta jornada (podem repetir) e visuais que a pessoa escondeu.
    this.gifts = [];
    this.hiddenLooks = [];
    this.charms = []; // tesouros em uso
    this.skin = null;
    this.supremeBlessed = false;
    this.supremeUses = 0;
    this.supreme = null;
    // Hotbar: até HOTBAR_SLOTS habilidades equipadas simultaneamente (teclas 1–0).
    // O jogador aprende quantas habilidades quiser; apenas as equipadas aqui
    // podem ser usadas rapidamente em combate.
    this.hotKeys = new Array(HOTBAR_SLOTS).fill(null);
    this.atkSpd = 0; // +0.1 por nível de treino de reflexos
    this.sub.skills.forEach(s => { this.cd[s.id] = 0; });
    // As duas habilidades base da classe iniciam equipadas a partir do slot 2 (índice 1),
// pois o slot 1 (índice 0) é fixo para o ataque principal.
    this.sub.skills.forEach((s, i) => { if (i + 1 < HOTBAR_SLOTS) this.hotKeys[i + 1] = s.id; });
  }

  allSkills() {
    return this.sub.skills.concat(this.extraSkills, this.blessings);
  }

  // Todas as habilidades conhecidas (aprendidas ou concedidas), incluindo a
  // Bênção Suprema quando o jogador foi digno de recebê-la.
  allKnownSkills() {
    const list = this.allSkills();
    if (this.supremeBlessed && this.supreme) list.push(this.supreme);
    return list;
  }

  learnedSkill(id) {
    if (!id) return null;
    return this.allKnownSkills().find(s => s.id === id) || null;
  }

  // Concede a Bênção Suprema (Papa/cheat) e equipa-a automaticamente na hotbar.
  grantSupreme() {
    this.supremeBlessed = true;
    this.supremeUses = 1;
    this.supreme = Object.assign({}, BLESSINGS.bencao_suprema);
    this.tryEquip('bencao_suprema');
  }

  // Garante o item Fulmen Ruptor como habilidade conhecida (compra no Vendedor
  // de uma unidade da jornada atual), equipando-o na
  // hotbar quando ainda não estava aprendido.
  grantFulmen(n) {
    this.fulmen += n;
    if (n <= 0 || this.learnedSkill('fulmen_ruptor')) return;
    this.blessings.push(Object.assign({}, BLESSINGS.fulmen_ruptor));
    this.tryEquip('fulmen_ruptor');
  }

  // Garante o item Pão (Obras de Caridade), análogo ao Fulmen: compra no
  // Vendedor de uma unidade da jornada e equipa na hotbar quando necessário.
  grantPao(n) {
    this.paos += n;
    if (n <= 0 || this.learnedSkill('pao')) return;
    this.blessings.push(Object.assign({}, PAO));
    this.tryEquip('pao');
  }

  // A classe do personagem pode usar a relíquia? 'all' libera para todos;
  // senão valida por subclasse e/ou casta.
  relicAllowed(id) {
    const r = RELICS[id];
    if (!r) return false;
    if (r.allowed === '*') return true;
    if (r.allowed.subs && r.allowed.subs.includes(this.sub.id)) return true;
    if (r.allowed.casta && r.allowed.casta === this.sub.casta) return true;
    return false;
  }

  equipRelic(id) {
    const r = RELICS[id];
    if (!r) return false;
    if (this.relics.includes(id)) return false;
    if (!this.ownedRelics.includes(id)) return false;
    if (!this.relicAllowed(id)) return false;
    if (this.relics.length >= MAX_RELICS) return false;
    const e = r.effects || {};
    if (e.hp) { this.maxHp += e.hp; this.hp += e.hp; }
    if (e.str) this.str += e.str;
    if (e.int) this.int += e.int;
    if (e.spd) this.spd += e.spd;
    if (e.regen) this.passiveRegen = (this.passiveRegen || 0) + e.regen;
    this.relics.push(id);
    return true;
  }

  unequipRelic(id) {
    const i = this.relics.indexOf(id);
    if (i === -1) return false;
    const r = RELICS[id];
    this.relics.splice(i, 1);
    if (r) {
      const e = r.effects || {};
      if (e.hp) { this.maxHp = Math.max(1, this.maxHp - e.hp); this.hp = Math.min(this.hp, this.maxHp); }
      if (e.str) this.str = Math.max(0, this.str - e.str);
      if (e.int) this.int = Math.max(0, this.int - e.int);
      if (e.spd) this.spd = Math.max(0, this.spd - e.spd);
      if (e.regen) this.passiveRegen = Math.max(0, (this.passiveRegen || 0) - e.regen);
    }
    return true;
  }

  // Concede posse de uma relíquia (NPCs, eventos raros). Equipar fica por conta
  // do jogador, respeitando a restrição de classe.
  grantRelic(id) {
    if (!RELICS[id] || this.ownedRelics.includes(id)) return false;
    this.ownedRelics.push(id);
    return true;
  }

  receiveGift(id) {
    const { hp = 0, hpPct = 0, spdPct = 0, str = 0, int = 0 } = giftFor(id, this.sub.casta).add || {};
    const life = hp + Math.round(this.maxHp * hpPct);
    this.gifts.push(id);
    this.maxHp += life;
    this.hp = Math.min(this.maxHp, this.hp + Math.max(0, life));
    this.spd += Math.round(this.spd * spdPct);
    this.str += str;
    this.int += int;
  }

  // Desfaz receiveGift. As partes (hpPct e spdPct) saem do valor atual.
  loseGift(id) {
    const { hp = 0, hpPct = 0, spdPct = 0, str = 0, int = 0 } = giftFor(id, this.sub.casta).add || {};
    this.gifts.splice(this.gifts.indexOf(id), 1);
    this.maxHp = Math.max(1, Math.round((this.maxHp - hp) / (1 + hpPct)));
    this.hp = Math.min(this.hp, this.maxHp);
    this.spd = Math.round(this.spd / (1 + spdPct));
    this.str -= str;
    this.int -= int;
  }

  // Efeitos que valem agora: os dons dos baús e os tesouros em uso.
  effects() { return [...this.gifts.map(id => giftFor(id, this.sub.casta)), ...this.charms.map(id => TREASURES[id])]; }

  // Produto de todos os efeitos que mexem no mesmo valor (ex.: 'damage').
  giftMult(what) { return this.effects().reduce((m, e) => m * (e.mult?.[what] ?? 1), 1); }

  giftSum(what) { return this.effects().reduce((sum, e) => sum + (e[what] || 0), 0); }

  addCharm(id) {
    this.charms.push(id);
    this.shiftStats(TREASURES[id].add, 1);
  }

  removeCharm(id) {
    this.charms = this.charms.filter(x => x !== id);
    this.shiftStats(TREASURES[id].add, -1);
  }

  shiftStats({ hp = 0, str = 0, int = 0, spd = 0 } = {}, sign) {
    this.maxHp += hp * sign;
    this.hp = Math.min(this.maxHp, this.hp + (sign > 0 ? hp : 0));
    this.str += str * sign;
    this.int += int * sign;
    this.spd += spd * sign;
  }

  // Truques com risco que os itens dos chefes dão aos magos.
  hasTrick(name) { return this.gifts.some(id => giftFor(id, this.sub.casta).trick === name); }

  looks() { return this.gifts.filter(id => giftFor(id, this.sub.casta).look && !this.hiddenLooks.includes(id)); }

  // Multiplicador global de cooldown imposto pelas relíquias equipadas.
  relicsCdMult() {
    let m = this.giftMult('cooldown');
    for (const id of this.relics) {
      const e = (RELICS[id] && RELICS[id].effects) || {};
      if (e.cdMult) m *= e.cdMult;
    }
    return m;
  }

  // Slot em que a habilidade está equipada, ou -1 se não estiver.
  findSlot(id) {
    for (let i = 0; i < this.hotKeys.length; i++) {
      if (this.hotKeys[i] === id) return i;
    }
    return -1;
  }

  hotSkill(i) {
    return this.learnedSkill(this.hotKeys[i]);
  }

  // Equipa a habilidade no primeiro slot livre (a partir do slot 2 / índice 1,
// pois o slot 1 / índice 0 é fixo para o ataque principal); retorna false se
// a hotbar estiver cheia.
  tryEquip(id) {
    if (!this.learnedSkill(id) || this.findSlot(id) !== -1) return true;
    for (let i = 1; i < this.hotKeys.length; i++) {
      if (!this.hotKeys[i]) { this.hotKeys[i] = id; return true; }
    }
    return false;
  }

  equipSkill(id, slot) {
    if (slot <= 0 || slot >= this.hotKeys.length) return; // slot 0 reservado p/ ataque
    if (!this.learnedSkill(id)) return;
    // Garante que nunca haja a mesma habilidade duplicada em dois slots.
    for (let i = 0; i < this.hotKeys.length; i++) {
      if (this.hotKeys[i] === id) this.hotKeys[i] = null;
    }
    this.hotKeys[slot] = id;
  }

  unequipSlot(slot) {
    if (slot >= 0 && slot < this.hotKeys.length) this.hotKeys[slot] = null;
  }

  // Ímã: item de utilidade equipável. Está "equipado" quando ocupa um slot da
  // hotbar; enquanto equipado concede o bônus passivo de raio de coleta.
  magnetEquipped() {
    return this.findSlot('ima') !== -1;
  }

  box() { return { x: this.x - this.w / 2, y: this.y - this.h / 2, w: this.w, h: this.h }; }

  // O chão só barra os pés: a cabeça e o peito passam na frente do que está atrás.
  feet(x = this.x, y = this.y) {
    return { x: x - FEET.w / 2, y: y + this.h / 2 - FEET.h, w: FEET.w, h: FEET.h };
  }

  update(dt, g) {
    const K = g.keys;
    const st = this.status;

    this.attackCd = Math.max(0, this.attackCd - dt);
    this.attackAnim = Math.max(0, this.attackAnim - dt);
    this.spinT = Math.max(0, this.spinT - dt);
    this.comboT -= dt;
    if (this.comboT <= 0) this.combo = 0;
    for (const id in this.cd) this.cd[id] = Math.max(0, this.cd[id] - dt);
    this.invuln = Math.max(0, this.invuln - dt);
    this.hurtT = Math.max(0, this.hurtT - dt);

    st.dur -= dt;
    if (st.dur <= 0) { st.dmg = 0; st.spd = 0; st.regen = 0; }
    st.immune = Math.max(0, st.immune - dt);
    if (st.uncaoT > 0) {
      st.uncaoT -= dt;
      if (Math.random() < 0.25) {
        g.particles.push(new Particle({
          x: this.x + rand(-12, 12), y: this.y + rand(-4, 10),
          vx: rand(-8, 8), vy: -28 - Math.random() * 22, life: 0.7,
          color: '#ffcf8a', size: rand(2, 4), grav: 0
        }));
      }
    }
    if (st.shieldT > 0) st.shieldT -= dt; else st.shield = 0;
    // Fadiga espiritual (de exorcismo): lentidão visível e leve enfraquecimento.
    if (st.fatigue > 0) {
      st.fatigue -= dt;
      if (Math.random() < 0.25) {
        g.particles.push(new Particle({
          x: this.x + rand(-12, 12), y: this.y + rand(-8, 14),
          vx: rand(-10, 10), vy: 8 + Math.random() * 10, life: 0.6,
          color: '#7a7a8a', size: 2 + Math.random(), grav: 40
        }));
      }
    }
    // Fe de fé: bônus temporário decrescente
    if (st.faithT > 0) {
      st.faithT -= dt;
      if (st.faithT <= 0) { st.faith = Math.max(0, st.faith - 0.02); }
    }
    if (st.regen > 0 && this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + this.maxHp * st.regen * dt);
      if (Math.random() < 0.15) {
        g.particles.push(new Particle({ x: this.x + rand(-10, 10), y: this.y + rand(-10, 10), vx: 0, vy: 0, life: 0.5, color: '#c4ffb0', size: 3, grav: 0 }));
      }
    }
    // Regeneração passiva de relíquias (não expira com o temporário status.regen).
    if (this.passiveRegen > 0 && this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + this.maxHp * this.passiveRegen * dt);
    }

    const ix = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0);
    const iy = (K.KeyS || K.ArrowDown ? 1 : 0) - (K.KeyW || K.ArrowUp ? 1 : 0);
    const run = K.ShiftLeft || K.ShiftRight;
    // Fadiga corta a velocidade à metade e impede correr.
    const exhaustMul = st.fatigue > 0 ? 0.5 : 1;
    const base = this.spd * (run && st.fatigue <= 0 ? RUN : 1) * (1 + (st.spd || 0)) * exhaustMul * (this.dodgeT > 0 && this.dodge.haste || 1) * (this.dizzyT > 0 ? DIZZY_SPEED : 1);

    let mx = 0, my = 0;
    if (ix !== 0 || iy !== 0) { const l = Math.hypot(ix, iy); mx = ix / l; my = iy / l; }
    this.mv = { x: mx, y: my };

    this.vx += (mx * base - this.vx) * Math.min(1, dt * 12);
    this.vy += (my * base - this.vy) * Math.min(1, dt * 12);
    if (mx !== 0) this.facing = mx > 0 ? 1 : -1;

    if (g.mouseActive && g.mouseMoved) {
      this.aimAng = Math.atan2(g.aim.y - this.y, g.aim.x - this.x);
    } else if (mx !== 0 || my !== 0) {
      this.aimAng = Math.atan2(my, mx);
    }
    this.aimDir = { x: Math.cos(this.aimAng), y: Math.sin(this.aimAng) };

    if (this.dodgeT > 0 && this.dodge.speed) {
      this.vx = this.dodgeDir.x * this.dodge.speed;
      this.vy = this.dodgeDir.y * this.dodge.speed;
    }
    if (this.dashT > 0) {
      this.dashT -= dt;
      this.vx = this.dashDir.x * 920;
      this.vy = this.dashDir.y * 920;
      g.dashHit(this);
      if (Math.random() < 0.6) {
        g.particles.push(new Particle({ x: this.x - this.dashDir.x * 10, y: this.y - this.dashDir.y * 10, vx: -this.dashDir.x * 60, vy: -this.dashDir.y * 60, life: 0.3, color: this.sub.accent, size: 4, grav: 0 }));
      }
    }

    g.world.move(this, this.vx * dt, this.vy * dt);

    if (Math.hypot(this.vx, this.vy) > 20) this.walkT += dt;
  }
}
