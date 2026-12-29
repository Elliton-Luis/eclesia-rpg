// Sólidos: blocos que impedem passagem
// 'A' = altar · 'B' = banco de igreja.
// 'm' = pedra negra · 'M' = cristal maligno · 'V' = vazio fora das salas da masmorra.
// 'C' = parede de igreja (prédio religioso real, não decorativo).
export const SOLIDS = new Set(['t', 'r', 'w', 'h', 'v', 'l', 'k', 'o', 'T', 'C', 'A', 'B', 'm', 'M', 'V']);

// Sólidos com hitbox reduzida (árvores, rochas e pedras negras): o jogador pode
// aproximar-se visualmente antes de colidir, dando margem para "espremer" entre elas.
export const SHRINK = new Set(['t', 'r', 'm']);
export const SHRINK_INSET = 9; // px de margem interna em cada lado do tile

// Chars sobre os quais pode nascer spawn (permitem andar)
// 'I' = piso interno de igreja · 'E' = entrada aberta de igreja (caminhável).
export const WALK_SPAWN = new Set(['g', 'p', 'y', 'c', 'f', 'b', 'x', 's', 'd', 'n', 'I', 'E']);

export const WILD_MONSTERS = [['slime', 3], ['rato', 2], ['wolf', 1], ['bat', 1]];