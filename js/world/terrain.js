import { WORLD_W, WORLD_H } from '../data/constants.js';
import { hash2 } from './noise.js';

export const worldTerrain = {
  // char determinístico para um tile global
  charFor(gx, gy) {
    // borda do mundo -> rochas
    if (gx <= 0 || gx >= WORLD_W - 1 || gy <= 3 || gy >= WORLD_H - 3) return 'r';
    // entrada aberta por selo quebrado -> passagem
    if (this.openTiles.has(gx + ',' + gy)) return 'c';
    // área garantida de acesso a chefe -> piso caminhável
    const acc = this.access.get(gx + ',' + gy);
    if (acc) return acc;
    const r = this.regionAt(gx, gy);
    let c;
    if (!r) c = this.wildChar(gx, gy);
    else if (r.decor === 'town') c = this.townChar(gx, gy);
    else c = this.regionChar(gx, gy, r);
    // Igrejas reais (Arquidiocese e catedrais dos Bispos): sobrepõem o terreno
    // natural em qualquer bioma — sempre como construções fechadas.
    const church = this.churchAt(gx, gy);
    if (church) c = this.churchCell(gx, gy, church);
    // caminhos naturais atravessam o campo (nunca dentro da vila nem masmorras)
    if (this.pathTiles.has(gx + ',' + gy) && r && r.decor !== 'town' && this.canBePath(c)) return 'n';
    // trilhas pisadas dentro da vila (ligam portas à praça)
    if (r && r.decor === 'town' && c === 'g' && this.wornTiles.has(gx + ',' + gy)) return 'n';
    // árvores e rochedos destruídos (Fulmen Ruptor) nunca renascem: a chave
    // registrada em destroyedKeys sobrepõe a geração procedural do terreno.
    if ((c === 't' || c === 'r') && this.destroyedKeys.has(gx + ',' + gy)) return 'g';
    return c;
  },

  regionChar(gx, gy, r) {
    const p = (hash2(gx, gy) >>> 0) % 1000 / 1000;
    const d = r.decor;
    const len = r.w, edgy = gx === r.x || gx === r.x + r.w - 1 || gy === r.y || gy === r.y + r.h - 1;

    if (d === 'cave' || d === 'arcano') {
      if (edgy) return 'v';
      if (d === 'cave') {
        if (p < 0.05) return 'r';
        return 'c';
      }
      if (p < 0.15) return 'x';
      return p < 0.55 ? 'f' : 'c';
    }
    if (d === 'hell') {
      if (edgy) return 'v';
      if (p < 0.16) return 'l';
      if (p < 0.22) return 'r';
      return 'c';
    }
    if (d === 'fort') {
      // cidade amuralhada tomada pelos invasores: muralhas de pedra, escombros
      // das construções civis destruídas, pátio de pedra e grama queimada.
      if (edgy) return 'v';
      if (p < 0.2) return 'h';
      if (p < 0.33) return 'x';
      if (p < 0.56) return 'z';
      if (p < 0.68) return 'g';
      if (p < 0.74) return 'r';
      return 'g';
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
    // Arquidiocese (sede do Bispo): edifício religioso real, maior que as casas.
    const arch = { x: 113, y: 110, w: 11, h: 10 };
    const ch = this.churchCell(gx, gy, arch);
    if (ch) return ch;

    const house = h => {
      const r = h;
      const inside = gx >= r[0] && gx < r[0] + r[2] && gy >= r[1] && gy < r[1] + r[3];
      if (!inside) return '';
      const core = gx > r[0] && gx < r[0] + r[2] - 1 && gy > r[1] && gy < r[1] + r[3] - 1;
      if (gy === r[1] + r[3] - 1 && gx === Math.floor(r[0] + r[2] / 2) && r[5] !== 'none') return 'd';
      if (core) return r[4] || 'f';
      return 'h';
    };

    let c = '';
    // igreja paroquial (Pároco Ambrósio)
    c = house([105, 108, 7, 5, 'f', 'none']);
    if (c) return c;
    // taverna
    c = house([124, 110, 5, 4, 'f', 'none']);
    if (c) return c;
    if (gx === 126 && gy === 111) return 'o';
    // torre do erudito
    c = house([121, 132, 4, 4, 'f', 'none']);
    if (c) return c;
    if (gx === 123 && gy === 133) return 'T';
    // casas do mercado (porta ao sul de cada uma)
    for (const hx of [106, 111, 116]) {
      c = house([hx, 128, 4, 4]);
      if (c) return c;
    }
    // casas residenciais
    for (const [hx, hy] of [[104, 116], [127, 116], [127, 121]]) {
      c = house([hx, hy, 3, 4]);
      if (c) return c;
    }
    for (const [hx, hy] of [[104, 135], [127, 135]]) {
      c = house([hx, hy, 3, 4]);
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
    if (p2 < 0.04) return 't';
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
    if (gx < ch.x || gx >= ch.x + ch.w || gy < ch.y || gy >= ch.y + ch.h) return '';
    const doorX = ch.x + Math.floor(ch.w / 2);
    if (gx === doorX && gy === ch.y + ch.h - 1) return 'E';
    const innerX = gx > ch.x && gx < ch.x + ch.w - 1;
    const innerY = gy > ch.y && gy < ch.y + ch.h - 1;
    if (innerX && innerY) return 'I';
    return 'C';
  }
};
