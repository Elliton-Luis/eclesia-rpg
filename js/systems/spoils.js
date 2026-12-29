import { rand } from '../data/utils.js';
import { giftFor } from '../data/chests.js';
import { RELICS } from '../data/relics.js';
import { byId, COIN } from '../dom.js';
import { icon } from '../ui/icons/index.js';

const CRIT_POWER = 2.5, MAX_CRIT = 0.75;
const CHAIN = { reach: 230, targets: 3, power: 0.6 };
const BLAST_RADIUS = 120;
const GOLD_LOST = 0.5;

// Efeitos das graças na luta e o preço da morte.
export const spoils = {
  rollCrit() { return Math.random() < Math.min(MAX_CRIT, this.player.giftSum('crit')) ? CRIT_POWER : 1; },

  // Um raio salta do alvo para os inimigos mais próximos. O raio não gera outro raio.
  chainFrom(m, dmg, type) {
    if (Math.random() >= this.player.giftSum('chain')) return;
    const near = this.monsters.filter(o => o !== m && !o.dying && !o.dead && Math.hypot(o.x - m.x, o.y - m.y) < CHAIN.reach).slice(0, CHAIN.targets);
    let from = m;
    for (const o of near) {
      this.boltFx(from.x, from.y - 14, o.x, o.y - 14, '#8fd3ff');
      this.damageMonster(o, Math.max(1, dmg * CHAIN.power), type, 'echo');
      from = o;
    }
  },

  corpseBlast(m) {
    const share = this.player.giftSum('blast');
    if (!share || m.isBoss) return;
    const { x, y } = m, dmg = m.maxHp * share;
    this.delayed.push({ t: 0.12, fn: () => {
      this.ring(x, y, BLAST_RADIUS, 0.35, '#ff9a3c', 7);
      this.burst(x, y, '#ff9a3c', 16, 300);
      for (const o of this.monsters) if (!o.dying && !o.dead && Math.hypot(o.x - x, o.y - y) < BLAST_RADIUS + o.w / 2) this.damageMonster(o, dmg, 'fire', 'echo');
    } });
  },

  // Chance de o ataque sair duas vezes.
  echo(attack) {
    if (Math.random() < this.player.giftSum('echo')) this.delayed.push({ t: 0.1, fn: attack });
  },

  // A morte leva metade do ouro e um item da jornada. Tesouros e skins são da conta e não se perdem.
  payDeath() {
    const p = this.player, gold = Math.floor(p.gold * GOLD_LOST);
    p.gold -= gold;
    const pool = [...p.gifts.map(id => ['gift', id]), ...p.ownedRelics.map(id => ['relic', id])];
    const [kind, id] = pool[Math.floor(rand(0, pool.length))] || [];
    let name = '';
    if (kind === 'gift') {
      const g = giftFor(id, p.sub.casta);
      name = g.name;
      p.loseGift(id);
      if (g.boss) this.flags.lostGifts = [...(this.flags.lostGifts || []), id];
    } else if (kind === 'relic') {
      ({ name } = RELICS[id]);
      p.unequipRelic(id);
      p.ownedRelics = p.ownedRelics.filter(r => r !== id);
    }
    byId('deathLoss').innerHTML = `<p>Você perdeu <b>${gold}</b> ${COIN}${name ? ' e:' : '.'}</p>${name ? `<div class="lost">${icon(id, 'big')}<b>${name}</b></div>` : ''}`;
    this.saveAfterDeath();
  },

  // Grava já na vila: recarregar a página não devolve o que a morte levou.
  saveAfterDeath() {
    if (!this.saveSlot || this._loading) return;
    const p = this.player, { x, y, hp } = p;
    Object.assign(p, this.startPos, { hp: p.maxHp });
    this._lastAuto = 0;
    this.saveGame(this.saveSlot, true);
    Object.assign(p, { x, y, hp });
  },

  // Quem perdeu o item de um chefe pode tomá-lo de volta: derrube o chefe outra vez.
  returnLostGift(boss) {
    const lost = this.flags.lostGifts || [], chest = this.npcs.find(n => n.kind === 'chest' && n.boss === boss);
    if (!chest || !lost.includes(chest.gift)) return;
    this.flags.lostGifts = lost.filter(id => id !== chest.gift);
    chest.eventDone = false;
    this.text(chest.px, chest.py - 50, 'O baú se encheu de novo!', '#ffe9b0', 18);
  }
};
