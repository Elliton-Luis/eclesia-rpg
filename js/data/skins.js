// Skins: trocam as cores do herói e da arma nas 10 classes. A compra vale para sempre e para todas as classes.
// `cloth`, `metal` e `trim` são [matiz, saturação, brilho relativo] do pano, do aço e do ouro. `spark` tinge olhos e luzes.
// `aura` acende o chão e `ghost` é a transparência da figura.
// A ordem desta tabela é o formato do save (systems/collection.js): só acrescente no fim.
export const SKINS = {
  carmesim: { name: 'Carmesim', cloth: [352, 0.68, 1.05], metal: [350, 0.1, 0.72], trim: [42, 0.6, 1.05], gold: 400, items: { pedra_vermelha: 1 } },
  esmeralda: { name: 'Esmeralda', cloth: [152, 0.55, 1.05], metal: [160, 0.1, 0.95], trim: [46, 0.62, 1.1], gold: 400, items: { jade_peregrina: 1 } },
  inverno: { name: 'Inverno', cloth: [205, 0.45, 1.75], metal: [205, 0.3, 1.25], trim: [200, 0.35, 1.45], spark: 195, gold: 700, items: { lagrima_gelo: 1 } },
  realeza: { name: 'Realeza', cloth: [276, 0.52, 1.15], metal: [44, 0.5, 0.95], trim: [46, 0.75, 1.2], gold: 900, items: { olho_vidro: 2 } },
  marfim: { name: 'Marfim', cloth: [40, 0.22, 2.5], metal: [40, 0.14, 1.35], trim: [43, 0.75, 1.15], gold: 1200, items: { anel_prata: 2 } },
  ebano: { name: 'Ébano', cloth: [270, 0.1, 0.52], metal: [265, 0.08, 0.5], trim: [355, 0.72, 0.9], spark: 356, gold: 1200, items: { dente_fera: 2 } },
  ossuario: { name: 'Ossuário', cloth: [44, 0.2, 1.7], metal: [48, 0.18, 1.2], trim: [110, 0.45, 0.85], spark: 110, aura: '#7dff6a', gold: 1800, items: { osso_santo: 2 } },
  espectro: { name: 'Espectro', cloth: [176, 0.5, 1.3], metal: [180, 0.35, 1.15], trim: [172, 0.55, 1.4], spark: 172, aura: '#5cffe0', ghost: 0.68, gold: 2500, items: { pena_prata: 2 } },
  cristal_negro: { name: 'Cristal Negro', cloth: [266, 0.42, 0.62], metal: [262, 0.32, 0.62], trim: [280, 0.85, 1.35], spark: 280, aura: '#b05cff', gold: 3000, items: { cristal_preto: 4 } },
  ouro_vivo: { name: 'Ouro Vivo', cloth: [43, 0.8, 1.55], metal: [46, 0.75, 1.3], trim: [28, 0.7, 0.8], spark: 48, aura: '#ffcf4a', gold: 5000, items: { moeda_antiga: 2, coracao_ambar: 1 } }
};
