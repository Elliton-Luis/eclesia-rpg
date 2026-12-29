// Tesouros: itens que caem no mundo e ficam na conta para sempre. O herói usa até MAX_CHARMS de cada vez.
// A ordem desta tabela é o formato do save (systems/collection.js): só acrescente no fim.
export const MAX_CHARMS = 3;
export const RARITIES = {
  comum: { name: 'Comum', color: '#c5cbd8', weight: 60 },
  raro: { name: 'Raro', color: '#6fb8ff', weight: 30 },
  lendario: { name: 'Lendário', color: '#ffb43c', weight: 10 }
};

export const TREASURES = {
  pedra_vermelha: { name: 'Pedra Vermelha', rarity: 'comum', add: { str: 4 }, text: '+4 de força', desc: 'Ainda está quente. Ninguém sabe de qual ferida ela saiu.' },
  olho_vidro: { name: 'Olho de Vidro', rarity: 'comum', add: { int: 4 }, text: '+4 de inteligência', desc: 'Pertenceu a um monge cego. Às vezes ele pisca.' },
  anel_prata: { name: 'Anel de Prata', rarity: 'comum', add: { hp: 20 }, text: '+20 de vida máxima', desc: 'Um voto gravado por dentro: "até a última vela".' },
  jade_peregrina: { name: 'Jade Peregrina', rarity: 'comum', add: { spd: 12 }, text: '+12 de velocidade', desc: 'Lisa de tanto passar de mão em mão pelas estradas.' },
  dente_fera: { name: 'Dente de Fera', rarity: 'comum', mult: { attackSpeed: 1.05 }, text: '+5% de velocidade de ataque', desc: 'Grande demais para um lobo comum.' },
  lagrima_gelo: { name: 'Lágrima de Gelo', rarity: 'raro', mult: { cooldown: 0.94 }, text: '−6% de recarga das habilidades', desc: 'Nunca derrete, nem perto da forja.' },
  osso_santo: { name: 'Osso Santo', rarity: 'raro', mult: { taken: 0.95 }, text: '−5% de dano recebido', desc: 'Relicário de um mártir sem nome.' },
  moeda_antiga: { name: 'Moeda Antiga', rarity: 'raro', mult: { gold: 1.2 }, text: '+20% de ouro dos monstros', desc: 'O rosto do rei foi raspado de propósito.' },
  cristal_preto: { name: 'Cristal Preto', rarity: 'raro', mult: { damage: 1.07 }, text: '+7% de dano', desc: 'Lasca das pedras negras. Sussurra quando a luz se apaga.' },
  pena_prata: { name: 'Pena de Prata', rarity: 'raro', mult: { dodge: 0.88 }, text: '−12% de recarga da esquiva', desc: 'Caiu do céu numa noite sem pássaros.' },
  anel_rubi: { name: 'Anel de Rubi', rarity: 'lendario', add: { hp: 35, str: 4, int: 4 }, text: '+35 de vida, +4 de força e +4 de inteligência', desc: 'O selo de uma casa real que a história apagou.' },
  coracao_ambar: { name: 'Coração de Âmbar', rarity: 'lendario', leech: 0.015, text: '1,5% do dano causado volta como vida', desc: 'Há algo preso lá dentro, e ainda bate.' }
};

// Chance de um monstro comum deixar cair um tesouro.
export const DROP_CHANCE = 0.03;
