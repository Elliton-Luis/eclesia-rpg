import { GRACE_IDS, GRACES, graceNeed, graceWorth } from '../data/graces.js';
import { byId } from '../dom.js';
import { icon } from '../ui/icons/index.js';

const CHOICES = 3;
export const newGrace = () => ({ level: 0, xp: 0, offers: [] });

function drawOffer() {
  const pool = [...GRACE_IDS];
  return Array.from({ length: CHOICES }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
}

export const graces = {
  gainGrace(m) {
    const { grace, player: p } = this;
    grace.xp += graceWorth(m);
    while (grace.xp >= graceNeed(grace.level)) {
      grace.xp -= graceNeed(grace.level);
      grace.level++;
      grace.offers.push(drawOffer());
      this.pillar(p.x, p.y + 16, '#ffe9a0', 34);
      this.ring(p.x, p.y, 120, 0.7, '#ffe9a0', 5);
      this.sfx.upgrade();
      this.banner('Uma graça desceu. Aperte G para escolher.', '#ffe9a0', 2.6);
    }
  },

  // A pessoa abre quando quiser: no meio da luta, um clique de ataque escolheria sem querer.
  openGraces() {
    const offer = this.grace.offers[0];
    if (!offer) { this.banner('Nenhuma graça espera por você. Derrote inimigos.', '#ffe9b0', 1.8); return; }
    this.setNpcTheme(null);
    this.state = 'talk';
    const card = id => {
      const g = GRACES[id], has = this.player.gifts.filter(x => x === id).length;
      return `<button class="grace-card" data-grace="${id}" style="--c:${g.color}">${icon(id, 'big')}<b>${g.name}</b><span>${g.text}</span><i>${has ? `Você já tem ${has}` : 'Nova'}</i></button>`;
    };
    const more = this.grace.offers.length - 1;
    this.showDialog('Escolha uma graça', `<div class="graces">${offer.map(card).join('')}</div>`, `<button class="btn ghost" id="dlgOk">Depois${more ? ` (faltam ${more + 1})` : ''}</button>`);
    byId('dialogPanel').querySelectorAll('[data-grace]').forEach(b => { b.onclick = () => this.takeGrace(b.dataset.grace); });
  },

  takeGrace(id) {
    const p = this.player;
    this.grace.offers.shift();
    p.receiveGift(id);
    this.closeDialog();
    this.pillar(p.x, p.y + 16, GRACES[id].color, 40);
    this.burst(p.x, p.y, GRACES[id].color, 26, 260);
    this.sfx.buff();
    this.hud();
    if (this.saveSlot && !this._loading) this.saveGame(this.saveSlot, true);
    if (this.grace.offers.length) this.openGraces();
  }
};
