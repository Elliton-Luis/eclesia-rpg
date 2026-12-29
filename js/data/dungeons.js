import { SURFACE_H } from './constants.js';

// Masmorras: lugares fora do mapa da superfície. A pessoa entra pela falha de um cristal enorme e sai por outra.
// `rooms` são retângulos [x, y, largura, altura] dentro da masmorra: a primeira sala é a entrada e a
// última é a arena do chefe. `links` diz quais salas têm corredor entre si: ele sai pelo lado da primeira
// e chega por cima ou por baixo da segunda. `vault` é a sala sem saída que guarda um baú.
const SIZE = 72;
const APART = 48; // distância que impede a superfície e as vizinhas de ver ou acordar a masmorra
const rowTop = row => SURFACE_H + APART + row * (SIZE + APART);

const PLANS = [
  {
    id: 'catacumbas', name: 'Catacumbas', x: 8, row: 0, need: 1, danger: 3, gate: { x: 40, y: 200 },
    seal: 'selo_catacumbas', color: '#b05cff', accent: '#e0c0ff', outside: 'Adro das Catacumbas',
    rooms: [[31, 63, 11, 7], [8, 50, 17, 12], [46, 50, 17, 12], [27, 43, 17, 11], [6, 28, 15, 14], [50, 28, 16, 14], [26, 27, 20, 9], [3, 6, 13, 11], [22, 3, 28, 18]],
    links: [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [4, 6], [5, 6], [4, 7], [6, 8]], vault: 7,
    monsters: [['skeleton', 3], ['spider', 2], ['wraith', 1], ['slime', 1]], boss: 'gere_osso',
    msg: 'A falha das Catacumbas ainda está fechada. Derrote Krol na floresta para chegar ao Nível de Batalha 1.'
  },
  {
    id: 'gruta', name: 'Gruta do Execra', x: 164, row: 0, need: 3, danger: 4, gate: { x: 254, y: 202 }, rough: true,
    seal: 'selo_gruta', color: '#e0a04a', accent: '#ffe0a8', outside: 'Boca da Gruta',
    rooms: [[5, 62, 14, 8], [30, 58, 20, 12], [54, 44, 15, 14], [30, 40, 16, 13], [4, 38, 15, 15], [4, 20, 14, 13], [28, 25, 20, 10], [56, 22, 13, 12], [24, 3, 28, 18]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [2, 7], [6, 8]], vault: 7,
    monsters: [['golem', 2], ['shaman', 2], ['wraith', 1], ['bomber', 1]], boss: 'titan',
    msg: 'A falha da gruta é só um risco no cristal. Ela se abre no Nível de Batalha 3.'
  },
  {
    id: 'cova', name: 'Cova do Demônio', x: 320, row: 0, need: 3, danger: 5, gate: { x: 287, y: 95 }, rough: true, lava: true,
    seal: 'selo_profano', color: '#ff5a4a', accent: '#ffb0a0', outside: 'Terra Queimada',
    rooms: [[30, 64, 12, 7], [24, 48, 24, 12], [3, 46, 14, 14], [55, 46, 14, 14], [4, 26, 15, 14], [53, 26, 15, 14], [28, 28, 16, 11], [3, 6, 12, 11], [21, 3, 30, 19]],
    links: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6], [4, 7], [6, 8]], vault: 7,
    monsters: [['demoninho', 3], ['wraith', 2], ['gargula', 1]], boss: 'demonio',
    msg: 'Algo respira atrás do cristal, mas a falha não cede. Volte no Nível de Batalha 3.'
  },
  {
    id: 'forte', name: 'Forte do General', x: 80, row: 1, need: 3, danger: 5, gate: { x: 342, y: 208 },
    seal: 'selo_forte', color: '#c3cee0', accent: '#ffffff', outside: 'Estrada do Forte',
    rooms: [[31, 64, 11, 7], [6, 60, 14, 10], [52, 60, 14, 10], [6, 42, 60, 11], [5, 26, 15, 12], [52, 26, 15, 12], [28, 27, 16, 10], [57, 5, 12, 11], [21, 3, 30, 18]],
    links: [[0, 1], [0, 2], [3, 1], [3, 2], [3, 4], [3, 5], [4, 6], [5, 6], [5, 7], [6, 8]], vault: 7,
    monsters: [['soldado_leal', 3], ['guarda_arquebus', 2], ['demoninho', 1]], boss: 'general',
    msg: 'O cristal do forte ainda não rachou. Volte no Nível de Batalha 3.'
  },
  {
    id: 'torre', name: 'Torre Perdida', x: 240, row: 1, need: 3, danger: 5, gate: { x: 168, y: 160 },
    seal: 'selo_arcano', color: '#7f8cff', accent: '#c8d0ff', outside: 'Átrio da Torre',
    rooms: [[31, 64, 11, 7], [48, 52, 18, 12], [6, 50, 17, 13], [27, 42, 18, 12], [50, 30, 16, 13], [6, 28, 16, 13], [27, 27, 18, 9], [58, 6, 11, 11], [22, 3, 28, 18]],
    links: [[0, 1], [1, 3], [3, 2], [3, 4], [2, 5], [5, 6], [4, 6], [4, 7], [6, 8]], vault: 7,
    monsters: [['espectro_arcano', 3], ['homunculo', 2], ['mumia', 1]], boss: 'arcano',
    msg: 'A falha da torre está fechada. Volte no Nível de Batalha 3.'
  }
];

const centerOf = (d, [x, y, w, h]) => ({ x: d.x + x + (w >> 1), y: d.y + y + (h >> 1) });
const areaOf = (d, [x, y, w, h]) => ({ x: d.x + x, y: d.y + y, w, h });

export const DUNGEONS = PLANS.map(plan => {
  const d = { ...plan, y: rowTop(plan.row), w: SIZE, h: SIZE }, arena = d.rooms[d.rooms.length - 1];
  const bossAt = centerOf(d, arena), entry = centerOf(d, d.rooms[0]);
  return {
    ...d, entry, exit: { x: entry.x - 3, y: entry.y }, bossAt, crystal: { x: bossAt.x, y: d.y + arena[1] + 2 },
    entryRoom: areaOf(d, d.rooms[0]), lair: areaOf(d, arena), vaultAt: centerOf(d, d.rooms[d.vault])
  };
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
