export const TILE = 32;
export const RUN = 1.55;

export const T = { PHYS: 'phys', HOLY: 'holy', MAGIC: 'magic' };

export const TYPE_MULT = { WEAK: 1.6, RESIST: 0.45, BOSS_RESIST: 0.7 };

// Aprendizado de habilidades é ilimitado; a restrição fica somente na hotbar
// (até HOTBAR_SLOTS habilidades equipadas para uso rápido, teclas 1–0).
export const HOTBAR_SLOTS = 10;
export const MAX_TRAIN_REFLEX = 10; // 10 treinos de +10% de velocidade de ataque/disparo (máx +100%)

export const MAX_BLESSINGS = 6;
export const BLESSING_KEYS = ['B', 'G', 'U', 'V', 'N'];

// --- Mundo: dados da geração procedural ---
export const WORLD_W = 400;   // largura em tiles
export const SURFACE_H = 240; // altura da superfície em tiles
export const WORLD_H = 480;   // superfície + duas fileiras de masmorras
export const ZOOM = 1.25;    // aproximação da câmera
export const CHUNK = 16;      // tiles por lado de chunk
// Barreira da Igreja Central, em unidades do mundo.
export const CHURCH_BARRIER = { x: 118 * TILE, y: 120 * TILE, r: 640 };
export const WORLD_SEED = 20240811;

// Ritmo dos monstros comuns. Os chefes não usam estes valores.
export const MONSTER_DENSITY = 0.5;          // parte dos pontos de nascimento que vale
export const MONSTER_SPEED = 0.7;
export const MONSTER_RESPAWN = [20, 36];     // segundos, sorteado entre os dois
