import { BOSS_GIFTS } from './boss-gifts.js';
import { DUNGEONS } from './dungeons.js';
import { GRACES } from './graces.js';

// Dons dos baús: valem pela jornada inteira e ficam no save.
// `add` soma uma vez nos atributos (hpPct e spdPct são partes do valor atual).
// `mult` multiplica sempre: damage (causado), taken (recebido), cooldown, attackSpeed, dodge (recarga da esquiva).
// `leech` é a parte do dano causado que volta como vida. `look` é a peça visual no corpo do herói.
// `castas` troca o efeito conforme a casta (itens dos chefes).
export const GIFTS = {
  dom_vigor: { name: 'Pão dos Mártires', color: '#7cff8a', add: { hp: 10 }, text: '+10 de vida máxima' },
  dom_passos: { name: 'Sandálias do Peregrino', color: '#8fd3f5', add: { spdPct: 0.03 }, text: '+3% de velocidade' },
  dom_alma: { name: 'Força da Alma', color: '#ffcf4a', add: { str: 2, int: 2 }, text: '+2 de força e +2 de inteligência' },
  dom_maos: { name: 'Mãos Ligeiras', color: '#ffd23f', mult: { attackSpeed: 1.04 }, text: '+4% de velocidade de ataque' },
  dom_pele: { name: 'Pele de Penitente', color: '#c5cbd8', mult: { taken: 0.97 }, text: '−3% de dano recebido' },
  dom_foco: { name: 'Vela Eterna', color: '#d8b4ff', mult: { cooldown: 0.97 }, text: '−3% de recarga das habilidades' },

  // o que sobra do item de chefe que o clero queima
  cinzas: { name: 'Cinzas Sagradas', color: '#ffb35c', add: { hp: 20, str: 3, int: 3, spdPct: 0.04 }, text: '+20 de vida máxima, +3 de força, +3 de inteligência e +4% de velocidade' },

  ...BOSS_GIFTS,

  veias_negras: { name: 'Sangue Negro', color: '#b05cff', look: true, add: { hpPct: -0.15 }, mult: { damage: 1.25 }, text: '+25% de dano', price: '−15% de vida máxima', lore: 'O cristal corre nas vossas veias.' },
  chifres_pacto: { name: 'Pacto dos Chifres', color: '#d23a3f', look: true, mult: { taken: 1.15 }, leech: 0.04, text: '4% do dano causado volta como vida', price: '+15% de dano recebido', lore: 'Algo assinou o pacto por vós.' },
  bruma_cova: { name: 'Bruma da Cova', color: '#5cffb0', look: true, add: { spdPct: 0.2 }, mult: { dodge: 1.4 }, text: '+20% de velocidade', price: 'A esquiva recarrega 40% mais devagar', lore: 'O chão já não vos reconhece.' },

  ...GRACES
};
// Junta o item com o efeito da casta de quem o usa.
export const giftFor = (id, casta) => ({ ...GIFTS[id], ...GIFTS[id].castas?.[casta] });
export const COMMON_GIFTS = Object.keys(GIFTS).filter(id => id.startsWith('dom_'));

export const CHEST_TIERS = {
  comum: { name: 'Baú', color: '#ffcf6a' },
  raro: { name: 'Baú do Chefe', color: '#6fb8ff' },
  maldito: { name: 'Baú Amaldiçoado', color: '#b05cff' }
};

const COMMON_SPOTS = {
  vila: [106, 141], prado: [151, 93], estrada: [90, 160], campos: [33, 153], floresta: [82, 52], lobos: [133, 33],
  norte: [180, 26], sagrado: [169, 93], pantano: [248, 88], ruinas: [176, 165], colinas: [245, 202], varzea: [186, 213],
  prado_2: [86, 141], campos_2: [55, 151], floresta_2: [98, 54], lobos_2: [122, 50], norte_2: [219, 26], sagrado_2: [167, 63],
  pantano_2: [215, 58], ruinas_2: [163, 130], cemiterio_2: [31, 175], templo_2: [307, 62], varzea_2: [154, 222], fronteira_2: [326, 225],
  // fora das regiões, para quem sai da trilha
  ermo_noroeste: [55, 14], ermo_norte: [90, 20], ermo_leste: [346, 103], ermo_sudeste: [312, 162],
  ermo_sul: [117, 213], ermo_oeste: [10, 147], ermo_nordeste: [323, 35], ermo_centro: [236, 155]
};
const CURSED = [['cemiterio', [36, 209], 'chifres_pacto'], ['templo', [301, 88], 'veias_negras'], ['fronteira', [351, 201], 'bruma_cova']];
const giftOf = boss => Object.keys(BOSS_GIFTS).find(id => BOSS_GIFTS[id].boss === boss);
const CHEST_FROM_BOSS = 5; // tiles entre o centro da arena e o baú

// Baú comum não tem `gift`: o dom sai por sorteio na hora de abrir.
export const CHESTS = [
  ...Object.entries(COMMON_SPOTS).map(([id, [x, y]]) => ({ id: `bau_${id}`, tier: 'comum', x, y })),
  { id: 'bau_krol', tier: 'raro', x: 83, y: 62, gift: giftOf('krol_chefe'), boss: 'krol_chefe' },
  ...DUNGEONS.map(d => ({ id: `bau_${d.id}`, tier: 'raro', x: d.bossAt.x + CHEST_FROM_BOSS, y: d.bossAt.y, gift: giftOf(d.boss), boss: d.boss })),
  ...DUNGEONS.map(d => ({ id: `bau_cofre_${d.id}`, tier: 'comum', vault: true, ...d.vaultAt })),
  ...CURSED.map(([id, [x, y], gift]) => ({ id: `bau_${id}`, tier: 'maldito', x, y, gift }))
];
