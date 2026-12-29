<div align="center">

# ⚔️ ECLÉSIA

**Os cristais racharam. O que saiu de dentro deles já foi sagrado.**

### [▶ Jogue agora, de graça, no navegador](https://eclesia-rpg.vercel.app)

Sem instalar. Sem cadastro. Só abrir e lutar.

![Um mago enfrenta o Arcano Devorador, um anjo de anéis e olhos](docs/imagens/arcano.webp)

</div>

As pedras negras sempre geraram monstros, e os escudos da vila sempre os seguraram. Agora cristais enormes saíram da terra, e de cada um nasceu algo pior. Uma coruja coroada. Um rei de ossos. Um anjo feito de rodas e olhos, com um cristal no lugar do coração.

São seis. Alguém precisa fechar os cristais.

## Vista o que você matou

![Um cavaleiro dourado com as asas de Krol e os ombros do Titã](docs/imagens/aparencia.webp)

Todo chefe guarda um baú acorrentado. Mate o dono, e o prêmio aparece no seu corpo: as asas de Krol, os ombros do Titã, uma coroa que flutua e sussurra.

O mesmo item muda conforme quem o usa. Com as asas de Krol, por exemplo:

- **O templário** recebe menos dano.
- **O mago** se teleporta por cima das árvores. Se errar o pulo, sangra e fica tonto.
- **O clérigo** corre mais rápido, ou queima as asas no altar em troca de um poder novo.

## Ele caiu? Abra o cristal de novo

![A luta contra Krol, ao lado do cristal de onde ele nasceu](docs/imagens/krol.webp)

Cristal partido é cristal fechado, até alguém tocar nele. O chefe volta **50% mais forte**, com 50% mais ouro. E volta de novo. E de novo. Até onde você aguenta?

## Um mapa em branco e um povo que fala demais

![Mapa de papel, desenhado aos poucos pelas conversas](docs/imagens/mapa.webp)

Nada de setas no chão. O seu mapa começa vazio, só com o próximo chefe. O resto vem dos boatos: o taberneiro, a caçadora e o coveiro desenham, cada um, um pedaço do papel. Ouça bem. Alguém sabe onde estão os baús amaldiçoados.

## Escolha quem carrega a cruz

![Tela de escolha de classe](docs/imagens/menu.webp)

| Casta | Como luta | Como escapa |
|---|---|---|
| **Templários** | espada, arco e martelo | rolam por baixo do golpe |
| **Magos** | fogo, mente e luz arcana | somem e surgem em outro lugar |
| **Clero** | fé, bênçãos e exorcismo | juntam as mãos e correm sob a luz divina |

São **10 classes**, com armas e habilidades próprias. A décima é o Papa, e ele não se entrega fácil.

## Um mundo inteiro para revirar

![Vila de Pedra, com a igreja aberta](docs/imagens/vila.webp)

**14 regiões · 5 masmorras · 40 criaturas · 41 baús · 12 tesouros · 10 skins**

Tesouros e skins ficam com você para sempre, em todas as jornadas.

<div align="center">

### [▶ Entre em Eclésia](https://eclesia-rpg.vercel.app)

</div>

## Controles

| Tecla | Ação | Tecla | Ação |
|---|---|---|---|
| `W A S D` | mover | `E` | interagir |
| `Shift` | correr | `I` | inventário |
| `Espaço` | esquivar | `M` | mapa |
| Clique | usar a habilidade escolhida | `F` | Fulmen Ruptor |
| Scroll ou `1`–`0` | escolher a habilidade | `H` | Bênção Suprema |
| `P` | pausa | `N` | som |
| `F5` ou `O` | salvar | `F2` | menu de cheats |

## Rode no seu computador

O jogo usa HTML5 Canvas e JavaScript puro, sem build e sem dependências. Os módulos ES precisam de um servidor HTTP.

```bash
git clone https://github.com/Elliton-Luis/eclesia-rpg
cd eclesia-rpg
npx serve .
```

Cada push na `main` publica o jogo na Vercel.

## Por dentro do código

| Pasta | O que tem |
|---|---|
| `js/game.js` | estado da partida e laço principal |
| `js/data/` | classes, monstros, regiões, baús, boatos e textos |
| `js/entities/` | jogador, monstros, projéteis e itens |
| `js/systems/` | combate, chefes, cristais, saves e som |
| `js/world/` | geração do mapa, colisão e nascimento de monstros |
| `js/sprites/` | todo o desenho, feito por código |
| `js/workers/` | desenho das imagens fora da linha principal |
| `js/ui/` | menus, painéis, diálogos e mapa |
| `tools/` | medição de desempenho ([resultados](docs/metricas/README.md)) |
