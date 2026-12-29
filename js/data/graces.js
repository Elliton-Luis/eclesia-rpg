// Graças: a cada nível de graça o herói escolhe 1 de 3. Elas somam sem limite de repetição.
// Usam o mesmo formato dos dons (data/chests.js) e ficam na mesma lista do herói.
// Somas: leech (vida por dano), crit, chain (raio), blast (parte da vida do morto que explode), echo (repete o golpe).
export const GRACES = {
  gra_ira: { name: 'Ira Santa', color: '#ff7a5c', mult: { damage: 1.14 }, text: '+14% de dano' },
  gra_pressa: { name: 'Mão Veloz', color: '#ffd23f', mult: { attackSpeed: 1.1 }, text: '+10% de velocidade de ataque' },
  gra_couro: { name: 'Couro de Mártir', color: '#c5cbd8', mult: { taken: 0.93 }, text: '−7% de dano recebido' },
  gra_sopro: { name: 'Sopro de Vida', color: '#7cff8a', add: { hp: 30 }, text: '+30 de vida máxima' },
  gra_sede: { name: 'Sede', color: '#e0405a', leech: 0.008, text: '0,8% do dano causado volta como vida' },
  gra_olho: { name: 'Olho do Carrasco', color: '#ffb43c', crit: 0.08, text: '+8% de chance de golpe crítico (dano 2,5×)' },
  gra_raio: { name: 'Dedo do Céu', color: '#8fd3ff', chain: 0.12, text: '+12% de chance de um raio saltar para 3 inimigos' },
  gra_pira: { name: 'Pira', color: '#ff9a3c', blast: 0.15, text: 'Inimigos mortos explodem com 15% da vida máxima deles' },
  gra_eco: { name: 'Eco', color: '#d8b4ff', echo: 0.12, text: '+12% de chance de o ataque sair duas vezes' },
  gra_hora: { name: 'Hora Roubada', color: '#9fe8d8', mult: { cooldown: 0.93 }, text: '−7% de recarga das habilidades' }
};

export const GRACE_IDS = Object.keys(GRACES);
export const graceNeed = level => 12 + level * 7;

// Quanto cada morte vale para o próximo nível.
export function graceWorth({ def, elite }) {
  if (def.boss) return 45;
  return (def.rare ? 15 : def.tier || 1) * (elite ? 3 : 1);
}
