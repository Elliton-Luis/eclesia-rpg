import { SKINS } from '../data/skins.js';
import { DROP_CHANCE, MAX_CHARMS, RARITIES, TREASURES } from '../data/treasures.js';
import { Pickup } from '../entities/pickup.js';
import { COIN } from '../dom.js';

// Coleção da conta: vale em todas as jornadas. Vai para o localStorage como um texto de cerca de 50 bytes:
//   versão . skins compradas (bits, base 36) . quantidade de cada tesouro (1 letra) . classe+skin em uso . tesouros em uso
// Cada letra é a posição na tabela em base 36; por isso as tabelas só crescem no fim.
const KEY = 'eclesia_c1', VERSION = '1', MAX_COUNT = 35;
const CLASS_IDS = ['diacono', 'padre', 'bispo', 'papa', 'guerreiro', 'arqueiro', 'inventor', 'elemental', 'psiquico', 'abencoador'];
const SKIN_IDS = Object.keys(SKINS), ITEM_IDS = Object.keys(TREASURES);
const letter = n => n.toString(36), number = c => parseInt(c, 36) || 0;

export function encodeCollection({ skins, items, worn, charms }) {
  const bits = SKIN_IDS.reduce((sum, id, i) => sum + (skins.includes(id) ? 2 ** i : 0), 0);
  const counts = ITEM_IDS.map(id => letter(Math.min(MAX_COUNT, items[id] || 0))).join('').replace(/0+$/, '');
  const looks = Object.entries(worn).map(([sub, skin]) => letter(CLASS_IDS.indexOf(sub)) + letter(SKIN_IDS.indexOf(skin))).join('');
  return [VERSION, letter(bits), counts, looks, charms.map(id => letter(ITEM_IDS.indexOf(id))).join('')].join('.');
}

export function decodeCollection(text) {
  const empty = { skins: [], items: {}, worn: {}, charms: [] };
  const [version, bits = '', counts = '', looks = '', charms = ''] = String(text || '').split('.');
  if (version !== VERSION) return empty;
  const mask = number(bits);
  empty.skins = SKIN_IDS.filter((_, i) => Math.floor(mask / 2 ** i) % 2 === 1);
  ITEM_IDS.forEach((id, i) => { if (counts[i] && number(counts[i])) empty.items[id] = number(counts[i]); });
  for (const [sub, skin] of looks.match(/../g) || []) {
    const id = SKIN_IDS[number(skin)];
    if (CLASS_IDS[number(sub)] && empty.skins.includes(id)) empty.worn[CLASS_IDS[number(sub)]] = id;
  }
  empty.charms = [...new Set([...charms].map(c => ITEM_IDS[number(c)]))].filter(id => empty.items[id]).slice(0, MAX_CHARMS);
  return empty;
}

function drawTreasure(pool) {
  const total = pool.reduce((sum, id) => sum + RARITIES[TREASURES[id].rarity].weight, 0);
  let roll = Math.random() * total;
  return pool.find(id => (roll -= RARITIES[TREASURES[id].rarity].weight) < 0) || pool[0];
}

export const collectionSystem = {
  loadCollection() {
    let text = '';
    try { text = localStorage.getItem(KEY); } catch (e) { /* sem armazenamento: a coleção vale só nesta sessão */ }
    this.collection = decodeCollection(text);
  },

  saveCollection() {
    try { localStorage.setItem(KEY, encodeCollection(this.collection)); } catch (e) { this.banner('O navegador não deixou salvar a coleção.', '#ff6b6b', 2.4); }
  },

  // Veste o herói novo com o que a conta tem.
  dressPlayer() {
    const p = this.player;
    p.skin = this.collection.worn[p.sub.id] || null;
    for (const id of this.collection.charms) p.addCharm(id);
  },

  // Um save antigo pode usar um tesouro que a pessoa já gastou numa skin.
  dropLostCharms() {
    for (const id of [...this.player.charms]) if (!this.collection.items[id]) this.player.removeCharm(id);
  },

  toggleCharm(id) {
    const p = this.player;
    if (p.charms.includes(id)) p.removeCharm(id);
    else if (p.charms.length < MAX_CHARMS) p.addCharm(id);
    else { this.banner(`Você já usa ${MAX_CHARMS} tesouros. Tire um primeiro.`, '#ffd23f', 2); return; }
    this.collection.charms = [...p.charms];
    this.saveCollection();
  },

  gainTreasure(id) {
    const { items } = this.collection, t = TREASURES[id];
    items[id] = Math.min(MAX_COUNT, (items[id] || 0) + 1);
    this.saveCollection();
    this.sfx.upgrade();
    this.banner(items[id] === 1 ? `Tesouro novo: ${t.name}! Use no inventário (I).` : `${t.name} (${items[id]})`, RARITIES[t.rarity].color, 2.6);
  },

  rollTreasure(pool = ITEM_IDS) { return drawTreasure(pool); },

  // Monstro comum: chance pequena. Monstro raro: sempre cai um. Chefe: um raro ou lendário.
  dropTreasure(m) {
    const { boss, rare } = m.def;
    if (!boss && !rare && Math.random() > DROP_CHANCE) return;
    const pool = boss ? ITEM_IDS.filter(id => TREASURES[id].rarity !== 'comum') : ITEM_IDS;
    this.pickups.push(new Pickup(m.x + 26, m.y, 'treasure', this.rollTreasure(pool)));
  },

  skinPrice(id) {
    const { gold, items } = SKINS[id];
    return { gold: this.cheats.gold ? 0 : gold, items: Object.entries(items) };
  },

  canBuySkin(id) {
    const { gold, items } = this.skinPrice(id);
    return this.player.gold >= gold && items.every(([item, n]) => (this.collection.items[item] || 0) >= n);
  },

  buySkin(id) {
    if (this.collection.skins.includes(id) || !this.canBuySkin(id)) return;
    const { gold, items } = this.skinPrice(id);
    this.player.gold -= gold;
    for (const [item, n] of items) {
      this.collection.items[item] -= n;
      if (!this.collection.items[item]) delete this.collection.items[item];
    }
    this.dropLostCharms();
    this.collection.charms = [...this.player.charms];
    this.collection.skins.push(id);
    this.sfx.buy();
    this.wearSkin(id);
    // O ouro sai da jornada e a skin fica na conta: grava os dois juntos.
    if (this.saveSlot) this.saveGame(this.saveSlot, true);
  },

  wearSkin(id) {
    const p = this.player;
    p.skin = id;
    if (id) this.collection.worn[p.sub.id] = id;
    else delete this.collection.worn[p.sub.id];
    this.saveCollection();
    this.burst(p.x, p.y, '#ffe9b0', 14, 200);
  }
};

export const priceHtml = gold => `${gold.toLocaleString('pt-BR')} ${COIN}`;
