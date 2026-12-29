import { T } from './constants.js';

// Itens dos chefes: cada casta usa o mesmo item de um jeito.
// Templário veste e ganha uma proteção ou força constante. Mago ganha um truque com risco (`trick`).
// Clero escolhe: vestir, queimar por atributos (`cinzas`) ou queimar pelo poder novo (`power`).
export const BOSS_GIFTS = {
  asas_coruja: {
    name: 'Capa de Asas de Krol', color: '#b98a54', look: true, boss: 'krol_chefe', lore: 'As penas se fecham como uma capa e se abrem quando correis.',
    castas: {
      templarios: { mult: { taken: 0.9 }, text: '−10% de dano recebido' },
      mago: { trick: 'voo', text: 'O teleporte passa por cima de árvores e pedras', price: 'Se cair sobre uma delas, perde 12% da vida e fica tonto por 2 s' },
      clero: { add: { spdPct: 0.12 }, text: '+12% de velocidade' }
    },
    power: { id: 'voo_serafim', name: 'Voo do Serafim', cd: 5, color: '#ffe9a0', bless: 'blink', dist: 340, desc: 'Teleporta até 340 px na direção do cursor.' }
  },
  capa_sombra: {
    name: 'Capa de Sombra', color: '#8a5cff', look: true, boss: 'gere_osso', lore: 'O pano não tem peso e nunca para de se mexer.',
    castas: {
      templarios: { mult: { dodge: 0.6 }, text: 'O rolamento recarrega 40% mais rápido' },
      mago: { trick: 'sombra', text: 'O teleporte deixa uma sombra que explode', price: 'Cada explosão custa 3% da vida' },
      clero: { mult: { dodge: 0.65 }, text: 'A luz divina recarrega 35% mais rápido' }
    },
    power: { id: 'veu_noite', name: 'Véu da Noite', cd: 14, color: '#b08cff', bless: 'shield', shield: 260, dur: 9, desc: 'Um véu absorve até 260 de dano por 9 s.' }
  },
  ombros_titan: {
    name: 'Ombros do Titã', color: '#a89a86', look: true, boss: 'titan', lore: 'A pedra da gruta agora cresce em vós.',
    castas: {
      templarios: { add: { hp: 60 }, text: '+60 de vida máxima' },
      mago: { trick: 'abalo', text: 'O teleporte cai como uma pedra e fere quem está em volta', price: 'Vós ficais tonto por 0,8 s' },
      clero: { add: { hp: 40 }, mult: { taken: 0.95 }, text: '+40 de vida máxima e −5% de dano recebido' }
    },
    power: { id: 'punho_monte', name: 'Punho do Monte', cd: 7, color: '#d8b27a', bless: 'nova', dmg: 3.6, type: T.HOLY, radius: 200, desc: 'O chão explode em volta e fere todos os inimigos próximos.' }
  },
  olhos_chama: {
    name: 'Olhos em Chamas', color: '#ff7a2b', look: true, boss: 'demonio', lore: 'Quem olha para vós vê a Cova queimar.',
    castas: {
      templarios: { mult: { damage: 1.18 }, text: '+18% de dano' },
      mago: { trick: 'brasa', mult: { damage: 1.3 }, text: '+30% de dano', price: 'Cada habilidade de ataque custa 2% da vida' },
      clero: { mult: { damage: 1.12 }, text: '+12% de dano' }
    },
    power: { id: 'olhar_juizo', name: 'Olhar do Juízo', cd: 8, color: '#ff9d5c', bless: 'beam', dmg: 5, type: T.HOLY, range: 460, desc: 'Um raio de fogo atravessa os inimigos até 460 px.' }
  },
  laminas_general: {
    name: 'Lâminas do General', color: '#c5cbd8', look: true, boss: 'general', lore: 'Três espadas sem dono seguem os vossos passos.',
    castas: {
      templarios: { mult: { attackSpeed: 1.2 }, text: '+20% de velocidade de ataque' },
      mago: { trick: 'lamina', text: '1 em cada 4 ataques lança uma espada que persegue o inimigo', price: '1 em cada 10 espadas corta o mago: −3% da vida' },
      clero: { mult: { attackSpeed: 1.15 }, text: '+15% de velocidade de ataque' }
    },
    power: { id: 'sete_espadas', name: 'Sete Espadas', cd: 5, color: '#dfe6f5', bless: 'barrage', dmg: 1, type: T.HOLY, speed: 860, n: 7, spread: 0.16, pierce: true, desc: 'Sete espadas de luz saem em leque e atravessam os inimigos.' }
  },
  coroa_negra: {
    name: 'Coroa de Cristal Negro', color: '#7f8cff', look: true, boss: 'arcano', lore: 'Ela flutua e sussurra na língua da torre.',
    castas: {
      templarios: { mult: { cooldown: 0.8 }, text: '−20% de recarga das habilidades' },
      mago: { mult: { cooldown: 0.68, taken: 1.15 }, text: '−32% de recarga das habilidades', price: '+15% de dano recebido' },
      clero: { mult: { cooldown: 0.85 }, text: '−15% de recarga das habilidades' }
    },
    power: { id: 'salmo_torre', name: 'Salmo da Torre', cd: 16, color: '#a9b4ff', bless: 'buff', dmg: 0.6, spd: 0.3, dur: 10, desc: '+60% de dano e +30% de velocidade por 10 s.' }
  }
};
