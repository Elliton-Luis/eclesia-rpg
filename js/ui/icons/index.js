import {
  STEEL, GOLD, WOOD, BONE, RED, GREEN, SKY, VIOLET, FIRE, LIGHT, fill, flat, line, at, circle, rays, burst, cross, heart, star, shield, book, openBook, scroll,
  flask, drop, flame, arrow, sword, boot, skull, orb, gem, eye, crown, crook, chalice, anvil, hammer, mug, bomb, bolt
} from './shapes.js';

const ring = (r, color, width = 2.4) => line(circle(r), color, width);
const plus = color => at(13, 12, 0.62, fill('M-4 -12 H4 V-4 H12 V4 H4 V12 H-4 V4 H-12 V-4 H-4 Z', color));
const rise = color => at(13, 9, 0.62, fill('M0 -16 L13 -1 H5 V14 H-5 V-1 H-13 Z', color));
const bow = line('M-6 -20 C16 -14 16 14 -6 20', WOOD, 4) + line('M-6 -20 V20', BONE, 0.6) + at(0, 0, 0.86, arrow(), 90);
const hands = fill('M-1 -20 C-7 -14 -8 -4 -8 4 L-14 13 L-5 20 L-1 11 Z', '#e9b98d') + fill('M1 -20 C7 -14 8 -4 8 4 L14 13 L5 20 L1 11 Z', '#f2cba4') + fill('M-15 11 L-4 20 L-8 23 H-20 Z M15 11 L4 20 L8 23 H20 Z', '#7a4db0', 2);
const frost = line('M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4', '#ffffff', 1.4);
const fulmen = flask('#ff9a1f') + at(0, 7, 0.52, bolt());
const portal = fill('M0 -21 C11 -21 13 -9 13 0 C13 10 10 20 0 20 C-10 20 -13 10 -13 0 C-13 -9 -11 -21 0 -21 Z', '#5a35a8') + line('M5 -9 C-7 -12 -8 6 1 6 C7 6 6 -3 1 -2', '#e6d4ff', 2);
const beam = fill('M-7 -22 H7 L11 14 H-11 Z', LIGHT) + flat('M-2.4 -21 H2.4 L4 13 H-4 Z', '#fff') + fill('M-19 15 Q0 7 19 15 Q0 23 -19 15 Z', GOLD);
const wind = line('M-20 -8 H6 C15 -8 14 -19 6 -18 C2 -17 3 -13 6 -13 M-20 1 H13 C22 1 21 13 13 12 C9 11 10 7 13 7 M-16 10 H0 C7 10 6 20 0 19', '#e4f5ff', 2.8);
const palm = fill('M-18 9 C-12 4 -6 6 -2 9 H7 C11 9 11 14 7 14 H0 L10 14 L19 7 C22 9 21 12 18 14 L8 21 H-10 L-18 18 Z', '#f0c39a') + at(1, -8, 0.78, heart(RED));

// Um desenho por opção do jogo: [cor de fundo, desenho].
const ICONS = {
  // Armas
  padre: [WOOD, crook('#c98f4e')], bispo: [RED, crook(GOLD)], papa: [GOLD, at(0, 0, 1.25, cross(GOLD)) + line('M-8 -9 H8', GOLD, 2.4)],
  diacono: ['#2f8a8a', at(0, 5, 1, line('M0 16 V-4', WOOD, 3.6)) + at(0, -8, 0.8, star('#bff5e2'))],
  guerreiro: [STEEL, at(0, 0, 1.05, sword(), 40)], arqueiro: [WOOD, bow], inventor: [FIRE, at(0, 0, 1, hammer(), 35)],
  elemental: [FIRE, orb('#ff8a2b')], psiquico: [VIOLET, orb(VIOLET)], abencoador: [SKY, book('#2f7fc0', star(LIGHT))],
  // Habilidades das classes
  confession: [LIGHT, ring(19, '#ffe66d', 2.6) + at(0, 0, 0.86, cross('#fff6cf'))],
  uncao: [GOLD, drop('#ffc93f', at(0, 5, 0.6, cross('#fff8dc')))],
  shield: [GOLD, shield('#e0a63a', at(0, 0, 0.78, cross('#fff6d8')))],
  grande_exorcismo: [LIGHT, rays(12, 16, 23, LIGHT) + at(0, 2, 0.8, skull()) + line('M-15 15 L15 -15', RED, 3)],
  batismo: [SKY, drop('#4fb4ee', at(0, 6, 0.95, frost))],
  caridade: [RED, palm],
  spin: [FIRE, line('M15 -12 A19 19 0 1 0 19 5', '#ffb070', 3.2) + fill('M9 -18 L22 -14 L14 -4 Z', '#ffb070') + at(0, 0, 0.66, sword(), 40)],
  dash: [RED, line('M-21 -9 H-9 M-22 0 H-11 M-21 9 H-9', '#ffd0b0', 2.4) + at(5, 0, 0.92, sword(), 90)],
  spread: [SKY, at(-9, 1, 0.8, arrow(), -28) + at(9, 1, 0.8, arrow(), 28) + at(0, -1, 0.92, arrow())],
  rain: [SKY, at(-12, -5, 0.72, arrow(), 180) + at(12, -3, 0.72, arrow(), 180) + at(0, 3, 0.8, arrow(), 180) + line('M-18 21 H18', FIRE, 1.6)],
  grenade: [FIRE, bomb()],
  overclock: [GREEN, flame('#3fbf6a', '#d8ffb8') + at(0, 5, 0.5, sword())],
  fireball: [FIRE, at(3, 3, 0.95, flame(), 45)],
  meteor: [RED, line('M20 -21 L6 -7 M22 -9 L11 1 M9 -22 L0 -11', FIRE, 3) + fill(circle(11, -5, 7), '#7a4a3c') + flat(`${circle(2.6, -8, 4)} ${circle(1.8, -2, 10)}`, '#ffb35c')],
  push: [VIOLET, flat(circle(5), '#f0e0ff') + rays(8, 9, 14, '#d8b4ff') + ring(19, VIOLET, 2.6)],
  blink: [VIOLET, portal],
  beam: [LIGHT, beam],
  aura: [GREEN, ring(20, '#9be88a', 2.2) + at(0, 0, 0.82, heart(GREEN))],
  palavra_santa: [LIGHT, rays(7, 16, 23, LIGHT) + at(0, 5, 0.86, openBook())],
  jubileu: [GOLD, rays(9, 17, 23, LIGHT) + at(0, 3, 0.82, crown())],
  // Esquivas
  rolamento: [WOOD, line('M-15 9 A18 18 0 1 1 5 17', '#f0c27a', 4) + fill('M10 9 L-1 23 L-4 9 Z', '#f0c27a') + at(0, -1, 0.42, shield(STEEL, at(0, 0, 0.9, cross(RED))))],
  salto_arcano: [VIOLET, at(-9, 0, 0.72, portal) + at(11, 0, 0.72, portal) + line('M-7 0 H8 M4 -4 L8 0 L4 4', LIGHT, 2.2)],
  graca_divina: [LIGHT, flat('M-9 -24 H9 L17 22 H-17 Z', 'rgba(255,240,168,.5)') + at(0, 2, 0.86, hands)],
  boato: [GOLD, fill('M-19 -15 H19 V7 H3 L-8 18 V7 H-19 Z', '#f3e3b5') + line('M-12 -7 H12 M-12 0 H6', '#7a5a2a', 1.4)],
  // Tesouros
  pedra_vermelha: [RED, fill('M-17 6 L-12 -10 L0 -17 L13 -11 L18 4 L9 16 L-9 16 Z', '#c4202c') + flat('M-12 -10 L0 -17 L-3 -4 L-17 6 Z', '#ff7a72') + flat('M-3 -4 L13 -11 L8 5 Z', '#e8434a') + line('M-3 -4 L8 5 L9 16 M-3 -4 L-9 16', '#7a0f1a', 0.6)],
  olho_vidro: [SKY, fill(circle(16), '#f4f1e6') + fill(circle(8.5, 2, 0), '#3f8fd0') + flat(circle(4, 2, 0), '#12101a') + flat(circle(3, -4, -7), '#fff') + line('M-14 6 Q-9 5 -7 8 M-12 -8 Q-9 -6 -8 -7', '#d2575c', 0.5)],
  anel_prata: [STEEL, line(circle(13, 0, 2), '#d5dbe8', 5) + flat('M-8 -8 Q0 -14 8 -8 L6 -6 Q0 -10 -6 -6 Z', '#fff')],
  jade_peregrina: [GREEN, fill('M0 -19 C14 -19 18 -6 16 5 C14 15 6 19 0 19 C-6 19 -14 15 -16 5 C-18 -6 -14 -19 0 -19 Z', '#2f9e6b') + fill(circle(5, 0, -8), '#1b2b26') + flat('M-12 -4 Q-12 8 -4 14 Q-14 10 -12 -4 Z', '#a6f0c8') + line('M-6 4 Q2 0 8 6 M-4 11 Q2 8 6 12', '#1c6b48', 0.6)],
  dente_fera: [BONE, fill('M-9 -17 Q2 -21 11 -15 Q14 4 -5 20 Q2 4 -9 -17 Z', BONE) + fill('M-11 -19 Q1 -24 13 -17 L12 -10 Q1 -15 -9 -11 Z', '#7a4a2c')],
  lagrima_gelo: [SKY, drop('#bfeaff', at(0, 5, 0.9, frost))],
  osso_santo: [BONE, at(0, 0, 1, fill('M-4 -9 C-13 -8 -13 -19 -5 -18 C-3 -23 5 -22 5 -17 C11 -16 10 -8 4 -9 L4 9 C13 8 13 19 5 18 C3 23 -5 22 -5 17 C-11 16 -10 8 -4 9 Z', BONE), 32) + at(0, 0, 0.5, cross(GOLD))],
  moeda_antiga: [GOLD, fill(circle(17), '#b8862e') + fill(circle(12), '#d8a63c', 1.4) + flat('M-4 -8 Q4 -9 5 -2 L7 2 L4 3 L4 7 H-5 Q-2 2 -6 -2 Z', '#7c5414') + line('M-9 5 L8 -7', '#f8dc8c', 0.8)],
  cristal_preto: [VIOLET, fill('M-3 -21 L7 -10 L6 14 L-3 20 L-10 12 L-10 -9 Z', '#1d1530') + fill('M8 -2 L16 5 L14 17 L6 18 Z', '#2b2048') + fill('M-11 3 L-18 9 L-15 18 L-7 18 Z', '#2b2048') + flat('M-3 -18 L-7 -8 L-7 10 L-4 14 Z', '#8f5cf0')],
  pena_prata: [STEEL, at(0, 0, 1, fill('M0 -22 C11 -12 10 6 1 14 C-9 7 -10 -12 0 -22 Z', '#e2e8f4') + line('M0 -14 V21', '#8a93a8', 1) + flat('M2 2 L9 -3 L8 1 L2 6 Z', '#aeb7ca'), 28)],
  anel_rubi: [RED, line(circle(12, 0, 7), GOLD, 5) + at(0, -10, 0.66, gem('#e2223a'))],
  coracao_ambar: [FIRE, rays(8, 18, 23, '#ffcf4a', 1.4) + heart('#f09a1f') + flat('M-3 -4 l3 3 l3 -4 l1 5 l4 1 l-4 2 l0 4 l-4 -2 l-4 2 l1 -5 l-3 -2 z', '#6a3208')],
  // Dons dos baús
  dom_vigor: [GREEN, at(-2, 0, 0.94, heart(RED)) + rise(GREEN)],
  dom_passos: [SKY, at(-2, -1, 0.9, boot(WOOD)) + rise(SKY)],
  dom_alma: [GOLD, at(-6, 0, 0.8, sword()) + at(8, 2, 0.7, orb(VIOLET))],
  dom_maos: [GOLD, at(-5, 0, 0.8, sword(), 30) + at(9, 4, 0.7, bolt())],
  dom_pele: [STEEL, shield('#8b93a6')],
  dom_foco: [VIOLET, fill('M-7 -2 H7 V19 H-7 Z', BONE) + at(0, -11, 0.5, flame())],
  asas_coruja: [WOOD, [1, -1].map(s => `<g transform="scale(${s} 1)">${fill('M-1 8 Q-6 -15 -22 -16 Q-24 -4 -21 5 L-16 1 L-14 11 L-9 5 L-6 15 Z', '#b98a54')}</g>`).join('') + fill(circle(4, 0, 3), BONE)],
  capa_sombra: [VIOLET, fill('M-7 -18 Q0 -13 7 -18 Q17 0 19 17 L12 13 L7 20 L0 14 L-7 20 L-12 13 L-19 17 Q-17 0 -7 -18 Z', '#3b2370') + line('M-4 -8 L-8 10 M4 -8 L8 10', '#8a5cff', 1.2)],
  ombros_titan: [STEEL, fill('M-20 9 L-16 -9 L-5 -17 L9 -14 L19 -3 L20 11 L6 16 L-10 15 Z', '#8d8272') + line('M-7 -9 L-1 0 L-6 8 M10 -5 L7 6', '#ffb35c', 1.4)],
  olhos_chama: [FIRE, at(0, 5, 0.9, eye(FIRE)) + at(-7, -11, 0.42, flame()) + at(7, -11, 0.42, flame()) + at(0, -14, 0.5, flame())],
  laminas_general: [STEEL, [-32, 0, 32].map(a => at(a * 0.36, 1, 0.8, sword(), a)).join('')],
  coroa_negra: [SKY, crown('#2a2350', '#7f8cff')],
  cinzas: [FIRE, flame()],
  voo_serafim: [LIGHT, rays(8, 17, 23, LIGHT, 1.8) + at(1, 0, 0.8, boot('#e0a63a'))],
  veu_noite: [VIOLET, shield('#4a2f8f', at(0, 0, 0.6, star(LIGHT)))],
  punho_monte: [WOOD, burst(9, 22, 13, '#a07a4a') + at(0, 0, 0.62, hammer(), 35)],
  olhar_juizo: [FIRE, rays(10, 15, 22, FIRE) + at(0, 0, 0.72, eye(RED))],
  sete_espadas: [LIGHT, [-54, -27, 0, 27, 54].map(a => at(a * 0.24, 2, 0.66, sword('#fff6d8'), a)).join('')],
  salmo_torre: [SKY, openBook(at(0, -15, 0.5, gem('#7f8cff')))],
  veias_negras: [VIOLET, drop('#24123a') + line('M0 -9 L-4 0 L2 5 L-3 14 M2 5 L7 9 M-4 0 L-9 5', VIOLET, 1.4)],
  chifres_pacto: [RED, [1, -1].map(s => `<g transform="scale(${s} 1)">${fill('M-4 8 Q-22 7 -18 -20 Q-12 -7 -3 -4 Z', '#7a2630')}</g>`).join('') + at(0, 9, 0.6, drop(RED))],
  bruma_cova: [GREEN, at(0, -3, 0.8, boot('#2f5a48')) + line('M-19 17 Q-12 11 -5 17 T9 17 T21 15', '#5cffb0', 2.2)],
  // Graças
  gra_ira: [RED, flame('#e0402a', '#ffd28a')], gra_pressa: [GOLD, at(-4, 0, 0.8, sword(), 30) + at(9, 3, 0.7, bolt())],
  gra_couro: [STEEL, shield('#8d6a4a', at(0, 0, 0.6, heart(RED)))], gra_sopro: [GREEN, heart('#46c763') + rise(GREEN)],
  gra_sede: [RED, drop('#b3172e')], gra_olho: [GOLD, eye(RED)], gra_raio: [SKY, at(0, 0, 1.2, bolt())],
  gra_pira: [FIRE, burst(11, 22, 12, '#ff7a2b') + at(0, 0, 0.6, skull())], gra_eco: [VIOLET, at(-7, 0, 0.8, sword('#a98fd8')) + at(6, 0, 0.9, sword())],
  gra_hora: [SKY, fill(circle(17), BONE) + line('M0 -11 V0 L8 5', '#7a4db0', 2.6)],
  // Bênçãos
  bencao_luz: [LIGHT, rays(10, 13, 22, LIGHT) + fill(circle(9), '#ffe27a')],
  bencao_cura: [GREEN, heart('#46c763') + at(0, -1, 0.56, cross('#ffffff'))],
  bencao_coragem: [FIRE, flame() + at(0, 3, 0.62, sword())],
  bencao_escudo: [GOLD, shield('#4d7fc4', at(0, 0, 0.78, cross(LIGHT)))],
  bencao_passo: [VIOLET, boot('#7a55c7')],
  bencao_cadencia: [GOLD, [-13, -4.5, 4.5, 13].map((x, i) => at(x, i % 2 ? -3 : 4, 0.72, arrow(GOLD, LIGHT))).join('')],
  bencao_precisao: [SKY, ring(18, '#f4f0ff', 2) + ring(9, RED, 2.4) + at(3, 3, 0.78, arrow(SKY, LIGHT), -45)],
  bencao_furia: [RED, burst(11, 22, 12, '#ff6a2b') + burst(9, 13, 7, '#ffe27a')],
  bencao_julgamento: [RED, line('M0 -18 V17 M-15 -11 H15', GOLD, 2.8) + fill('M-22 3 L-15 -10 L-8 3 Q-15 10 -22 3 Z M22 3 L15 -10 L8 3 Q15 10 22 3 Z', '#f6d778') + fill('M-9 17 H9 V21 H-9 Z', GOLD)],
  bencao_suprema: ['#ffffff', rays(12, 15, 23, '#fff6cf') + at(0, 1, 0.6, crown()) + at(0, -14, 0.42, cross('#ffffff'))],
  // Mestre das Artes
  reza_maior: [LIGHT, rays(8, 19, 23, LIGHT) + at(0, 1, 0.86, hands)],
  estrela: [VIOLET, line('M-20 18 L-4 2 M-21 7 L-9 -3 M-9 21 L1 11', '#ffb6f0', 2.4) + at(7, -7, 0.95, star('#ffe9a0'))],
  vendaval: [SKY, wind],
  sobreavida: [GREEN, heart(RED) + plus(GREEN)],
  passo_luz: [LIGHT, rays(8, 18, 23, LIGHT, 1.8) + at(1, 0, 0.84, boot('#e0a63a'))],
  ima: [SKY, fill('M-16 -17 H-6 V2 A6 6 0 0 0 6 2 V-17 H16 V2 A16 16 0 0 1 -16 2 Z', RED) + fill('M-16 -17 H-6 V-9 H-16 Z M6 -17 H16 V-9 H6 Z', STEEL) + flat(`${circle(2.6, 0, -15)} ${circle(2, 0, -7)}`, GOLD)],
  // Vendedor
  fulmen: [FIRE, fulmen], fulmen_ruptor: [FIRE, fulmen],
  pao: [WOOD, fill('M-20 6 C-22 -9 -10 -15 0 -15 C10 -15 22 -9 20 6 C19 14 -19 14 -20 6 Z', '#d99443') + line('M-10 -8 L-6 3 M0 -10 L3 2 M10 -8 L12 2', '#ffe2ac', 1.6)],
  potion: [RED, flask('#e2333c') + at(0, 9, 0.44, cross('#ffffff'))],
  tome_vida: [RED, book('#9c2430', heart('#ff6f78'))],
  tome_vel: [SKY, book('#1f7a86', boot(GOLD))],
  tome_for: [FIRE, book('#a4501c', sword())],
  tome_int: [VIOLET, book('#5b35a0', at(0, 0, 0.95, eye(SKY)))],
  // Relíquias
  elmo_cavaleiro: [STEEL, fill('M-14 18 V-5 C-14 -23 14 -23 14 -5 V18 L4 21 V6 H-4 V21 Z', STEEL) + flat('M-11 -4 H11 V1 H-11 Z', '#1a1320') + line('M0 -18 V-7', GOLD, 1.6)],
  cruz_templo: [RED, fill(circle(19), BONE) + at(0, 0, 0.96, cross(RED))],
  mitra_episcopal: [GOLD, fill('M0 -22 C10 -14 15 -4 14 13 H-14 C-15 -4 -10 -14 0 -22 Z', '#f7efdc') + fill('M-14 12 H14 V18 H-14 Z', GOLD) + at(0, -2, 0.62, cross(GOLD))],
  palio_papal: [LIGHT, fill('M-19 -13 C-10 -4 10 -4 19 -13 L21 -5 C12 3 8 4 4.5 4 V21 H-4.5 V4 C-8 4 -12 3 -21 -5 Z', '#fbf7ea') + flat('M-1.4 7 h2.8 v3 h3 v2.6 h-3 v4 h-2.8 v-4 h-3 v-2.6 h3 z M-14 -6 l5 3 l-1 2 l-5 -3 z M14 -6 l-5 3 l1 2 l5 -3 z', '#1a1320')],
  coroa_arcana: [VIOLET, crown('#cdd3e6', VIOLET) + at(0, -15, 0.36, gem(VIOLET))],
  calcice_sagrado: [GOLD, rays(5, 19, 23, LIGHT, 1.6) + chalice()],
  anel_pescador: [GOLD, line(circle(12, 0, 6), GOLD, 4.6) + at(0, -11, 0.56, gem('#4fb4ee'))],
  // Serviços das igrejas
  igreja: [GOLD, fill('M-15 20 V-1 L0 -12 L15 -1 V20 Z', '#8f8ca0') + fill('M-19 1 L0 -14 L19 1 L15 4 L0 -8 L-15 4 Z', '#7c3340') + fill('M-5 20 V10 Q0 4 5 10 V20 Z', '#ffc65a') + at(0, -17, 0.42, cross(GOLD))],
  proclaim: [BONE, scroll(at(0, 0, 0.66, cross('#a03028')))],
  mass: [GOLD, at(0, 6, 0.84, chalice()) + fill(circle(8, 0, -13), '#fff8e6') + at(0, -13, 0.36, cross(GOLD))],
  chrism: [VIOLET, drop('#d7b13c', at(0, 5, 0.55, star('#ffffff')))],
  ordain: [RED, at(-7, 0, 0.9, crook(GOLD)) + at(10, 5, 0.66, cross('#ffffff'))],
  pray: [LIGHT, hands],
  bless: [RED, book('#7a2433', cross(GOLD)) + rise(GREEN)],
  liturgia: [BONE, openBook(at(0, -14, 0.5, cross(GOLD)))],
  // Taberna, guarnição e forja
  drink: [GOLD, mug()], hist: [BONE, scroll()],
  train: [RED, at(-3, 0, 0.94, sword(), 40) + rise(RED)],
  trainreflex: [GOLD, at(-3, 0, 1, bolt()) + rise(GOLD)],
  juramento: [STEEL, shield('#efe6d2', at(0, 0, 0.9, cross(RED)))],
  provaCruz: [RED, at(-4, 0, 0.88, sword(), -42) + at(4, 0, 0.88, sword(), 42) + at(0, -2, 0.6, cross(RED))],
  flecha: [GREEN, fill(circle(9, 2, 0), '#7c8a52') + at(1, 0, 1.08, arrow(RED), 90)],
  forjaGuerra: [FIRE, at(0, 6, 0.86, anvil()) + at(4, -10, 0.6, hammer(), 60)],
  forja: [FIRE, at(0, 6, 0.86, anvil()) + at(4, -10, 0.6, hammer(), 60)],
  // Magos
  circulo: [VIOLET, orb('#8a5be0') + at(0, -3, 0.5, star(LIGHT))],
  dominioFogo: [FIRE, at(-3, 0, 1, flame()) + rise(FIRE)],
  expansaoMental: [VIOLET, rays(8, 16, 22, '#d8b4ff', 2) + at(0, 0, 0.76, eye(VIOLET))],
  luzInterior: [LIGHT, rays(10, 15, 22, LIGHT) + at(0, 0, 0.78, heart('#ffcf4a'))],
  med: [SKY, fill('M6 -19 A19 19 0 1 0 19 8 A15 15 0 0 1 6 -19 Z', '#cfe0ff') + at(11, -9, 0.46, star(LIGHT))],
  grim: [VIOLET, book('#3d2470', skull())],
  consult: [VIOLET, book('#3a4fa8', star(SKY)) + rise(VIOLET)]
};
const UNKNOWN = [GOLD, star(GOLD)];

export const hasIcon = id => id in ICONS;
export const iconSvg = id => `<svg viewBox="-24 -24 48 48" aria-hidden="true">${(ICONS[id] || UNKNOWN)[1]}</svg>`;
// O mesmo desenho como arquivo SVG, para o canvas.
export const iconFile = (id, size) => iconSvg(id).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" `);
// `size` escolhe uma variação do CSS: big ou mini.
export const icon = (id, size = '') => `<span class="opt-icon ${size}" style="--c:${(ICONS[id] || UNKNOWN)[0]}">${iconSvg(id)}</span>`;
