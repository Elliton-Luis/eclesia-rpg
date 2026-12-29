import { TILE } from '../data/constants.js';
import { CRYSTAL_SITES } from '../data/dungeons.js';
import { MONSTERS } from '../data/monsters.js';
import { byId } from '../dom.js';

const GROWTH = 1.5;       // cada volta do chefe tem 50% a mais do que a anterior
const RETURN_DELAY = 2.5; // segundos entre abrir o cristal e o chefe surgir
const ROMAN = ['', '', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

// Os cristais entram na lista de NPCs para usar a mesma tecla E.
export function crystalNpcs() {
  return CRYSTAL_SITES.map(s => ({ id: `cristal_${s.boss}`, kind: 'crystal', boss: s.boss, color: s.color, name: 'Cristal partido', action: 'Tocar o cristal partido', px: (s.x + 0.5) * TILE, py: (s.y + 1) * TILE, bobT: 0 }));
}

// O chefe derrotado fecha o cristal. Quem abre o cristal de novo traz o chefe de volta, mais forte.
export const crystals = {
  isCrystalClosed(boss) { return !!this.defeatedBosses[boss] && !this.reopened[boss]; },

  // Save antigo não tem a conta: o chefe que já caiu vale uma vitória.
  winsOver(boss) { return this.bossWins[boss] || (this.defeatedBosses[boss] ? 1 : 0); },

  // Ficha do chefe com a força da volta atual.
  bossDef(def) {
    const wins = this.winsOver(def.id);
    if (!wins) return def;
    const power = GROWTH ** wins, grow = n => Math.round(n * power);
    return { ...def, name: `${def.name} ${ROMAN[wins + 1] || wins + 1}`, hp: grow(def.hp), dmg: grow(def.dmg), gold: def.gold.map(grow) };
  },

  askCrystal(npc) {
    const def = MONSTERS[npc.boss], next = this.bossDef(def), wins = this.winsOver(npc.boss);
    this.setNpcTheme(null);
    this.state = 'talk';
    this.showDialog('Cristal partido', `<p>O cristal está fechado. ${def.name} já caiu ${wins === 1 ? 'uma vez' : `${wins} vezes`}, mas algo ainda se mexe lá dentro.</p>
      <p>Se você abrir o cristal, ele volta <b>50% mais forte</b> do que na última luta: <b>${next.hp}</b> de vida e <b>${next.dmg}</b> de dano. O ouro também cresce 50%.</p>`,
    '<button class="btn" id="crystalOpen">Abrir o cristal</button><button class="btn ghost" id="dlgOk">Deixar fechado</button>');
    byId('crystalOpen').onclick = () => { this.closeDialog(); this.openCrystal(npc.boss); };
  },

  openCrystal(boss) {
    if (!this.isCrystalClosed(boss)) return;
    this.reopened[boss] = true;
    const site = CRYSTAL_SITES.find(s => s.boss === boss), x = (site.x + 0.5) * TILE, y = site.y * TILE;
    for (const chunk of this.world.chunks.values()) for (const point of chunk.spawns) {
      if (point.kind === boss) Object.assign(point, { monster: null, cool: RETURN_DELAY });
    }
    this.burst(x, y - 40, site.color, 40, 360);
    this.ring(x, y, 170, 1, site.color, 7);
    this.shake += 14;
    this.sfx.boss();
    this.banner('O cristal se abriu. Afaste-se!', site.color, RETURN_DELAY);
    if (this.saveSlot && !this._loading) this.saveGame(this.saveSlot, true);
  },

  closeCrystal(boss) {
    this.bossWins[boss] = this.winsOver(boss) + 1;
    delete this.reopened[boss];
  }
};
