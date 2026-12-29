import { CHESTS } from './chests.js';
import { TILE } from './constants.js';

// Boatos: o que o povo conta sobre onde achar as coisas.
// `who` diz quem conta. `map` diz o que o boato desenha no mapa de papel. `until` cala o boato quando ele já não serve.
const fell = boss => g => !!g.defeatedBosses[boss];

const RUMORS = [
  // chefes e portais
  { who: ['guarda_bira', 'cacadora', 'lenhador', 'taberneiro', 'guia'], until: fell('krol_chefe'), map: ['floresta'], text: 'Dizem que Krol dorme em pé, na Floresta dos Goblins, a noroeste da vila. Ele ri de água benta. Do aço, ele não ri.' },
  { who: ['coveiro', 'velha_zefa', 'taberneiro', 'guia'], until: fell('gere_osso'), map: ['cemiterio'], text: 'O Rei da Noite reina debaixo do cemitério, a sudoeste. Espada nenhuma o assusta. Luz sagrada, sim. E a falha só abre depois que Krol cai.' },
  { who: ['mineiro', 'barqueiro', 'taberneira_fronteira'], until: fell('titan'), text: 'Meu primo jura que o Titã da gruta quebra lança no peito. Mas basta um feitiço e ele racha feito louça.' },
  { who: ['sabio', 'devoto_trevas', 'peregrino'], until: fell('demonio'), text: 'Mastema aparou o meu machado com dois dedos, contou um soldado. Depois um padre rezou, e o bicho gritou.' },
  { who: ['soldado_desertor', 'veterano_fronteira', 'taberneira_fronteira'], until: fell('general'), text: 'O General mandou costurar runas na armadura. Feitiço escorre dela. Aço e reza ainda passam.' },
  { who: ['vidente', 'arqueologo', 'trovador', 'devoto_trevas'], until: fell('arcano'), map: ['ruinas'], text: 'O que mora na Torre Perdida já foi um anjo. Eram rodas dentro de rodas, cheias de olhos. Aí o cristal entrou no meio. Ele bebe magia, então levem aço ou fé.' },
  { who: ['guia', 'veterano', 'taberneiro'], until: g => g.progressLevel >= 3, text: 'Quando o Rei da Noite cair, vão se abrir quatro falhas de uma vez: a gruta, a cova, o forte e a torre. Foi o que ouvi.' },

  { who: ['coveiro', 'vidente', 'devoto_trevas', 'taberneiro', 'veterano'], text: 'Um doido voltou ao cristal partido e o abriu com as mãos. O bicho saiu de novo, com metade a mais da força. O doido correu. O ouro também era maior.' },

  // baús
  { who: ['coveiro', 'trovador', 'taberneiro', 'cacadora'], text: 'Todo chefe guarda um baú preso com correntes negras. O chefe cai, a corrente cai. O que tem dentro aparece no corpo de quem abre.' },
  { who: ['velha_zefa', 'soldado_desertor', 'sabio'], map: ['bau_cemiterio', 'bau_templo', 'bau_fronteira'], text: 'Existem três baús amaldiçoados: um no cemitério, um no Templo Ruinoso e um na Fronteira. Dão muita força. E cobram.' },
  { who: ['coroinha', 'peregrino', 'devoto_trevas'], text: 'Um padre queimou a capa do bicho no altar. Uns dizem que ele ficou mais forte. Outros, que ganhou um poder novo. Só o clero sabe fazer isso.' },
  { who: ['cacadora', 'vidente', 'lenhador'], text: 'Vi um mago com a capa de Krol pular por cima das árvores. No terceiro pulo, ele caiu em cima de uma. Ficou tonto e saiu sangrando.' },

  // tesouros e skins
  { who: ['santa_ana', 'roceira', 'trovador', 'taberneira_fronteira'], text: 'A Alfaiate Inês troca pedras e anéis por roupas que ninguém mais tem. Quem compra uma vez, veste para sempre. Para trocar, basta abrir a bolsa.' },
  { who: ['mineiro', 'barqueiro', 'pescador'], text: 'Às vezes um monstro engole coisa que brilha: pedra vermelha, anel, cristal preto. Os raros sempre engolem. Leve três consigo e sinta a diferença.' },
  { who: ['cacadora', 'lenhador'], map: ['floresta'], text: 'O lobisomem da Floresta dos Goblins é raro de ver. Mas quem o derruba nunca volta de mão vazia.' },
  { who: ['mineiro', 'sabio'], map: ['colinas', 'templo'], text: 'Tem um gigante de pedra nas Colinas e um filhote de dragão no Templo Ruinoso. São raros, e a barriga deles vale ouro.' },
  { who: ['vidente', 'arqueologo'], text: 'O Coração de Âmbar ainda bate. Só os chefes, os raros e os baús já deram um. Ele devolve um pouco do sangue que você tira.' },

  // força e classes
  { who: ['guarda_bira', 'guia', 'cacadora', 'veterano', 'taberneiro'], until: fell('krol_chefe'), text: 'Todo novato corre até Krol no primeiro dia. Nenhum voltou para contar. Junte graças, melhore a arma e abra uns baús antes.' },
  { who: ['coroinha', 'santa_ana', 'paroco', 'guia'], text: 'Quem limpa a terra dos monstros recebe graças do céu. Aperte G e escolha uma. A mesma graça pode vir muitas vezes, e elas se somam.' },
  { who: ['coveiro', 'veterano', 'taberneiro', 'soldado_desertor'], text: 'A morte cobra pedágio: metade do ouro e uma coisa sua, por sorteio. Gaste o ouro antes de entrar numa falha.' },
  { who: ['mineiro', 'arqueologo', 'veterano_fronteira'], text: 'Nas masmorras, eles vêm do escuro e nunca param de vir. No fundo de um corredor sem saída sempre há um baú.' },
  { who: ['vidente', 'cacadora', 'coveiro'], text: 'Viu um monstro com brasa vermelha nos pés? Está possuído. Aguenta o triplo, e vale por três.' },
  { who: ['veterano', 'guarda_bira', 'veterano_fronteira'], text: 'O rapaz novo queria aprender o arco da Ordem. O Mestre pediu seis melhorias, entre arma e tomos, e a cabeça de Krol ou do Rei da Noite.' },
  { who: ['veterano_fronteira', 'sabio', 'guia'], text: 'Para o ofício mais alto de cada casta, contam doze melhorias numa jornada só e três chefes diferentes. Pouca gente chega lá.' },
  { who: ['santa_ana', 'fazendeiro', 'taberneiro'], text: 'O Ferreiro melhora a arma, e o Vendedor vende tomos. Quem gasta um pouco em cada um vai mais longe do que quem gasta tudo num só.' },
  { who: ['guarda_bira', 'soldado_desertor'], text: 'Na taverna treinam reflexo. Você sai de lá batendo mais rápido. E com dor de cabeça.' },
  { who: ['lenhador', 'mineiro', 'fazendeiro'], text: 'A mata fechou o caminho? O Vendedor tem um frasco chamado Fulmen Ruptor. Uma explosão, e a clareira aparece.' },
  { who: ['cacadora', 'trovador', 'veterano_fronteira'], text: 'Quem fica parado morre. O templário rola, o mago some, o padre junta as mãos e corre. Tudo na barra de espaço.' },

  // bênçãos
  { who: ['peregrino', 'coroinha', 'cacadora'], map: ['sagrado', 'capela_sagrada'], text: 'A capela do Bosque Sagrado ensina Fortitudo e Scutum: coragem e escudo. Fica a nordeste da vila.' },
  { who: ['coveiro', 'velha_zefa'], map: ['cemiterio', 'ermida_cemiterio'], text: 'O Padre Casimiro mora entre os túmulos e ensina a cura, a tal da Salus. Combina com o lugar.' },
  { who: ['mineiro', 'barqueiro', 'arqueologo'], map: ['colinas', 'igreja_colinas'], text: 'O Padre Belisário, nas Colinas, ensina Passus e Lux. Passo leve e luz. Numa gruta, eu queria as duas.' },
  { who: ['sabio', 'soldado_desertor', 'taberneira_fronteira'], map: ['templo', 'catedral_templo', 'fronteira', 'capela_forte'], text: 'As bênçãos de guerra estão longe: Iudicium com o Bispo Eleutério, no Templo Ruinoso, e Pulsus com o Bispo Anselmo, na Fronteira.' },

  // eventos raros e caridade
  { who: ['coroinha', 'peregrino', 'santa_ana', 'trovador'], text: 'Minha avó viu o Papa andando sozinho na estrada. Ele aparece pouco. Dizem que passa a cátedra a quem juntar vinte mil moedas.' },
  { who: ['velha_zefa', 'vidente', 'barqueiro'], text: 'Há jornadas em que um anjo de verdade pousa no mapa. Ele dá uma relíquia e vai embora.' },
  { who: ['roceira', 'santa_ana', 'fazendeiro'], map: ['ruinas', 'pantano'], text: 'Tem gente pedindo ajuda por aí: uma faminta na vila, um prisioneiro nas ruínas, um amaldiçoado no pântano. Leve pão. Caridade fortalece a mão do clero.' },
  { who: ['santa_ana', 'roceira', 'pescador', 'fazendeiro', 'veterano'], text: 'Volte a falar com as mesmas pessoas. Na quarta conversa, já ganhei até presente.' }
];

const WINDS = ['leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste', 'norte', 'nordeste'];
const windOf = (dx, dy) => WINDS[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8];
const howFar = tiles => (tiles < 25 ? 'bem perto daqui' : tiles < 60 ? 'a uma boa caminhada daqui' : 'bem longe daqui');

// O baú comum fechado mais próximo de quem fala.
function chestRumor(npc, g) {
  const closed = new Set(g.npcs.filter(n => n.kind === 'chest' && !n.eventDone).map(n => n.id));
  const near = CHESTS.filter(c => c.tier === 'comum' && !c.vault && closed.has(c.id))
    .map(c => ({ id: c.id, dx: c.x - npc.px / TILE, dy: c.y - npc.py / TILE }))
    .sort((a, b) => Math.hypot(a.dx, a.dy) - Math.hypot(b.dx, b.dy))[0];
  if (!near) return null;
  const text = `Alguém largou um baú ${howFar(Math.hypot(near.dx, near.dy))}, para o lado do ${windOf(near.dx, near.dy)}. Ninguém voltou para buscar.`;
  return { text, map: [near.id] };
}

// Boatos que esta pessoa tem para contar agora. O do baú vem primeiro.
export function rumorsOf(npc, g) {
  const own = RUMORS.filter(r => r.who.includes(npc.id) && !(r.until && r.until(g)));
  const chest = chestRumor(npc, g);
  return chest ? [chest, ...own] : own;
}
