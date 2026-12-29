// Aparência de cada personagem. Sem entrada própria, vale a do ofício (`kind`).
export const NPC_LOOKS = {
  forge: { robe: '#5b3a2a', head: 'bald', beard: '#5a3524', prop: 'hammer', under: ['apron'], wide: 1.15 },
  shop: { robe: '#28455c', head: 'cap', headColor: '#203a50', beard: '#5b3d28', prop: 'purse', behind: ['pack'] },
  skills: { robe: '#45275c', head: 'wizard', headColor: '#3a2150', beard: '#8b8791', prop: 'orbStaff', over: ['shawl'], shawl: '#5d3a78' },
  tailor: { robe: '#6d2a45', head: 'long', headColor: '#4b2f20', prop: 'basket', over: ['shawl'], shawl: '#b58a3c' },
  guide: { robe: '#2f4d33', head: 'hood', headColor: '#28432e', prop: 'book' },
  tavern: { robe: '#694a2b', head: 'hair', headColor: '#4b2f20', beard: '#4b2f20', prop: 'mug', under: ['whiteApron'], wide: 1.2 },
  tower: { robe: '#3a3566', head: 'long', headColor: '#a9a4b0', beard: '#a9a4b0', prop: 'book', over: ['shawl'], shawl: '#4d4685' },
  guild: { robe: '#3a3f50', head: 'hair', headColor: '#77727c', beard: '#77727c', prop: 'sword', behind: ['cape'], under: ['armor', 'tabard'], wide: 1.12 },
  circulo: { robe: '#372c5e', head: 'hood', headColor: '#2c2350', beard: '#8b8791', prop: 'orbStaff', over: ['shawl'], shawl: '#4a3c7c' },
  talk: { robe: '#5a5044', head: 'hair', headColor: '#4a3a30' },

  veterano: { robe: '#4b4f5c', head: 'hair', headColor: '#aaa6ae', beard: '#aaa6ae', prop: 'cane', behind: ['cape'], under: ['armor'] },
  santa_ana: { robe: '#6d5c4a', head: 'widow', headColor: '#7a6a52', prop: 'basket', under: ['whiteApron'] },
  guarda_bira: { robe: '#454e4a', head: 'kettle', beard: '#5a3d28', prop: 'spear', under: ['armor'] },
  coroinha: { robe: '#5a1b26', head: 'hair', headColor: '#6b4630', prop: 'candle', under: ['surplice'], size: 0.82 },
  fazendeiro: { robe: '#5c5133', head: 'straw', beard: '#7a5636', prop: 'fork' },
  roceira: { robe: '#66433f', head: 'straw', hair: '#5b3a26', prop: 'basket', under: ['whiteApron'] },
  peregrino: { robe: '#665f50', head: 'hood', headColor: '#575142', beard: '#8b8791', prop: 'staff', behind: ['pack'] },
  pescador: { robe: '#424957', head: 'straw', beard: '#77727c', prop: 'rod' },
  coveiro: { robe: '#3a443a', head: 'hood', headColor: '#2f382f', beard: '#5f5a55', prop: 'shovel' },
  velha_zefa: { robe: '#443b42', head: 'widow', headColor: '#38303a', prop: 'cane', over: ['shawl'], shawl: '#5a4a50', size: 0.88 },
  arqueologo: { robe: '#5f5137', head: 'cap', headColor: '#5a4128', beard: '#6b4630', prop: 'lantern', behind: ['pack'] },
  vidente: { robe: '#46406a', head: 'long', headColor: '#2b2536', prop: 'orb', over: ['shawl'], shawl: '#5d3a78' },
  mineiro: { robe: '#55513c', head: 'miner', beard: '#3f2f28', prop: 'pick', wide: 1.12 },
  sabio: { robe: '#4b4f74', head: 'bald', beard: '#c3beb8', prop: 'book', over: ['shawl'], shawl: '#5d6190' },
  veterano_fronteira: { robe: '#454a55', head: 'kettle', beard: '#77727c', prop: 'sword', behind: ['cape'], under: ['armor'] },
  soldado_desertor: { robe: '#454f47', head: 'hood', headColor: '#39423b', beard: '#4a3a30', prop: 'brokenSpear', under: ['armor'] },
  devoto_trevas: { robe: '#2f2639', head: 'darkHood', headColor: '#282032', prop: 'candle' },
  taberneira_fronteira: { robe: '#6a4a35', head: 'long', headColor: '#6b3524', prop: 'mug', under: ['whiteApron'] }
};

export const lookOf = n => NPC_LOOKS[n.id] || NPC_LOOKS[n.kind] || NPC_LOOKS.talk;
