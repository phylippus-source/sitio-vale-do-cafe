# B1 — Bunker: casca, cotas e circulação, dividida em partes (09/12/2026)

Regra: uma parte por "segue", commit e comentário na issue #1 ao fim de cada uma. Esforço Alto.
Fonte das medidas: opção escolhida `fixa-60x30` em `plan/bunker-opcoes.json` (o campo `salas` de `plan/bunker.json` ainda traz a planta antiga 50×40; não usar).

| Parte           | O que faz                                                                                                                                                                                                                                        | Visual muda? | Testes                                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ | ----------------------------------------------- |
| **B1a** (feita) | `tools/gerar-bunker-3d.mjs` gera `src/data/bunker-plan.js` (23 salas em coordenadas do mundo + envelope) e teste `tests/unit/bunker-plan.test.js` (sem sobreposição, tudo no envelope, áreas ±0,5 m², escada e monta-carga onde o Mestre adotou) | não          | unitário                                        |
| **B1b** (feita) | Casca: escavação, laje de piso a −10 m, topo a −7 m, paredes externas, corte (cutaway) e cotas no envelope novo; substitui `BUNKER` e `BUNKER_INNER`                                                                                             | sim          | rápida, hash, imagens do corte                  |
| **B1c** (feita) | Casca Opção 4 (`1,0 m` crescendo para fora: `32×62 m` externos, `30×60 m` internos livres) + circulação (`src/world/bunker/circulation.js`): galeria `4,5 m`, ramal, poço `2×2` + escada de marinheiro até a escotilha na superfície, monta-carga e saída 2 | sim          | rápida + layout; escada chega à superfície      |
| **B1d**         | Ambientes como volumes com parede, porta e piso, sem mobília (os 14 construtores antigos saem; a mobília volta em B2–B4)                                                                                                                         | sim          | rápida + layout                                 |
| **B1e**         | 1ª pessoa percorre a galeria (`ROOMS`, colisão, câmeras, setores), imagens do corte regravadas, metas de desempenho mantidas                                                                                                                     | sim          | completa; hash e golden regravados após revisão |

## Decisões adotadas pelo Mestre (09/12/2026)

- **Casca Opção 4 máx arredondada para `1,00 m` crescendo para FORA:** mantém **`60 × 30 m` (`1.800 m²`) internos livres** (`BUNKER_INNER`: `x −5..25, z −44..16`) e expande a casca externa (`BUNKER`: `x −6..26, z −45..17`, `32 × 62 m = 1.984 m²`), com laje de cobertura `1,0 m`. (Nota para o lote na B6: a face norte externa `z = 17` avança `0,5 m` sob a `jazida` em `z = 16,5`, facilmente resolvida deslocando `jazida.z` para `17,5`).
- Os eixos são os do plano e do modelo: x+ = oeste, z+ = norte.

## Risco já visto

O modelo 3D ainda tem a Casa Grande, o Engenho e o terreno no arranjo antigo (casa em x −12..14, z −68..−41). O plano novo põe a casa em x 6..31, z −29,5..−4,5. Por decisão do Mestre (09/12), mantemos o desalinhamento temporário até B5–B7.
