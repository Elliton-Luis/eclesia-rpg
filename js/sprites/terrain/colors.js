import { WORLD_W, WORLD_H } from '../../data/constants.js';

// Converte hex para RGB
export function hexToRgb(hex) {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [90, 143, 74];
}

// Converte RGB para hex
export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
}

// Cor de chão por bioma — usada no piso e como fundo dos elementos do cenário
// (árvores, pedras, lápides), para que se integrem ao terreno do entorno.
// Cada bioma tem identidade própria: pântano é roxo-sombrio, ruínas/templo são
// avermelhados, a torre arcana é roxa e a cova do demônio, vermelho-escura.
export function groundColor(region) {
  switch (region) {
    case 'prado': case 'norte': case 'varzea': case 'vila': return '#5d9250';
    case 'campos': return '#8a9a45';
    case 'floresta': case 'lobos': case 'sagrado': return '#3f6e34';
    case 'pantano': return '#5a4670';
    case 'cemiterio': return '#6f7a5a';
    case 'colinas': return '#8d8a62';
    case 'ruinas': return '#8a5a4a';
    case 'templo': return '#7a4a52';
    case 'forte': return '#5a6a4a';
    case 'catacumbas': case 'gruta': case 'cova': case 'torre': return '#343a44';
    default: return '#5a8f4a';
  }
}

// Cor de chão com blending suave entre biomas (transição de 3 tiles)
// Verifica vizinhos num raio de 3 tiles e interpola as cores baseado na distância
export function blendedGroundColor(world, tx, ty) {
  const centerRegion = world.regionGrid[ty * WORLD_W + tx];
  const centerColor = hexToRgb(groundColor(centerRegion));
  
  let r = centerColor[0], g = centerColor[1], b = centerColor[2];
  let totalWeight = 1;
  
  // Raio de blending: 3 tiles (usa 3.5 para garantir peso no tile 3)
  const blendRadius = 3.5;
  
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      if (dx === 0 && dy === 0) continue;
      
      const nx = tx + dx;
      const ny = ty + dy;
      
      if (nx < 0 || nx >= WORLD_W || ny < 0 || ny >= WORLD_H) continue;
      
      const neighborRegion = world.regionGrid[ny * WORLD_W + nx];
      if (neighborRegion === centerRegion || neighborRegion === '') continue;
      
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > blendRadius) continue;
      
      // Peso inversamente proporcional à distância - garante transição suave de 3 tiles
      // No tile adjacente (dist=1): peso ~0.36, no tile 2: ~0.21, no tile 3: ~0.07
      const weight = Math.max(0, (blendRadius - dist) / blendRadius) * 0.5;
      
      const neighborColor = hexToRgb(groundColor(neighborRegion));
      r += neighborColor[0] * weight;
      g += neighborColor[1] * weight;
      b += neighborColor[2] * weight;
      totalWeight += weight;
    }
  }
  
  return rgbToHex(r / totalWeight, g / totalWeight, b / totalWeight);
}

// Paleta de árvores por bioma: tronco e copas sempre MAIS ESCUROS que o chão
// do bioma (contraste visível sem depender de contorno). Identidade própria:
// verde (floresta), trigo (campos), roxo (pântano), cinza (mortas), outono
// (colinas), oliva (forte).
export function treePalette(region) {
  switch (region) {
    case 'floresta': case 'lobos': case 'sagrado':
      return { trunk: '#332410', leaf: '#2a5320', leaf2: '#356628', leaf3: '#1f4217' };
    case 'campos':
      return { trunk: '#4a3a16', leaf: '#55641f', leaf2: '#668024', leaf3: '#455216' };
    case 'pantano':
      return { trunk: '#2a2036', leaf: '#34264a', leaf2: '#3f2f5c', leaf3: '#241a3a' };
    case 'cemiterio':
      // Mortas/secas: troncos cinza-escuros, sem verde, tudo sombrio
      return { trunk: '#38332c', leaf: '#463f36', leaf2: '#544c40', leaf3: '#302c26' };
    case 'colinas':
      return { trunk: '#3a2815', leaf: '#8a3a1c', leaf2: '#994a26', leaf3: '#5e2a12' };
    case 'forte':
      return { trunk: '#3d2b12', leaf: '#3f4a1c', leaf2: '#4e5c26', leaf3: '#2f3916' };
    default:
      return { trunk: '#3f2c17', leaf: '#2c5730', leaf2: '#3a6d3a', leaf3: '#234828' };
  }
}

// Paleta de trilhas por bioma: terra batida (core) sólida e pedrinhas (pebble),
// com tom afinado ao chão do bioma para a transição nas bordas parecer natural.
export function pathPalette(region) {
  const pick = (core, pebble) => ({ core, pebble });
  switch (region) {
    case 'prado': case 'varzea': case 'norte': case 'vila':
      return pick('#7a5f3c', '#5a4630');
    case 'campos':
      return pick('#75692f', '#544b26');
    case 'floresta':
    case 'lobos':
    case 'sagrado':
      return pick('#5c5130', '#423c24');
    case 'pantano':
      return pick('#4d4252', '#3a3340');
    case 'cemiterio':
      return pick('#635a47', '#4c4636');
    case 'colinas':
      return pick('#7c6a44', '#5e523a');
    case 'ruinas':
    case 'templo':
      return pick('#6d4a3a', '#534037');
    case 'forte':
      return pick('#5c5640', '#484432');
    default:
      return pick('#6b5a3c', '#57472f');
  }
}

// Grau de "batimento" da trilha em (tx, ty), 0..1. Conta vizinhos de trilha
// no anel r=1 (68%) e no anel r=2 (32%), de modo que o centro de uma trilha
// larga fique completamente batido e as beiradas se dissolvam suavemente no
// chão ao redor em ~2 tiles — sem bordas duras pintadas.
export function pathish(world, tx, ty) {
  const has = (dx, dy) => {
    const k = tx + dx + ',' + (ty + dy);
    return world.pathTiles.has(k) || world.wornTiles.has(k);
  };
  let n1 = 0, n2 = 0;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;
      if (has(dx, dy)) n1++;
    }
  }
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== 2) continue;
      if (has(dx, dy)) n2++;
    }
  }
  return (n1 / 8) * 0.68 + (n2 / 16) * 0.32;
}

// Interpola entre duas cores hex (ratio 0-1)
export function blendColors(hex1, hex2, ratio) {
  const r1 = hexToRgb(hex1), r2 = hexToRgb(hex2);
  return rgbToHex(
    r1[0] + (r2[0] - r1[0]) * ratio,
    r1[1] + (r2[1] - r1[1]) * ratio,
    r1[2] + (r2[2] - r1[2]) * ratio
  );
}

// Escurece/clarea cor hex
export function shadeColor(hex, delta) {
  const rgb = hexToRgb(hex);
  return rgbToHex(
    Math.max(0, Math.min(255, rgb[0] + delta)),
    Math.max(0, Math.min(255, rgb[1] + delta)),
    Math.max(0, Math.min(255, rgb[2] + delta))
  );
}
