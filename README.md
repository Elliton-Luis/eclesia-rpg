# Eclésia

RPG de ação 2D, medieval e sombrio, que roda no navegador. Cristais malignos brotaram da terra, e de cada um nasceu um chefe. Derrote os chefes para fechar os cristais.

**Jogue agora: https://eclesia-rpg.vercel.app**

![Luta contra o Arcano Devorador na Torre Perdida](docs/imagens/arcano.webp)

| | |
|---|---|
| ![Vila de Pedra](docs/imagens/vila.webp) | ![Luta contra Krol na floresta](docs/imagens/krol.webp) |
| ![Mapa de papel](docs/imagens/mapa.webp) | ![Aba Aparência do inventário](docs/imagens/aparencia.webp) |

## O jogo

- **10 classes em 3 castas:** Clero, Templários e Magos. Cada classe tem arma e habilidades próprias. Melhorias e chefes derrotados liberam as outras classes.
- **6 chefes:** cada um deixa um item que muda o visual e os poderes do herói. Abra o cristal de novo, e o chefe volta 50% mais forte.
- **Mundo aberto:** 14 regiões, 5 masmorras, 40 tipos de criatura e 41 baús.
- **Boatos e mapa:** o mapa começa quase em branco. As conversas com o povo desenham o resto.
- **Coleção permanente:** 12 tesouros e 10 skins, que ficam com você entre as jornadas.
- **3 jornadas salvas** no próprio navegador.

![Escolha de classe](docs/imagens/menu.webp)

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

## Como rodar

O jogo usa HTML5 Canvas e JavaScript puro, sem build e sem dependências. Os módulos ES precisam de um servidor HTTP.

```bash
git clone https://github.com/Elliton-Luis/eclesia-rpg
cd eclesia-rpg
npx serve .
```

Cada push na `main` publica o jogo na Vercel.

## Código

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
