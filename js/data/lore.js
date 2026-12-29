// --- Lore por casta ---
// As três categorias se relacionam com o sobrenatural de formas distintas:
// o Clero recebe por vocação e autoridade; o Templário recebe pela fé de leigo;
// o Mago adquire pelo conhecimento pagão.
// Abertura da partida.
export const INTRO = {
  title: 'As Pedras Negras',
  text: '<p>Pedras negras brotam da terra desde sempre. Delas escorre magia obscura, e essa magia gera os monstros. Eles são fracos, e o escudo da Igreja protege a vila.</p><p>Agora cristais novos emergiram, maiores e mais malignos. De cada um nasceu um chefe.</p><p><b>Mate os chefes e parta os cristais.</b> O primeiro é Krol, na floresta a noroeste.</p>'
};

const CRYSTAL_LORE = {
  id: 'cristais', title: 'Os Cristais Malignos',
  text: 'As pedras negras geram monstros pequenos, e os escudos os detêm. Os cristais são outra coisa: cresceram no escuro, beberam a magia de mil pedras e deram à luz seis chefes. Enquanto o chefe vive, o cristal pulsa. Quando o chefe morre, o cristal se parte e a terra em volta descansa.'
};

export const LORE = {
  clero: [
    CRYSTAL_LORE,
    { id: 'chamado', title: 'O Chamado', text: 'Uma voz ao amanhecer disse: "Anda, as almas desta terra temem. Vai e acolhe-as." O Senhor vos envia a Eclésia para consolar e conduzir.' },
    { id: 'autoridade', title: 'Autoridade e Sacramento', text: 'O poder do Clero não vem do aço nem do saber: vem da vocação e da autoridade que a Igreja confere. Batizar, exorcizar, celebrar a Eucaristia, perdoar — o sacerdócio pertence aos ordenados. Nenhum leigo, por mais valoroso, administra os sacramentos.' },
    { id: 'heresia', title: 'O Saber Pagão é Heresia', text: 'Estudar um grimório pagão não é busca por conhecimento: é heresia. O clero que procura poder em fontes estranhas à fé trai a vocação e mancha a Igreja. O saber sobrenatural dos pagãos e a luz do Senhor não se misturam.' },
    { id: 'confissao', title: 'O Peso das Confissões', text: 'Cada confissão ouvida é uma alma que se deixa guiar. Vossa fé vos fortalece — e a elas traz paz.' },
    { id: 'travessia', title: 'A Travessia', text: 'Dois cristais guardam o caminho: o de Krol, na floresta, e o do Rei da Noite, nas Catacumbas. Parti-os, e as falhas da Gruta, da Cova, do Forte e da Torre vão se abrir.' },
    { id: 'promessa', title: 'A Promessa', text: 'No Templo Ruinoso, a nordeste, um cristal vermelho pulsa no fundo da Cova. Dele nasceu Mastema. Parti-o para sempre e guiai as almas do Senhor a Ele.' },
    { id: 'servico', title: 'O Servo fiel', text: 'O Diácono que serve sem buscar glória é o coração da Igreja. Quem alimenta o pobre, visita o enfermo e batiza com humor guarda o tesouro do Céu.' }
  ],
  templarios: [
    CRYSTAL_LORE,
    { id: 'leigos', title: 'Leigos do Templo', text: 'Os Templários não são clero: são leigos. O povo deposita neles esperança e confiança, pois são eles que enfrentam o perigo de corpo e aço. Rezam, recebem bênçãos e buscam força na fé — mas não administram os sacramentos. Não sois um padre com espada; sois o braço que protege a comunidade.' },
    { id: 'fe', title: 'A Força da Fé', text: 'Elias e Sansão não eram sacerdotes — eram homens de fé a quem a graça dava força descomunal. A vossa força também nasce da fé, da disciplina, da oração e das bênçãos que recebeis de joelhos. Fé de leigo, força de gigante.' },
    { id: 'fronteira', title: 'A Fronteira', text: 'O Templo de Eclésia vela sobre a fronteira. As bestas e bandos açoitam as aldeias — espadas, flechas e engenho dos templários são a sua guarda.' },
    { id: 'guarnicao', title: 'As Guarnições', text: 'Dizem que as ruínas guardam aço sagrado. Um cavaleiro que se arma com fé e aço é um cavaleiro que resiste.' },
    { id: 'forte', title: 'O Forte', text: 'Ao sul-leste, um General rebelde tocou um cristal maligno e já não é homem. No forte dele, o cristal cria soldados que não dormem. Enquanto ele viver, a fronteira sangra.' },
    { id: 'chama', title: 'A Cruz do Templo', text: 'O General caiu. A cruz do Templo ascende sobre a fronteira — e ela, enfim, respira.' },
    { id: 'ordem', title: 'A Ordem do Templo', text: 'A Ordem é uma irmandade de leigos, não um sacerdócio. Armaduras, arcos e engenho — cada vínculo serve ao mesmo juramento: proteger o inocente de corpo e aço. Não há bispo no comando; há o Mestre, eleito entre os mais provados, e a regra é a sua palavra.' },
    { id: 'juramento', title: 'O Juramento', text: '"Eu, guerreiro/arqueiro/inventor do Templo, prometo obedecer ao Mestre, socorrer o fraco, respeitar o padre e morrer antes de desonrar esta cruz." Não se nasce cavaleiro: prova-se. E a prova é feita de suor, cicatriz e uma oração dita em voz baixa antes do combate.' },
    { id: 'irmaos', title: 'Irmãos de Armas', text: 'Entre os templários o laço se forja no campo: o arqueiro que cobre o avanço, o inventor que abre caminho, o guerreiro que segura a linha. Quem cai carrega a lembrança do outro. A Igreja vos abençoa; a Ordem vos conhece pelo nome de batalha.' }
  ],
  mago: [
    CRYSTAL_LORE,
    { id: 'pagao', title: 'A Tradição Pagã', text: 'Os Magos são pagãos. Seu poder nasce de conhecimentos e práticas sobrenaturais alheias à Igreja — grimórios, mestres, segredos arcanos. Isso não faz de todos os magos malvados, mas sua fonte de poder é incompatível com a doutrina: onde o clero recebe por vocação, o mago adquire por estudo; onde o templário reza, o mago invoca.' },
    { id: 'veo', title: 'O Véu Rasgado', text: 'Existe arcano antes do tempo. Os sabidos dizem que algo, no norte, desfiou o véu que separa o mundo e a eternidade.' },
    { id: 'cantos', title: 'Os Cantos Esquecidos', text: 'Nas ruínas há glifos que preservam o saber. Ler é lembrar — e lembrar é poder.' },
    { id: 'torre', title: 'A Torre Perdida', text: 'Uma torre erguia-se nas Ruínas de Aurelia, onde o arcano era mais denso. Hoje ela é um grito: algo dentro devora a força das palavras.' },
    { id: 'arcaico', title: 'O Arcano Devorador', text: 'Um anjo das rodas guardava a torre e tudo o que se escreveu nela. O cristal cresceu dentro dele, e assim nasceu o Devorador. Enquanto ele viver, todo saber será corrompido.' },
    { id: 'circulo', title: 'O Círculo', text: 'Entre os Magos não há paróquia nem altar: há o Círculo, um concílio disperso de mestres e iniciados que se reconhecem pela leitura dos véus. Cada um se eleva pelo que prova saber — não há bispo que unja, há prova que demonstra.' },
    { id: 'aprendizado', title: 'Aprendizado e Heresia', text: 'Os Magos adquirem o que o Clero recebe: o poder pelo estudo e risco, não pela vocação. Por isso a Igreja chama esse saber de heresia — e o Círculo devolve o nome: fé é memória antiga; arcano é memória futura. Onde o padre reza, o mago invoca; onde o templário ajoelha, ele domina.' }
  ]
};

// Habilitação de lore por casta ao entrar em zonas especiais
export const LORE_ZONE = {
  clero: [['floresta', 'cristais'], ['sagrado', 'chamado'], ['sagrado', 'servico'], ['cova', 'promessa']],
  templarios: [['floresta', 'cristais'], ['forte', 'forte']],
  mago: [['floresta', 'cristais'], ['torre', 'torre']]
};

// Passagens bíblicas para leituras aleatórias no clero
export const BIBLIA_PASSAGENS = {
  clero: [
    '"O Senhor é o meu pastor; nada me faltarei." - Salmo 23:1',
    '"Eu vim para que tenham vida, e a tenham em abundância." - João 10:10',
    '"Acredita em mim, e serás salvo." - Atos 16:31',
    '"A graça do nosso Senhor Jesus Cristo, o amor de Deus e a comunhão do Espírito Santo esteja com todos vós." - 2 Coríntios 13:14',
    '"Louvo-Te, Senhor, de todo o coração; narro todas as Tuas maravilhas." - Salmo 9:1',
    '"Sejam bondosos e compassivos uns para com os outros, perdoando-vos como também Deus vos perdoou em Cristo." - Efésios 4:32',
    '"Posso tudo naquele que me fortalece." - Filipenses 4:13',
    '"O Senhor está próximo de todos os que O invocam, de todos os que O invocam com sinceridade." - Salmo 145:18'
  ],
  templarios: [
    '"Vai, e faze o mesmo." - Lucas 10:37',
    '"Vigiai, pois, porque não sabeis o dia nem a hora." - Mateus 25:13',
    '"Bem-aventurados os que têm fome e sede de justiça." - Mateus 5:6',
    '"A minha força está no Senhor." - Salmo 28:7',
    '"Sê forte e corajoso; não temas." - Josué 1:9',
    '"Ninguém tem maior amor do que este: de dar a própria vida pelos seus amigos." - João 15:13'
  ],
  mago: [
    '"O conhecimento é o caminho da sabedoria." - Provérbios 4:7',
    '"A ciência infla, mas o amor edifica." - 1 Coríntios 8:1',
    '"Buscai primeiro o Reino de Deus e a sua justiça." - Mateus 6:33',
    '"A começar das entranhas do homem, vêm os pensamentos maus." - Mateus 15:19',
    '"Quantas vezes perdoará meu irmão? Até sete vezes? Disse-lhe Jesus: Até setenta vezes sete." - Mateus 18:21-22',
    '"A palavra do Senhor é como fogo, como martelo que parte a rocha." - Jeremias 23:29'
  ]
};