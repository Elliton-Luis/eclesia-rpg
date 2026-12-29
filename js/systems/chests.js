import { TILE } from '../data/constants.js';
import { CHESTS, CHEST_TIERS, COMMON_GIFTS, GIFTS, giftFor } from '../data/chests.js';
import { MONSTERS } from '../data/monsters.js';
import { randArr } from '../data/utils.js';
import { Pickup } from '../entities/pickup.js';
import { byId } from '../dom.js';
import { icon } from '../ui/icons/index.js';

const effectHtml = g => `<p><b>${g.text}</b>${g.price ? `<br><b class="price">${g.price}</b>` : ''}</p>`;

const ENDING_DELAY = 5; // segundos para pegar o tesouro antes da tela de vitória

// Os baús entram na lista de NPCs: assim usam a mesma tecla e o mesmo save (`eventDone` = aberto).
export function chestNpcs() {
  return CHESTS.map(c => ({ ...c, kind: 'chest', name: CHEST_TIERS[c.tier].name, action: 'Abrir o baú', px: (c.x + 0.5) * TILE, py: (c.y + 0.5) * TILE, bobT: 0, eventDone: false }));
}

export const chests = {
  isChestLocked(chest) { return !!chest.boss && !this.defeatedBosses[chest.boss]; },

  openGiftChest(chest) {
    if (this.isChestLocked(chest)) {
      this.banner(`Correntes negras prendem o baú. Derrote ${MONSTERS[chest.boss].name}.`, '#ffd23f', 2.6);
      this.sfx.shield();
      return;
    }
    const id = chest.gift || randArr(COMMON_GIFTS);
    // O clero escolhe antes de o baú se gastar: fechar a janela não perde o item.
    if (GIFTS[id].power && this.player.sub.casta === 'clero') this.offerBurning(chest, id);
    else this.takeGift(chest, id);
  },

  takeGift(chest, id) {
    this.spendChest(chest);
    this.player.receiveGift(id);
    const g = giftFor(id, this.player.sub.casta);
    this.showGift(id, g.name, `${g.lore ? `<p>${g.lore}</p>` : ''}${effectHtml(g)}
      <p>Vale até o fim desta jornada.${g.look ? ' Para esconder o visual, abra o inventário (I).' : ''}</p>`);
    this.finishGift();
  },

  offerBurning(chest, id) {
    const g = giftFor(id, 'clero'), { power } = g;
    this.showGift(id, g.name, `<p>${g.lore} Podeis vestir o item ou queimá-lo no altar.</p>
      <p><b>Vestir:</b> ${g.text}.<br><b>Queimar por força:</b> ${GIFTS.cinzas.text}.<br><b>Queimar por um poder:</b> ${power.name}. ${power.desc}</p>`,
    '<button class="btn" id="giftWear">Vestir</button><button class="btn" id="giftAshes">Queimar: força</button><button class="btn" id="giftPower">Queimar: poder</button>');
    byId('giftWear').onclick = () => this.takeGift(chest, id);
    byId('giftAshes').onclick = () => this.takeGift(chest, 'cinzas');
    byId('giftPower').onclick = () => {
      this.spendChest(chest);
      this.learnPower(power);
      this.showGift(power.id, power.name, `<p>As chamas sobem e o poder desce sobre vós.</p><p><b>${power.desc}</b></p><p>Use-o pela barra de habilidades.</p>`);
      this.finishGift();
    };
  },

  learnPower(power) {
    const p = this.player;
    if (p.learnedSkill(power.id)) return;
    p.extraSkills.push({ ...power });
    p.tryEquip(power.id);
    this.buildSkillbar();
  },

  spendChest(chest) {
    const { color } = CHEST_TIERS[chest.tier];
    chest.eventDone = true;
    this.burst(chest.px, chest.py - 10, color, 26, 300);
    this.ring(chest.px, chest.py, 70, 0.6, color, 5);
    this.sfx.upgrade();
    this.pickups.push(new Pickup(chest.px + 34, chest.py + 10, 'treasure', this.rollTreasure()));
  },

  finishGift() {
    this.hud();
    this.tryEnding();
    if (this.saveSlot && !this._loading) this.saveGame(this.saveSlot, true);
  },

  showGift(id, title, body, buttons = '<button class="btn" id="dlgOk">Aceitar</button>') {
    this.state = 'talk';
    this.showDialog(title, `<div class="giftgot">${icon(id, 'big')}<div>${body}</div></div>`, buttons);
  },

  // As correntes caem junto com o chefe.
  freeBossChest(boss) {
    const chest = this.npcs.find(n => n.kind === 'chest' && n.boss === boss);
    if (!chest || chest.eventDone) return;
    this.burst(chest.px, chest.py - 14, '#8a7fa8', 24, 260);
    this.ring(chest.px, chest.py, 80, 0.8, CHEST_TIERS.raro.color, 5);
    this.text(chest.px, chest.py - 50, 'As correntes caíram!', '#ffe9b0', 18);
  },

  // Com os chefes finais mortos, o baú do último deles encerra a jornada.
  tryEnding() {
    const last = this.flags.lastFinal && this.npcs.find(n => n.kind === 'chest' && n.boss === this.flags.lastFinal);
    if (last && last.eventDone && !this.finished) this.endT = ENDING_DELAY;
  },

  chestCount() {
    const all = this.npcs.filter(n => n.kind === 'chest');
    return { open: all.filter(n => n.eventDone).length, total: all.length };
  }
};
