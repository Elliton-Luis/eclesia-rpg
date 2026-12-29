// Esquiva de cada casta (tecla Espaço). Tempos em segundos; a recarga conta a partir do uso.
export const DODGE_DAMAGE = 0.5; // parte do dano que o herói recebe durante a esquiva

export const DODGES = {
  templarios: { id: 'rolamento', name: 'Rolar', color: '#d8a25a', dur: 0.5, cd: 1.6, speed: 520 },
  mago: { id: 'salto_arcano', name: 'Teleporte', color: '#b07cff', dur: 0.45, cd: 4, dist: 210 },
  clero: { id: 'graca_divina', name: 'Graça', color: '#ffe66d', dur: 10, cd: 24, haste: 1.7 }
};
