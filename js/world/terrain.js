import { TOWN_BUILDINGS, CHURCHES, houseTile, blocksFacade } from './buildings.js';
import { churchTile } from './church-plan.js';
import { WORLD_W, SURFACE_H, CHURCH_BARRIER, TILE } from '../data/constants.js';
import { NPC_DEFS } from '../data/npcs.js';
import { hash2 } from './noise.js';
import { dungeonTile, isCrystalTile } from './dungeon-plan.js';

const MIX_REACH = 7; // largura, em tiles, da faixa em que dois biomas se misturam
const OPEN_DECORS = new Set(['grass', 'fields', 'forest', 'swamp', 'rocky', 'cemetery', 'ruins', 'blight']);
// Ninguém fica preso em pedra, árvore ou parede: há uma clareira em volta de cada personagem.
const CLEARINGS = new Set(NPC_DEFS.flatMap(n => [-1, 0, 1].flatMap(dy => [-1, 0, 1].map(dx => `${n.x + dx},${n.y + dy}`))));
const isOpen = r => !r || OPEN_DECORS.has(r.decor);
// Parte das árvores que some a 1, 2 e 3 tiles da trilha, para a copa não cobrir o caminho.
export const PATH_THINNING = [0.6, 0.45, 0.25];
const STONE_RATE = 0.0025;   // chance de pedra negra por tile, para cada ponto de perigo
const BLIGHT_STONES = 0.05;
const spread = h => ((h >>> 0) % 1000 / 1000 - 0.5) * 2 * MIX_REACH;

export const worldTerrain = {
  // Bioma que decide a vegetação do tile. Perto da divisa, sorteia um dos dois lados:
  // quanto mais longe da divisa, mais raro é o bioma vizinho.
  floraAt(gx, gy) {
    const own = this.regionAt(gx, gy);
    if (!isOpen(own)) return own;
    const x = Math.round(gx + spread(hash2(gx * 31 + 5, gy * 17 + 9)));
    const y = Math.round(gy + spread(hash2(gx * 13 + 7, gy * 37 + 3)));
    const other = this.regionAt(x, y);
    return isOpen(other) ? other : own;
  },

  floraRegion(gx, gy) {
    const r = this.floraAt(gx, gy);
    return r ? r.id : '';
  },

  // char determinístico para um tile global
  charFor(gx, gy) {
    // borda do mundo -> rochas
    if (gy >= SURFACE_H) {
      const under = this.regionAt(gx, gy);
      return under ? dungeonTile(under.id, gx, gy) : 'V';
    }
    if (gx <= 0 || gx >= WORLD_W - 1 || gy <= 3 || gy >= SURFACE_H - 3) return 'r';
    if (isCrystalTile(gx, gy)) return 'M';
    if (this.access.has(gx + ',' + gy)) return 'g';
    const r = this.regionAt(gx, gy);
    let c;
    const flora = this.floraAt(gx, gy);
    if (!flora) c = this.wildChar(gx, gy);
    else if (flora.decor === 'town') c = this.townChar(gx, gy);
    else c = this.regionChar(gx, gy, flora);
    // Igrejas reais (Arquidiocese e catedrais dos Bispos): sobrepõem o terreno
    // natural em qualquer bioma — sempre como construções fechadas.
    const church = this.churchAt(gx, gy);
    if (church) c = this.churchCell(gx, gy, church);
    else if ((!r || r.decor !== 'town') && 'trhxq'.includes(c) && CLEARINGS.has(gx + ',' + gy)) c = 'g';
    // caminhos naturais atravessam o campo (nunca dentro da vila)
    if (this.pathTiles.has(gx + ',' + gy) && (!r || r.decor !== 'town') && this.canBePath(c)) return 'n';
    // trilhas pisadas dentro da vila (ligam portas à praça)
    if (r && r.decor === 'town' && c === 'g' && this.wornTiles.has(gx + ',' + gy)) return 'n';
    if (c === 't' && this.isThinned(gx, gy)) return 'g';
    // árvores e rochedos destruídos (Fulmen Ruptor) nunca renascem: a chave
    // registrada em destroyedKeys sobrepõe a geração procedural do terreno.
    if ((c === 't' || c === 'r') && this.destroyedKeys.has(gx + ',' + gy)) return 'g';
    if (c === 'g' && this.isBlackStone(gx, gy, r)) return 'm';
    return c;
  },

  isThinned(gx, gy) {
    const far = this.pathSides.get(gx + ',' + gy);
    return far !== undefined && (hash2(gx * 23 + 1, gy * 41 + 13) >>> 0) % 1000 < PATH_THINNING[far - 1] * 1000;
  },

  // Pedras negras: a fonte dos monstros. Quanto mais perigosa a região, mais pedras.
  // O escudo da Igreja não deixa nenhuma nascer perto da vila.
  isBlackStone(gx, gy, region) {
    const key = gx + ',' + gy;
    if (CLEARINGS.has(key) || this.destroyedKeys.has(key)) return false;
    if (Math.hypot(gx * TILE - CHURCH_BARRIER.x, gy * TILE - CHURCH_BARRIER.y) < CHURCH_BARRIER.r) return false;
    const rate = region && region.decor === 'blight' ? BLIGHT_STONES : STONE_RATE * (region ? region.danger : 1);
    return (hash2(gx * 47 + 11, gy * 29 + 3) >>> 0) % 10000 < rate * 10000;
  },

  regionChar(gx, gy, r) {
    const p = (hash2(gx, gy) >>> 0) % 1000 / 1000;
    const d = r.decor;
    const len = r.w;

    if (d === 'blight') {
      if (p < 0.07) return 't';
      return p < 0.11 ? 'r' : 'g';
    }
    if (d === 'swamp') {
      if (p < 0.26) return 'q';
      if (p < 0.5) return 's';
      if (p < 0.54) return 't';
      return 'g';
    }
    if (d === 'rocky') {
      if (p < 0.55) return 'r';
      if (p < 0.58) return 't';
      return 'g';
    }
    if (d === 'cemetery') {
      if (p < 0.06) return 'b';
      if (p < 0.1) return 't';
      if (p < 0.13) return 'r';
      return 'g';
    }
    if (d === 'ruins') {
      if (p < 0.28) return 'x';
      if (p < 0.72) return 'f';
      return 'g';
    }
    if (d === 'fields') {
      if (p < 0.55 && ((gx + len) & 1) === 0) return 'y';
      if (p < 0.62) return 'g';
      if (p < 0.66) return 't';
      return 'g';
    }
    if (d === 'forest') {
      const leafClear = this.destroyedKeys.has(gx + ',' + gy);
      if (p < 0.4 && !leafClear) return 't';
      if (p < 0.45) return 'r';
      return 'g';
    }
    // grass / others
    if (p < 0.07) return 't';
    if (p < 0.1) return 'r';
    return 'g';
  },

  wildChar(gx, gy) {
    const p = (hash2(gx, gy) >>> 0) % 1000 / 1000;
    if (p < 0.18) return 't';
    if (p < 0.21) return 'r';
    return 'g';
  },

  // layout fixo da Vila de Pedra
  // Regra de ouro: os EDIFÍCIOS decidem primeiro e a praça/ruas preenchem o
  // resto. Assim nenhuma praça corta uma casa, nenhuma porta fica órfã e todo
  // telhado está apoiado numa construção fechada.
  townChar(gx, gy) {
    const arch = this.churchCell(gx, gy, CHURCHES[0]);
    if (arch) return arch;
    if (gx === 126 && gy === 111) return 'o'; // barril da taverna
    if (gx === 123 && gy === 133) return 'T'; // cristal da torre do erudito
    for (const b of TOWN_BUILDINGS) {
      const c = houseTile(b, gx, gy);
      if (c) return c;
    }
    // praça e ruas — decididas DEPOIS dos edifícios (nunca cortam uma casa),
    // formando ruas contínuas ao redor da Arquidiocese e entre as casas.
    const plaza =
      (gx >= 112 && gx <= 126 && gy >= 114 && gy <= 121) ||  // praça central ao redor da Arquidiocese
      (gx >= 112 && gx <= 123 && gy >= 108 && gy <= 109) ||  // via norte
      (gx >= 111 && gx <= 112 && gy >= 113 && gy <= 121) ||  // via oeste
      (gx >= 120 && gx <= 126 && gy >= 122 && gy <= 124) ||  // praça leste
      (gx >= 104 && gx <= 107 && gy >= 124 && gy <= 131) ||  // ruela a oeste do mercado
      (gx >= 106 && gx <= 120 && gy >= 132 && gy <= 133) ||  // rua do mercado
      (gx >= 120 && gx <= 126 && gy >= 132 && gy <= 134) ||  // acesso à torre
      (gx >= 120 && gx <= 126 && gy >= 125 && gy <= 131) ||  // ruela a leste do mercado
      (gx >= 104 && gx <= 129 && gy >= 139 && gy <= 140) ||  // rua sul
      (gx >= 130 && gx <= 132 && gy >= 109 && gy <= 134);    // margem leste
    if (plaza) return 'p';
    // varredura base
    const p2 = (hash2(gx, gy) >>> 0) % 1000 / 1000;
    if (p2 < 0.04) return blocksFacade(gx, gy) ? 'g' : 't';
    if (p2 < 0.06) return 'r';
    return 'g';
  },

  // Igreja que ocupa um tile, ou null. Usa a mesma regra dos edifícios civis:
  // perímetro fechado de paredes ('C'), nave interior caminhável ('I') e uma
  // entrada aberta ('E') ao centro da fachada sul — sempre numa construção
  // completa, nunca peças soltas.
  churchAt(gx, gy) {
    for (const ch of this.churches) {
      if (gx >= ch.x && gx < ch.x + ch.w && gy >= ch.y && gy < ch.y + ch.h) return ch;
    }
    return null;
  },

  churchCell(gx, gy, ch) {
    return churchTile(ch, gx, gy);
  }
};
