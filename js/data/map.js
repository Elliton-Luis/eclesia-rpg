import { CHESTS } from './chests.js';
import { DUNGEONS } from './dungeons.js';
import { BOSS_LEVEL_REQ } from './monsters.js';
import { NPC_DEFS } from './npcs.js';
import { REGIONS } from './regions.js';

// Mapa de papel: começa em branco e ganha traços conforme o povo fala.
export const MAP_REGIONS = REGIONS.filter(r => !r.indoor && !r.gate);

// Lugares úteis fora da vila. A vila já tem todos os serviços.
const PLACE_KINDS = ['church', 'forge', 'tavern', 'circulo'];
const regionAt = (x, y) => MAP_REGIONS.filter(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h).sort((a, b) => b.priority - a.priority)[0];
export const MAP_PLACES = NPC_DEFS.filter(n => PLACE_KINDS.includes(n.kind) && regionAt(n.x, n.y)?.id !== 'vila')
  .map(({ id, kind, x, y }) => ({ id, kind, x, y }));

export const MAP_CHESTS = CHESTS.filter(c => !c.boss && !c.vault);

const krol = REGIONS.find(r => r.boss?.kind === 'krol_chefe').boss;
export const MAP_BOSSES = [{ id: 'krol_chefe', x: krol.x, y: krol.y }, ...DUNGEONS.map(d => ({ id: d.boss, ...d.gate }))];

const KNOWN_IDS = new Set([...MAP_REGIONS, ...MAP_PLACES, ...MAP_CHESTS].map(m => m.id));
export const isMapMark = id => KNOWN_IDS.has(id);

// O que cada pessoa sabe, além da região em que vive.
const KNOWS = {
  ferreiro: ['ruinas', 'ferreiro_ruinas'], vendedor: ['norte', 'varzea'], mestre: ['sagrado'], alfaiate: ['campos'], guia: ['prado', 'floresta'],
  paroco: ['sagrado', 'capela_sagrada'], bispo_central: ['templo', 'catedral_templo'], taberneiro: ['fronteira', 'taberneira_fronteira'],
  erudito: ['ruinas', 'mestre_circulo'], comandante: ['fronteira', 'templo'], veterano: ['floresta', 'lobos'], santa_ana: ['campos', 'varzea'],
  guarda_bira: ['floresta', 'prado'], coroinha: ['sagrado'], cacadora: ['floresta', 'norte'], lenhador: ['lobos'], trovador: ['pantano', 'sagrado'],
  barqueiro: ['colinas', 'cemiterio'], fazendeiro: ['prado'], roceira: ['cemiterio'], peregrino: ['templo', 'capela_sagrada'], pescador: ['templo'],
  coveiro: ['campos', 'ermida_cemiterio'], velha_zefa: ['varzea'], arqueologo: ['mestre_circulo', 'abadia_ruinas'], vidente: ['pantano'],
  mineiro: ['fronteira', 'igreja_colinas'], sabio: ['pantano', 'catedral_templo'], veterano_fronteira: ['capela_forte'],
  soldado_desertor: ['colinas'], devoto_trevas: ['colinas']
};

export function knowledgeOf(npc, x, y) {
  return [regionAt(x, y)?.id, npc.id, ...(KNOWS[npc.id] || [])].filter(isMapMark);
}

// Os chefes já derrotados e os que o herói já pode enfrentar.
export function bossesOnMap(game) {
  return MAP_BOSSES.filter(b => game.defeatedBosses[b.id] || BOSS_LEVEL_REQ[b.id] <= game.progressLevel);
}
