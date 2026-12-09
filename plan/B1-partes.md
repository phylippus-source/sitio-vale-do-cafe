# B1 — Bunker: casca, cotas e circulação, dividida em partes (09/12/2026)

Regra: uma parte por "segue", commit e comentário na issue #1 ao fim de cada uma. Esforço Alto.
Fonte das medidas: opção escolhida `fixa-60x30` em `plan/bunker-opcoes.json` (o campo `salas` de `plan/bunker.json` ainda traz a planta antiga 50×40; não usar).

| Parte           | O que faz                                                                                                                                                                                                                                        | Visual muda? | Testes                                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ | ----------------------------------------------- |
| **B1a** (feita) | `tools/gerar-bunker-3d.mjs` gera `src/data/bunker-plan.js` (23 salas em coordenadas do mundo + envelope) e teste `tests/unit/bunker-plan.test.js` (sem sobreposição, tudo no envelope, áreas ±0,5 m², escada e monta-carga onde o Mestre adotou) | não          | unitário                                        |
| **B1b**         | Casca: escavação, laje de piso a −10 m, topo a −7 m, paredes externas, corte (cutaway) e cotas no envelope novo; substitui `BUNKER` e `BUNKER_INNER`                                                                                             | sim          | rápida, hash, imagens do corte                  |
| **B1c**         | Circulação: galeria 4,5 m, ramal, escada de marinheiro com poço 2×2 e escotilha na superfície, monta-carga e saída 2                                                                                                                             | sim          | rápida + layout; escada chega à superfície      |
| **B1d**         | Ambientes como volumes com parede, porta e piso, sem mobília (os 14 construtores antigos saem; a mobília volta em B2–B4)                                                                                                                         | sim          | rápida + layout                                 |
| **B1e**         | 1ª pessoa percorre a galeria (`ROOMS`, colisão, câmeras, setores), imagens do corte regravadas, metas de desempenho mantidas                                                                                                                     | sim          | completa; hash e golden regravados após revisão |

## Decisões que adoto como padrão (chutes, o Mestre pode mudar)

- A pegada 60×30 é a **cota externa**; a parede externa de 0,6 m come para dentro dos ambientes de borda (a folga de 0,5 m da silvicultura no lote não permite crescer para fora).
- Os eixos são os do plano e do modelo: x+ = oeste, z+ = norte.

## Risco já visto

O modelo 3D ainda tem a Casa Grande, o Engenho e o terreno no arranjo antigo (casa em x −12..14, z −68..−41). O plano novo põe a casa em x 6..31, z −29,5..−4,5. Depois da B1b o bunker novo ficará **fora do lugar** sob a casa antiga até as etapas B5–B7. Opções: (1) aceitar a incoerência temporária; (2) mover a casa e o engenho do modelo já na B1b.
