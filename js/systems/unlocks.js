import { CASTAS, CLASS_TIER, SUBCLASSES, SUB_ORDER, UNLOCKS, castaLine } from '../data/classes.js';
import { CRYSTAL_SITES } from '../data/dungeons.js';

// Feitos de cada casta, guardados no perfil: { clero: [melhorias, chefes] }.
// `melhorias` é o recorde numa jornada só. `chefes` soma todas as jornadas, com 1 bit por chefe.
const BOSS_IDS = CRYSTAL_SITES.map(site => site.boss);
const maskOf = ids => ids.reduce((mask, id) => mask | (BOSS_IDS.includes(id) ? 1 << BOSS_IDS.indexOf(id) : 0), 0);
const countBits = mask => BOSS_IDS.filter((_, i) => mask & (1 << i)).length;

export const unlocks = {
  // Melhorias da jornada: níveis da arma e tomos comprados.
  upgradeLevel() {
    const tomes = Object.entries(this.shopN).filter(([id]) => id.startsWith('tome_')).reduce((sum, [, n]) => sum + n, 0);
    return this.player.weapon.tier + tomes;
  },

  // Condições de uma classe, com o progresso atual: [{ label, have, need }].
  unlockSteps(subId, rec = this.loadRecords()) {
    const { upgrades, anyOf, bosses, text } = UNLOCKS[CLASS_TIER[subId]];
    const [level = 0, mask = 0] = rec.feats?.[SUBCLASSES[subId].casta] || [];
    return [
      { label: 'Melhorias na mesma jornada', have: Math.min(level, upgrades), need: upgrades },
      { label: text, have: Math.min(countBits(anyOf ? mask & maskOf(anyOf) : mask), bosses), need: bosses }
    ];
  },

  isClassUnlocked(subId, rec = this.loadRecords()) {
    // Cheat de desenvolvimento: libera todas as classes só nesta sessão.
    if (this.cheats.libera_tudo) return true;
    // O Papa é a classe secreta: só o Papa Leão XI a vende, na aparição rara dele.
    if (subId === 'papa') return !!rec.popeUnlocked;
    if (!CLASS_TIER[subId]) return true;
    // Regra antiga: quem já venceu com a classe anterior continua com esta.
    const line = castaLine(SUBCLASSES[subId].casta);
    if (rec.byClass?.[line[line.indexOf(subId) - 1]]?.wins > 0) return true;
    return this.unlockSteps(subId, rec).every(step => step.have >= step.need);
  },

  unlockHint(subId) {
    if (subId === 'papa') return 'compre-o por 20.000 moedas quando ele aparecer no mundo';
    const { upgrades, hint } = UNLOCKS[CLASS_TIER[subId]];
    return `com ${CASTAS[SUBCLASSES[subId].casta].name}, faça ${upgrades} melhorias e ${hint}`;
  },

  // Anota o que a jornada já alcançou e avisa se uma classe abriu.
  noteFeats() {
    const { casta } = this.player.sub, rec = this.loadRecords();
    const [level = 0, mask = 0] = rec.feats?.[casta] || [];
    const now = [Math.max(level, this.upgradeLevel()), mask | maskOf(Object.keys(this.defeatedBosses).filter(id => this.defeatedBosses[id]))];
    if (now[0] === level && now[1] === mask) return;
    const line = SUB_ORDER.filter(id => SUBCLASSES[id].casta === casta);
    const closed = line.filter(id => !this.isClassUnlocked(id, rec));
    rec.feats = { ...rec.feats, [casta]: now };
    this.persistProfile(rec);
    const opened = closed.filter(id => this.isClassUnlocked(id, rec)).map(id => SUBCLASSES[id].name);
    if (opened.length) this.delayed.push({ t: 3.2, fn: () => { this.sfx.unlock(); this.banner(`Classe liberada: ${opened.join(' e ')}!`, '#ffe9b0', 4); } });
  }
};
