import { SURFACE_H } from './constants.js';

// Masmorras: lugares fora do mapa da superfície. A pessoa entra pela falha de um cristal enorme e sai por outra.
// `rooms` são retângulos [x, y, largura, altura] dentro da masmorra: a primeira sala é a entrada e a
// última é a arena do chefe. `links` diz quais salas têm corredor entre si.
const SIZE = 40;
const TOP = SURFACE_H + 48; // distância que impede a superfície de ver ou acordar a masmorra

const PLANS = [
  {
    id: 'catacumbas', name: 'Catacumbas', x: 16, need: 1, danger: 3, gate: { x: 40, y: 200 },
    seal: 'selo_catacumbas', color: '#b05cff', accent: '#e0c0ff', outside: 'Adro das Catacumbas',
    rooms: [[15, 32, 10, 6], [3, 22, 13, 9], [24, 22, 13, 9], [10, 3, 20, 13]], links: [[0, 1], [0, 2], [1, 3], [2, 3]],
    monsters: [['skeleton', 3], ['spider', 2], ['wraith', 1], ['slime', 1]], boss: 'gere_osso',
    msg: 'A falha das Catacumbas ainda está fechada. Derrote Krol na floresta para chegar ao Nível de Batalha 1.'
  },
  {
    id: 'gruta', name: 'Gruta do Execra', x: 96, need: 3, danger: 4, gate: { x: 254, y: 202 }, rough: true,
    seal: 'selo_gruta', color: '#e0a04a', accent: '#ffe0a8', outside: 'Boca da Gruta',
    rooms: [[3, 31, 11, 7], [22, 29, 15, 9], [24, 17, 12, 8], [4, 15, 13, 10], [9, 2, 20, 10]], links: [[0, 1], [1, 2], [2, 3], [3, 4]],
    monsters: [['golem', 2], ['shaman', 2], ['wraith', 1], ['bomber', 1]], boss: 'titan',
    msg: 'A falha da gruta é só um risco no cristal. Ela se abre no Nível de Batalha 3.'
  },
  {
    id: 'cova', name: 'Cova do Demônio', x: 176, need: 3, danger: 5, gate: { x: 287, y: 95 }, rough: true, lava: true,
    seal: 'selo_profano', color: '#ff5a4a', accent: '#ffb0a0', outside: 'Terra Queimada',
    rooms: [[15, 32, 10, 6], [13, 20, 14, 9], [2, 20, 8, 9], [30, 20, 8, 9], [9, 2, 22, 14]], links: [[0, 1], [1, 2], [1, 3], [1, 4]],
    monsters: [['demoninho', 3], ['wraith', 2], ['gargula', 1]], boss: 'demonio',
    msg: 'Algo respira atrás do cristal, mas a falha não cede. Volte no Nível de Batalha 3.'
  },
  {
    id: 'forte', name: 'Forte do General', x: 272, need: 3, danger: 5, gate: { x: 342, y: 208 },
    seal: 'selo_forte', color: '#c3cee0', accent: '#ffffff', outside: 'Estrada do Forte',
    rooms: [[14, 31, 12, 7], [3, 28, 8, 9], [29, 28, 8, 9], [5, 17, 30, 8], [9, 2, 22, 12]], links: [[0, 1], [0, 2], [0, 3], [3, 4]],
    monsters: [['soldado_leal', 3], ['guarda_arquebus', 2], ['demoninho', 1]], boss: 'general',
    msg: 'O cristal do forte ainda não rachou. Volte no Nível de Batalha 3.'
  },
  {
    id: 'torre', name: 'Torre Perdida', x: 352, need: 3, danger: 5, gate: { x: 168, y: 160 },
    seal: 'selo_arcano', color: '#7f8cff', accent: '#c8d0ff', outside: 'Átrio da Torre',
    rooms: [[15, 33, 10, 5], [26, 23, 11, 8], [3, 20, 12, 10], [25, 13, 12, 7], [6, 2, 20, 10]], links: [[0, 1], [1, 2], [2, 3], [3, 4]],
    monsters: [['espectro_arcano', 3], ['homunculo', 2], ['mumia', 1]], boss: 'arcano',
    msg: 'A falha da torre está fechada. Volte no Nível de Batalha 3.'
  }
];

const centerOf = (d, [x, y, w, h]) => ({ x: d.x + x + (w >> 1), y: TOP + y + (h >> 1) });

export const DUNGEONS = PLANS.map(d => {
  const arena = d.rooms[d.rooms.length - 1], bossAt = centerOf(d, arena), entry = centerOf(d, d.rooms[0]);
  return { ...d, y: TOP, w: SIZE, h: SIZE, entry, exit: { x: entry.x - 3, y: entry.y }, bossAt, crystal: { x: bossAt.x, y: TOP + arena[1] + 2 } };
});

// Cristais malignos: de cada um nasceu um chefe. O de Krol fica na superfície, na floresta.
export const CRYSTAL_SITES = [
  { boss: 'krol_chefe', x: 78, y: 57, color: '#5cff9a' },
  ...DUNGEONS.map(d => ({ boss: d.boss, ...d.crystal, color: d.color }))
];

// Em volta de cada portal a terra adoece.
const BLIGHT_W = 19, BLIGHT_H = 15;
export const DUNGEON_REGIONS = DUNGEONS.flatMap(d => [
  {
    id: d.id, name: d.name, x: d.x, y: d.y, w: d.w, h: d.h, decor: 'dungeon', danger: d.danger, density: 5, priority: 5,
    indoor: true, monsters: d.monsters, rares: [], boss: { kind: d.boss, ...d.bossAt }
  },
  {
    id: `chaga_${d.id}`, name: d.outside, x: d.gate.x - (BLIGHT_W >> 1), y: d.gate.y - (BLIGHT_H >> 1), w: BLIGHT_W, h: BLIGHT_H,
    decor: 'blight', danger: d.danger, density: 2, priority: 4, monsters: d.monsters.slice(0, 2), rares: [], gate: d.gate
  }
]);
