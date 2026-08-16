// --- Obras de Caridade: dados -----------------------------------------------
// Item consumível do Vendedor: cura 30 de vida ao ser usado (hotbar) ou pode
// ser doado em obras de caridade. Segue o mesmo formato de habilidade/item do
// Fulmen Ruptor (bless 'pao'), com estoque próprio em `player.paos`.
export const PAO = {
  id: 'pao', name: 'Pão', key: 'B', tier: 1, cd: 1, color: '#d9a066',
  bless: 'pao', item: true,
  desc: 'Pão de trigo humilde: recupera 30 de vida ao ser comido, ou é doado em boas obras de caridade.'
};

// Cada problema de caridade segue este formato:
//   id/npcName/biome     identidade e onde spawna (biome = id de região)
//   casta                casta universal (null) ou exclusiva
//   description          diálogo de abertura
//   requiredItem         item exigido pela resolução (ex. 'pao')
//   solveType            'universal' (qualquer casta) ou 'subclass_gated'
//   resolvers            quem pode resolver (action: cure/donate/fight/break/
//                        escort/dispel) — null para universal
//   hazard               dano por proximidade (veja seção no final)
//   onSolve              recompensas + diálogo de encerramento
//   reactionFlavor       fala conforme a Caridade atual do player (high/low)
//   spot                 tile aproximado dentro do bioma (ajustado p/ caminhável)
export const CHARITY_PROBLEMS = [
  {
    id: 'fome', npcName: 'Ilda, a faminta', biome: 'vila', casta: null,
    description: 'Uma jovem encolhida junto à fonte segura um pão sob o xale e os olhos baixos te dizem o resto: fome. "O padeiro conta os pães de manhã. A mãe está doente e o irmão chora de fome. A Igreja distribui benção, não trigo..."',
    requiredItem: 'pao', solveType: 'universal', resolvers: null,
    hazard: null,
    onSolve: { charityPoints: 3, dialogueAfter: 'Ilda morde o pão e chora baixinho: "Que o trigo não falte a quem vós amais. São poucos os que enxergam a fome de verdade."' },
    reactionFlavor: { high: 'Ela quase sorri ao ver-vos: "A vossa fama de generoso correu por aqui antes de vós chegar."', low: 'Desconfia de estranhos com ouro no cinto, mas a fome fala mais alto que a prudência.' },
    spot: { tx: 118, ty: 131 }
  },
  {
    id: 'leprosa', npcName: 'Joana, a leprosa', biome: 'colinas', casta: 'clero',
    description: 'Um boticário a banhou numa poção que "lavasse o pecado" — dizem que daí nasceu a chaga que adoece os próximos. "Não chores por mim, ministro. Leva contigo o teu escrúpulo e deixa o meu milagre em paz."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ subs: ['padre', 'bispo', 'papa'], action: 'cure', takesDamageWhileNear: true }],
    hazard: { affectsCastas: ['clero', 'templarios', 'mago'], immuneCastas: [], immuneSubs: ['bispo', 'papa'], dmgPerSecond: 6, radius: 110 },
    onSolve: { charityPoints: 3, dialogueAfter: 'A chaga de Joana fecha como pele que nunca adoeceu: "Agora posso abraçar sem pedir perdão."' },
    reactionFlavor: { high: 'A tua caridade chega antes do cajado: teu nome já viaja com os peregrinos. "Parece até milagre a tua chegada."', low: 'Ela espera pouco: "Os outros viraram o rosto e foram embora. Tu ainda estás de pé."' },
    spot: { tx: 256, ty: 182 }
  },
  {
    id: 'alma_atormentada', npcName: 'Alma Atormentada', biome: 'cemiterio', casta: 'clero',
    description: 'Entre as cruzes, um vulto translúcido repete a mesma frase: "Ela me enterrou com o anel no dedo e meu nome na boca de outra. Não consigo ir."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ subs: ['padre', 'bispo', 'papa'], action: 'dispel' }],
    hazard: null,
    onSolve: { charityPoints: 2, dialogueAfter: 'O vulto sorri pela primeira vez em décadas: "Diz a ela que o anel ficou comigo... e que eu vou agora."' },
    reactionFlavor: { high: 'A um coração tão caridoso, o espírito se aproxima sem medo: "Então fostes tu que ela esperava."', low: '"Talvez o exorcista venha, talvez não. Os vivos esquecem os mortos."' },
    spot: { tx: 46, ty: 194 }
  },
  {
    id: 'pecador_arrependido', npcName: 'Bartolomeu, o eremita', biome: 'prado', casta: 'clero',
    description: 'Traiu o convento por ouro e agora jejua na beira do caminho, esquecendo as palavras da liturgia. "Ensina-me a rezar de novo... ensina-me que nem só de miséria se cumpre a penitência."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ casta: 'clero', action: 'cure' }],
    hazard: null,
    onSolve: { charityPoints: 2, dialogueAfter: 'Bartolomeu repete a oração inteira sem tropeçar: "Agora eu lembro. Obrigado, ministro — que a vossa penitência também seja breve."' },
    reactionFlavor: { high: 'A um servo tão próximo de Deus, ele abre o coração sem reservas.', low: '"Não me olhes com piedade de cima da tua fé; eu rastejo na minha."' },
    spot: { tx: 140, ty: 110 }
  },
  {
    id: 'refugiado_cercado', npcName: 'A refugiada cercada', biome: 'floresta', casta: 'templarios',
    description: 'Uma camponesa se encolhe atrás de um carvalho; goblins montam a ronda a poucos passos. "Aurélia pegou fogo e eu fugi. Eles comem os caídos antes que o padre dê a benção. Não sei rezar, mas sei correr."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ casta: 'templarios', action: 'fight', needKills: 5 }],
    hazard: null,
    onSolve: { charityPoints: 2, dialogueAfter: '"A floresta voltou a ser só mata. Que os teus filhos nunca precisem ver a minha sombra."' },
    reactionFlavor: { high: '"Dizem que um homem de aço passou por aqui e ficou — por minha causa."', low: '"Tu vens e vais. Os goblins, esses ficam."' },
    spot: { tx: 82, ty: 62 }
  },
  {
    id: 'prisioneiro_acorrentado', npcName: 'Caleb, o prisioneiro', biome: 'ruinas', casta: 'templarios',
    description: 'Os guardas de Aurélia o prenderam por lealdade ao antigo nome da cidade. Correntes grossas se enterram na pedra. "Se me solta, morro homem. Se me deixa, morro cão. Prefiro a primeira."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ casta: 'templarios', action: 'break', needStr: 35 }],
    hazard: null,
    onSolve: { charityPoints: 2, dialogueAfter: '"Quebrar aquilo? Nem no meu melhor ano eu as quebraria. Devo-te a infâmia de um milagre, irmão de aço."' },
    reactionFlavor: { high: 'Entre os homens bons, a corrente conhece o seu mestre.', low: '"Tenta quebrar, se quiser. Pela tua tez, és melhor homem que estes degraus."' },
    spot: { tx: 180, ty: 152 }
  },
  {
    id: 'caravana_sem_escolta', npcName: 'Mercador de Caravana', biome: 'norte', casta: 'templarios',
    description: 'Duas mulas, um carro com o eixo quebrado e um homem que pagou a escolta — e a escolta fugiu ao ouvir lobo. "Ouro não cobre coragem, irmão. Fica comigo até o barulho passar e eu te pago em especiarias."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ casta: 'templarios', action: 'escort', escortSeconds: 8 }],
    hazard: null,
    onSolve: { charityPoints: 2, dialogueAfter: 'A caravana segue: "Guardaste a carga sem pedir recibo — a estrada fala de ti, homem bom."' },
    reactionFlavor: { high: 'Um guardião de fama para escoltar um pobre carro? Ele ri, e quase chora.', low: '"Os que passam costumam ter pressa. Tu continuaste parado. Isso já é muita coisa."' },
    spot: { tx: 188, ty: 36 }
  },
  {
    id: 'amaldicoado', npcName: 'Gregório, o amaldiçoado', biome: 'pantano', casta: 'mago',
    description: 'Pequeno e encarquilhado, as runas tatuadas à vela ainda ardem na pele molhada do pântano. "O bruxo disse que a minha dívida viveria mais que eu. E tinha razão: a dívida está bem, sou eu que morro devagar."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ casta: 'mago', action: 'dispel', needInt: 30 }],
    hazard: null,
    onSolve: { charityPoints: 2, dialogueAfter: 'Gregório estica a pele e as runas descem como cinza: "Arcano, se um dia fores a um tribunal, serei tua testemunha de defesa."' },
    reactionFlavor: { high: 'O arcano que cure maldições, e não que as tece — o pântano responde.', low: '"Erudito estranho em terra gentil. Vieram ao meu lodo esconder-se das livrarias?"' },
    spot: { tx: 230, ty: 76 }
  },
  {
    id: 'anomalia_arcana', npcName: 'Estudioso da Anomalia', biome: 'torre', casta: 'mago',
    description: 'No átrio da Torre Perdida, um estudioso segura sozinho o portal que zune e cresce. "Ele não quer passar: quer nascer. Se eu soltar, nasce. Se eu fechar, eu morro no susto."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ casta: 'mago', action: 'dispel', needInt: 40 }],
    hazard: null,
    onSolve: { charityPoints: 2, dialogueAfter: 'O portal se fecha como um olho que desiste: "Fechaste o que eu nem podia tocar. Meu nome é Anselmo; o teu, a torre vai lembrar."' },
    reactionFlavor: { high: 'A anomalia reconhece a régua de um mestre que não cobra tributo.', low: '"Outra chama na torre... que bom que os fósforos não pedem licença antes de errar."' },
    spot: { tx: 26, ty: 56 }
  },
  {
    id: 'amnesia_mistica', npcName: 'Beatriz, a esquecida', biome: 'sagrado', casta: 'mago',
    description: 'Vestida de seda arcana, encara a luz do bosque como quem acorda dentro de um sonho alheio. "Eu sabia treze cantos. Agora sei um — e não sei de quem é."',
    requiredItem: null, solveType: 'subclass_gated',
    resolvers: [{ casta: 'mago', action: 'dispel', needInt: 32 }],
    hazard: null,
    onSolve: { charityPoints: 2, dialogueAfter: 'Ela murmura o canto nº 13 do começo ao fim e ri sem motivo: "A memória é um livro que se lê duas vezes. Obrigada, arcano."' },
    reactionFlavor: { high: 'Curar uma mente confusa é a forma mais rara de caridade.', low: '"Quem és tu? Não importa... eu esqueço tudo. Até a dúvida some quando tu fores."' },
    spot: { tx: 172, ty: 78 }
  }
];

// --- Nota sobre HAZARD (dano por proximidade) ---
// Aplica dano por segundo enquanto o player estiver dentro de `radius` da NPC
// não resolvida E for afetado: a casta está em `affectsCastas` (ou a lista está
// vazia = afeta todos) e nem a casta (`immuneCastas`) nem a subclasse
// (`immuneSubs`) estão imunes. Ex.: a Leprosa adoece Clerlo/Padre por igual,
// mas Bispo/Papa (immuneSubs) são imunes. O hazard some para sempre quando a
// obra é concluída (eventDone), persistindo entre chunks/saves via eventDone.