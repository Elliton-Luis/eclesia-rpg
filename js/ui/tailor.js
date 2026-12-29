import { SKINS } from '../data/skins.js';
import { TREASURES } from '../data/treasures.js';
import { byId, COIN } from '../dom.js';
import { priceHtml } from '../systems/collection.js';
import { icon } from './icons/index.js';

export const tailor = {
  openTailor() {
    this.state = 'shop';
    this.buildTailor();
    byId('shop').classList.remove('hidden');
  },

  buildTailor() {
    const p = this.player, panel = byId('shopPanel');
    panel.innerHTML = `<h2>Alfaiate Inês</h2><div class="goldline">${COIN} <b>${p.gold}</b></div>
      <div class="bldSub">A skin é sua para sempre e serve nas 10 classes. Os tesouros caem de monstros, chefes e baús.</div>
      <div class="skins">${this.skinCard(null, 'Original')}${Object.entries(SKINS).map(([id, s]) => this.skinCard(id, s.name)).join('')}</div>
      <button class="btn ghost" id="closeShop">Fechar (Esc)</button>`;
    panel.querySelectorAll('[data-wear]').forEach(b => { b.onclick = () => { this.wearSkin(b.dataset.wear || null); this.buildTailor(); }; });
    panel.querySelectorAll('[data-skin]').forEach(b => { b.onclick = () => { this.buySkin(b.dataset.skin); this.buildTailor(); this.hud(); }; });
    byId('closeShop').onclick = () => this.closeOverlay();
  },

  skinCard(id, name) {
    const worn = (this.player.skin || null) === id, owned = !id || this.collection.skins.includes(id);
    const action = worn ? '<span class="owned">EM USO</span>'
      : owned ? `<button class="btn" data-wear="${id || ''}">Vestir</button>`
        : `<button class="btn" data-skin="${id}"${this.canBuySkin(id) ? '' : ' disabled'}>Comprar</button>`;
    return `<div class="skin${worn ? ' on' : ''}"><img src="${this.classSprite(this.player.sub.id, id)}" alt=""><div><b>${name}</b>${owned ? '' : this.skinCost(id)}${action}</div></div>`;
  },

  skinCost(id) {
    const { gold, items } = this.skinPrice(id);
    const rows = items.map(([item, n]) => {
      const have = this.collection.items[item] || 0;
      return `<span class="${have >= n ? 'ok' : 'miss'}">${icon(item, 'mini')}${TREASURES[item].name} ${have}/${n}</span>`;
    });
    return `<div class="skincost"><span class="${this.player.gold >= gold ? 'ok' : 'miss'}">${priceHtml(gold)}</span>${rows.join('')}</div>`;
  }
};
