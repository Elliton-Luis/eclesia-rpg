import { DUNGEON_REGIONS } from './dungeons.js';

// Regiões: rects em tiles. decor controla o estilo visual, danger a dificuldade.
// priority resolve sobreposição de retângulos (vila dentro do prado, etc.)
export const REGIONS = [
  { id: 'vila', name: 'Vila de Pedra', x: 104, y: 108, w: 30, h: 36, decor: 'town', danger: 0, density: 0, priority: 9,
    monsters: [], rares: [] },
  { id: 'prado', name: 'Prado Sereno', x: 84, y: 90, w: 70, h: 76, decor: 'grass', danger: 1, density: 2, priority: 1,
    monsters: [['slime', 4], ['rato', 2], ['bat', 2], ['wolf', 1]], rares: [] },
  { id: 'campos', name: 'Campos de Trigo', x: 30, y: 100, w: 42, h: 56, decor: 'fields', danger: 1, density: 2, priority: 2,
    monsters: [['rato', 3], ['espantalho', 3], ['slime', 1]], rares: [] },
  { id: 'floresta', name: 'Floresta dos Goblins', x: 60, y: 44, w: 44, h: 40, decor: 'forest', danger: 2, density: 3, priority: 2,
    monsters: [['goblin', 3], ['archer', 1], ['bat', 2], ['wolf', 2], ['bomber', 1]], rares: ['lobisomem'],
    boss: { kind: 'krol_chefe', x: 78, y: 62, access: { x: 60, y: 62 } } },
  { id: 'lobos', name: 'Bosque dos Lobos', x: 120, y: 30, w: 36, h: 27, decor: 'forest', danger: 2, density: 2, priority: 2,
    monsters: [['wolf', 3], ['javali', 2], ['bat', 1]], rares: [] },
  { id: 'norte', name: 'Campo do Norte', x: 156, y: 24, w: 70, h: 26, decor: 'grass', danger: 1, density: 1, priority: 1,
    monsters: [['wolf', 2], ['rato', 2], ['slime', 1]], rares: [] },
  { id: 'sagrado', name: 'Bosque Sagrado', x: 150, y: 58, w: 44, h: 40, decor: 'forest', danger: 2, density: 2, priority: 3,
    monsters: [['corvo', 3], ['javali', 2], ['wolf', 1]], rares: [] },
  { id: 'pantano', name: 'Pântano Sombrio', x: 210, y: 56, w: 42, h: 44, decor: 'swamp', danger: 3, density: 3, priority: 2,
    monsters: [['lodo_corrupto', 3], ['fogo_fatuo', 2], ['crocodilo', 2], ['rato', 1]], rares: [] },
  { id: 'ruinas', name: 'Ruínas de Aurelia', x: 160, y: 128, w: 40, h: 42, decor: 'ruins', danger: 3, density: 3, priority: 2,
    monsters: [['gargula', 2], ['mumia', 2], ['skeleton', 2], ['morteiro', 1]], rares: [] },
  { id: 'cemiterio', name: 'Cemitério dos Esquecidos', x: 28, y: 170, w: 34, h: 44, decor: 'cemetery', danger: 3, density: 3, priority: 2,
    monsters: [['zumbi', 3], ['corvo', 2], ['skeleton', 2], ['necromante', 1]], rares: ['sacerdote_necro'],
    boss: null },
  { id: 'colinas', name: 'Colinas Rochosas', x: 240, y: 156, w: 36, h: 60, decor: 'rocky', danger: 3, density: 3, priority: 2,
    monsters: [['golem', 2], ['minotauro', 2], ['aguia', 2], ['spider', 1]], rares: ['gigante_pedra'] },
  { id: 'templo', name: 'Templo Ruinoso', x: 270, y: 60, w: 40, h: 44, decor: 'ruins', danger: 4, density: 3, priority: 2,
    monsters: [['gargula', 3], ['morteiro', 2], ['skeleton', 2], ['mumia', 2]], rares: ['dragao_bebe'] },
  { id: 'varzea', name: 'Várzea Sul', x: 150, y: 190, w: 40, h: 40, decor: 'grass', danger: 1, density: 1, priority: 1,
    monsters: [['rato', 3], ['slime', 2], ['wolf', 1]], rares: [] },
  { id: 'fronteira', name: 'Fronteira', x: 322, y: 176, w: 38, h: 52, decor: 'grass', danger: 4, density: 3, priority: 2,
    monsters: [['soldado_leal', 2], ['wolf', 3], ['javali', 2]], rares: [] },
  ...DUNGEON_REGIONS
];
