# Métricas do jogo

O script `tools/medir.mjs` gera cada arquivo JSON desta pasta. Ele abre o jogo em 1920×1080 no Edge sem janela.
Ele mede 60 quadros em cada uma das 18 regiões.

Compare apenas medições feitas no mesmo computador. Estas são de um computador com vídeo Intel UHD.

```bash
node tools/medir.mjs docs/metricas/<etapa>.json
```

## Etapa 1: organização e desempenho

| Métrica | Antes | Depois | Mudança |
|---|---:|---:|---:|
| Quadros por segundo (média) | 16,5 | 98,1 | +495% |
| Tempo de quadro (mediana, ms) | 64,3 | 11,2 | -83% |
| Tempo de quadro (p95, ms) | 83,9 | 28 | -67% |
| Lógica por quadro (ms) | 2,9 | 2,1 | -28% |
| Código de desenho por quadro (ms) | 32,6 | 2 | -94% |
| Desenhos por quadro | 9.333,3 | 432,1 | -95% |
| Carga da página (ms, servidor local) | 1.116 | 1.211 | +9% |
| Requisições na carga | 46 | 82 | +78% |
| Tamanho da carga (kB, sem compressão) | 601 | 594 | -1% |
| Memória do JavaScript (MB) | 7,4 | 5,2 | -30% |
| Memória das imagens do cenário (MB) | 0 | 25,6 | — |
| Arquivos JavaScript | 43 | 79 | +84% |
| Linhas de JavaScript | 13.352 | 13.518 | +1% |
| Arquivos com mais de 500 linhas | 8 | 4 | -50% |
| Pior região (quadros por segundo) | 10 | 59,9 | +499% |
| Maior arquivo (linhas) | 2.382 | 628 | -74% |

### Por região

| Região | Quadros por segundo antes | Quadros por segundo depois | Desenhos antes | Desenhos depois |
|---|---:|---:|---:|---:|
| Vila de Pedra | 20 | 59,9 | 8.880 | 373 |
| Prado Sereno | 20 | 114,9 | 8.793 | 405 |
| Campos de Trigo | 17,2 | 111,1 | 12.402 | 408 |
| Floresta dos Goblins | 12 | 119 | 9.732 | 260 |
| Bosque dos Lobos | 12 | 119 | 9.450 | 370 |
| Campo do Norte | 20 | 119 | 7.831 | 394 |
| Bosque Sagrado | 10,9 | 109,9 | 10.177 | 404 |
| Pântano Sombrio | 13,4 | 59,9 | 9.158 | 1.422 |
| Ruínas de Aurelia | 17,1 | 119 | 9.996 | 397 |
| Cemitério dos Esquecidos | 20 | 119 | 8.630 | 247 |
| Colinas Rochosas | 10 | 61 | 10.008 | 484 |
| Templo Ruinoso | 13,3 | 119 | 10.294 | 251 |
| Várzea Sul | 20 | 119 | 7.615 | 246 |
| Catacumbas | 20 | 114,9 | 8.385 | 296 |
| Gruta do Execra | 17,2 | 60,2 | 8.789 | 550 |
| Cova do Demônio | 20 | 59,9 | 7.480 | 758 |
| Forte do General | 13,4 | 61,3 | 11.591 | 290 |
| Torre Perdida | 20 | 119 | 8.788 | 222 |

### Conteúdo

| Item | Quantidade |
|---|---:|
| Classes | 10 |
| Tipos de monstro | 40 |
| Chefes (incluídos nos monstros) | 6 |
| Regiões | 18 |
| Bênçãos e itens de bênção | 11 |
| Relíquias | 7 |
| Habilidades extras | 6 |

## Etapa 2: redesenho e Web Workers

A medição está em `02-redesenho.json`. Ela é anterior à separação das masmorras e usa as mesmas 18 regiões da Etapa 1.

| Métrica | Etapa 1 | Etapa 2 |
|---|---:|---:|
| Quadros por segundo (média) | 98,1 | 94,5 |
| Tempo de quadro (mediana, ms) | 11,2 | 13,1 |
| Tempo de quadro (p95, ms) | 28 | 29,9 |
| Lógica por quadro (ms) | 2,1 | 0,9 |
| Código de desenho por quadro (ms) | 2 | 1,9 |
| Desenhos por quadro | 432,1 | 86,4 |
| Pior região (quadros por segundo) | 59,9 | 39,7 |
| Requisições na carga | 82 | 131 |
| Tamanho da carga (kB, sem compressão) | 594 | 813 |
| Arquivos JavaScript | 79 | 114 |
| Linhas de JavaScript | 13.518 | 13.867 |

A pior região é a Vila de Pedra. O script mede a vila primeiro, durante a carga dos desenhos.
