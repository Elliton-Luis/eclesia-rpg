// Paleta visual de cada subclasse (somente aparência; não afeta atributos,
// habilidades ou efeitos de combate). Aplicada ao sprite desenhado no canvas.
const LOOKS = {
  diacono:    { robe: '#d6ece5', robeDark: '#a9d6cb', robeShade: '#d6ece5', trim: '#2f8a8a', trim2: '#ffffff', belt: '#2f8a8a', skin: '#e9c29b', hair: '#3a4a44' },
  padre:      { robe: '#2a2e35', robeDark: '#1b1e24', robeShade: '#3a3f4a', trim: '#cfaa5a', trim2: '#f6f2e6', belt: '#1b1e24', skin: '#e9c29b', hair: '#3a3a44' },
  bispo:      { robe: '#9e002a', robeDark: '#68001c', robeShade: '#c21f42', trim: '#d9b13f', trim2: '#fdf6ec', belt: '#d9b13f', skin: '#e9c29b', hair: '#e8e8ee' },
  guerreiro:  { tabard: '#ddd5c0', trim: '#a32222', steel: '#8a919c', steelDark: '#5c636e', helm: '#aab1bc', helmDark: '#747c89', skin: '#e9c29b' },
  arqueiro:   { hood: '#4e4a40', hoodDark: '#35322b', trim: '#a32222', tabard: '#ddd5c0', leather: '#3e3122', steel: '#8a919c', skin: '#e9c29b' },
  inventor:   { apron: '#6f4e2e', apronDark: '#553a20', trim: '#a32222', tabard: '#ddd5c0', leather: '#3e3122', steel: '#8a919c', skin: '#e9c29b', hair: '#4a3c26' },
  elemental:  { robe: '#3d5fd6', robeDark: '#2b43a0', robeShade: '#6a87e8', trim: '#f2c14e', trim2: '#eaf2ff', belt: '#2b43a0', skin: '#e9c29b', hair: '#34344a' },
  psiquico:   { robe: '#c0392b', robeDark: '#8e241a', robeShade: '#e0604a', trim: '#f2cf54', trim2: '#ffe9e6', belt: '#8e241a', skin: '#e9c29b', hair: '#3a3030' },
  abencoador: { robe: '#2f9e63', robeDark: '#21784a', robeShade: '#52c68d', trim: '#eef3e6', trim2: '#d8f2e4', belt: '#21784a', skin: '#e9c29b', hair: '#6a5232' },
  papa: { robe: '#f8f4e4', robeDark: '#dcd3b4', robeShade: '#ffffff', trim: '#e6b422', trim2: '#ffffff', belt: '#e6b422', skin: '#e9c29b', hair: '#f0ece2' }
};

export function look(s) {
  const l = LOOKS[s.id];
  if (l) return l;
  return {
    robe: s.color, robeDark: s.color, robeShade: s.accent, trim: s.accent, trim2: '#ffffff',
    belt: s.accent, skin: '#e9c29b', hair: '#3a3a44',
    helm: s.accent, helmDark: s.accent, steel: s.accent, steelDark: s.accent,
    tabard: s.color, hood: s.color, hoodDark: s.color, leather: s.accent,
    apron: s.color, apronDark: s.color
  };
}
