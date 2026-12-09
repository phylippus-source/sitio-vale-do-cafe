# LEIA-ME — Retomada em janela nova (Sítio Vale do Café)

Atualizado em 09/12/2026 (seções 4 e 5 e blocos finais; o resto é de 19/11). **Leia só este arquivo (≈ 5 min).** O resto fica no repositório e só se abre quando preciso. Histórico e detalhes longos: `plan/HISTORICO.md` (não leia inteiro; use `grep`).

## 1. Comece assim
1. Repositório no GitHub: `phylippus-source/sitio-vale-do-cafe` (branch `main`). Em janela nova: ferramenta `add_repo` (access push) e clone raso. **Não peça nem leia bundle `.bundle`**: o GitHub é a cópia.
2. `cd` na pasta; `npm ci --no-audit --no-fund`; `export NODE_PATH=$(npm root -g)`; `python3 -m venv ~/venv-sitio && ~/venv-sitio/bin/pip install -r tools/requirements-solver.txt`; `bash tools/verificar-retomada.sh`.
3. Memória do Mestre: ler `/areas/sitio-vale-do-cafe.md` (últimas linhas = estado).
4. A 1ª coisa de todo "segue": `python3 tools/tokens.py --linha` (% da janela de 5 h) e `bash tools/passo.sh --retomar`.

## 2. O Mestre e o tom
Phylippus, **"Mestre Philippe"**, carioca. Português do Brasil, **telegráfico, seco e BREVE** (mordomo animado: "meu senhor", "mil perdões"). Respostas curtas; lista só se pedir (7+ itens). **Escopo fechado**: ideia extra vira 1 linha, sem implementar. Decisão dele = marque com 🧩. Ele **escolhe olhando** (Prancha/Artifact). Trabalhe em **partes minúsculas**; cada uma termina em commit e **para** até ele dizer **"segue"**; antes do "segue" avise o **esforço** da próxima (Baixo/Médio/Alto; padrão Médio). Está no celular (Moto G52, Chrome).

## 3. Por que existem os três artefatos
- **Site 3D** (three.js, cel-shading isométrico): o produto final, a maquete interativa do sítio com Casa Grande, Engenho, Sisteminha, lavouras e **bunker subterrâneo**. Publicado e alimentado pelo código do repositório.
- **Pranchas do sítio** (Artifact): desenhos de **opções** do bunker e do lote com métricas (viagens, sombra, caminhos). Existem porque o Mestre decide **olhando**; nada do plano base é adotado sem o OK dele.
- **Arranjo do Lote** (Artifact interativo): o Mestre **arrasta os itens do lote** (grade de 5 m, ímã, girar 90°) e a régua mostra os erros na hora; depois o solver avalia e sugere correções mínimas. Existe porque ele quer pôr a mão na planta e comparar o arranjo **dele** com o do solver.
- **Regras do Lote** (Claude Doc): lista as 24 regras da régua e do solver com a origem (Mestre, fonte ou chute) para ele alterar o que quiser.

## 4. Estado atual (09/12/2026: B0 e Bloco E fechados)
- **B0 fechada** (B0-6f, 08/12): lote `S1 + J1 + C2` (7.990 m², 5 m do córrego, roda d'água); bunker **`fixa-60x30`** (1.800 m², +17%, piso −10 m, para 7 pessoas, **girado 90°** em `x0 −5, z0 −44`, ocupa `x −5..+25, z −44..+16`), escotilha E1. Detalhes: seção "Bunker 60×30 e Fechamento B0-6f" abaixo e `plan/bunker.json`, `plan/site.json`.
- **Bloco E (energia) fechado** (E1–E5): ver seções E3/E4 e "E5 fechada" abaixo; painéis `plan/E3-painel.md`, `E4-painel.md`, `E5-painel.md`. Salas `suporte` e `baterias` cabem na 60×30 sem reabrir o solver.
- **Pré-obra:** `plan/pre-obra-normas-geotecnia.md` (geotecnia, normas, CAR/FMP). Tudo `[E]` = estimativa, sem validação de técnico.
- **Bundle:** `dist/index.html` 665.766 B (08/12, THREE fora do gancho). Suíte completa OK, **exceto golden** (falha antiga: visão-geral 0,769%, casa-fachada 0,607%, engenho 0,791%).
- **Desatualizados em relação ao repositório:** o **modelo 3D** (ainda com bunker 40×35 e 21,6 kWp; etapas B1–B8), os Artifacts (Pranchas, Plano Mestre Doc, Arranjo do Lote) e o README só tem uma seção curta do plano. Republicar artifacts **só com permissão do Mestre**.
- Decisões ainda válidas: tudo livre no lote (18/11); regras-chute do lote desligadas, só regra de odor ligada; folga 0 m; córrego/bunker conforme `plan/site.json`.

## 5. Próximos passos (cada um = uma parte, espere o "segue")
1. **B1–B8:** levar o bunker 60×30 e a energia (telhados 22° norte, salas técnicas) ao modelo 3D; testes após cada parte; esforço Alto.
2. **C0–C3:** reduzir cores (281 → menos), mover cores soltas para `config/palette.js`, refino de código.
3. **D1–D2:** desempenho (meta 450 mil triângulos, 220 chamadas, 900 KB; hoje ~665 KB).
4. Opcionais, só com ordem: piloto de modelos 3D em código (`plan/IDEIA-modelos-3d.md`, Bloco B), crítico por imagem nas capturas, botão Exportar/Importar do Arranjo do Lote (F5), republicar artifacts.
5. Plano completo: `plan/PLANO-MESTRE.md` (30 KB, leia por trechos).

## 5.1 Links
Site 3D https://claude.ai/artifact/HBZQHcLHz1xEStUHcHQ5zN · Pranchas https://claude.ai/artifact/48PHoR5oMZmze8p1qathX4 · Arranjo do Lote https://claude.ai/artifact/1hoCR36qM9WbRw6ZXgVpeg · Plano Mestre (Doc) https://claude.ai/artifact/1VKGNp9HHzdxYZD51jeTES · Regras do Lote (Doc) https://claude.ai/artifact/WuZdzhdSYmUen8AwDSXDEN

## 6. Ritual de cada parte (resumo)
`TaskCreate` → trabalhar → `npx prettier --write` só nos arquivos tocados (**nunca** `plan/site.json`) → `npm run --silent test:fast` (≈ 80 s, deve ficar tudo OK e `layout: OK`) → `bash tools/passo.sh "título"` (1ª linha = carimbo do commit) → `git add -A && git commit` com trailers do `system-reminder` → `git push origin HEAD` → `TaskUpdate` → 1 linha na memória → relatório curtíssimo + esforço da próxima + "aguardo o segue". Teste falhou: **pare e reporte**.

## 7. Regras de ouro
Medidas terminam em 0 ou 5 (se der, aumente; senão reduza). Números em texto vêm da geometria, nunca digitados. Fora de escopo: dia/noite, clima, som. Hash da cena e imagens de referência não se regravam sem o Mestre ver. Medidas são flexíveis. Chute meu **nunca** vira regra escondida: tudo na lista do Doc de regras.

## 8. Armadilhas essenciais
- Convenção: **x+ = oeste, z+ = norte**; nos desenhos o leste fica à esquerda, norte embaixo. Item (x,z) = **canto**, não centro.
- Solver: `~/venv-sitio/bin/python -I`. Grave a saída na hora (multi-thread varia).
- Artifact: `read` uma vez antes de republicar; republicar o **mesmo arquivo** com `url`; ícone só na 1ª publicação; teste em celular com `node tools/teste-interativa-toque.cjs`. Páginas: `node tools/render-interativa.mjs` (gera `plan/interativa.html`), `node tools/render-boards.mjs` (pranchas).
- **Contador de tokens:** `logs/tokens-cota.txt` (100% = peso). Calibrações do Mestre divergem (2,05 M em 18/11 de madrugada, 0,43 M à tarde): **recalibre** (`--calibrar 90`, `--inicio HH:MM`) quando ele avisar; trate a % como piso após compactação.
- **Contexto:** não leia arquivos grandes inteiros (use `grep`, `offset`/`limit`); não cole saídas longas; evite resultados de pesquisa extensos; pense curto. Chat longo + pausa de 5 min refaz o cache e gasta a janela.

## E3 e E4 (24/11/2026)
Geração com redundância feita em partes A–F (`plan/E3-painel.md`, issue #1); rebanho aprovado em `src/data/bom.js` e série diária NASA POWER 2005–2024 salva em `plan/referencias/nasa-power-nuvens-vassouras.json`.
E4 armazenamento fechada (`plan/energia-armazenamento.json`, `plan/E4-painel.md`): `300 kWh` LFP externo + `150 kWh` OPzS no bunker + `8 m³` água (`464 kWh`); sala `10×10 m` mantida sem reabrir B0. Próxima: **E5 (gases)**.

## E5a (25/11/2026)
Lista de gases em plan/E5a-gases.md e plan/energia-gases.json. CO₂ limita o ar do bunker em ~7 dias. Bunker pode crescer +20±5% (medidas 0/5). (Feita; E5b e E5c fecharam em 08/12, ver abaixo; a E5a usou 150 kWh OPzS como nominais e foi corrigida para 300 kWh nominais.)

## B0-6a (25/11/2026)
`tools/pack-bunker.py --pegada 55x35 [--lado 2.5] --tempo 150 --saida X.json`: modo pegada FIXA (W×D na planta; com giro, W = extensão em z e D em x). Etapas: menor sobra, conforto, menor caminhada do monta-carga; trata o giro na escotilha; casa fora da pegada só aviso. Saídas em `plan/bunker-fixa/` (55x35 e 45x40, ambas 0 erros na régua com plano temporário; a régua oficial ainda não aceita pegada >50×40 nem cenário fixa-*). Próxima B0-6b: comparar e apresentar; B0-6c: régua do lote.

## Bunker 60×30 e Fechamento B0-6f (08/12/2026)
Mestre escolheu **60×30** (`fixa-60x30`, `1.800 m²`, +17%; `W=60` em `z`, `D=30` em `x` após giro 90°) e aprovou **1a** em **B0-6c** (`plan/bunker.json` em `x0 = −5, z0 = −44, giro = 1`, ocupa `x −5..+25, z −44..+16`). Em **B0-6e (08/12)** adotou **S1 + J1** + **E1** (`escada` `x 2,5..7, z −44..−40,5`; `baterias`/`suporte` `12×12 = 144 m²` cada; `montacarga` `x 17,5..21,5, z −14..−8` sob a Casa Grande). Em **B0-6f (08/12)** fechou as pendências pré-obra: aplicou **C2** (`corrego_dist = 5 m` nos 12 itens em `plan/site.json` e `plan/lote-opcoes.json`, `engenho` em `x 18..38` sem `encosta` mantendo roda d'água via bicame elevado de `5 m`, `jazida` em `x 18..38, z 16,5..41,5`), manteve trava de odor `20 m` (`39 m` reais, `NOP-INEA-46 Rev. 7` PPIM Desprezível) e consolidou em `plan/pre-obra-normas-geotecnia.md` o roteiro de restauro/documentação do engenho, alerta de FMP INCRA `2 ha`, TR geotécnico (`8` furos mistos + `2` piezômetros Casagrande) e premissas `[E]` da casca. Próxima etapa: **B1** (casca e circulação 3D).

## Medição de bytes (08/12/2026)
`node tools/medir-bundle.mjs [--top 40]` mede bytes por pasta/arquivo (rolldown, pré-minificador final). Achado: `src/main.js` expõe `THREE: THREE` no gancho `?debug`, o que impede o corte de código do three.js: bundle 728.932 B (gzip 196.988, brotli 161.717); sem esse gancho 648.171 B (gzip 175.030). Nosso código sozinho: 131.515 B (gzip 48.709). Correção ainda NÃO aplicada (os testes usam `window.THREE` via `__sitio`; precisa de flag de build só para o debug).

## E5 fechada (E5b + E5c, 08/12/2026)
Fechamento completo em `plan/energia-gases.json` e `plan/E5-painel.md` (suíte unitária em `tests/unit/energia.test.js`):
- **H₂ OPzS (EN IEC 62485-2:2018):** corrigida E5a de `150` p/ **`300 kWh` nominais** (`150.000 cell·Ah`): `41,1 m³/h` flutuação, `164,3 m³/h` boost (`82,1 m³/h` com AquaGen), `410,6 m³/h` falha C/20 → `2×200 m³/h` Ex (N+1) + intertravamento + proibido boost em modo selado QBRN.
- **Eletrólise H₂/O₂:** **APROVADA** externa (ISO 22734 / NFPA 2): `5,4 kg O₂/d` gera `0,68 kg H₂/d` (`6,08 L H₂O/d`, `35–37 kWh/d`); rack `12` cil `50 L @ 200 bar` (`8,78 kg`, `293 kWh` PCI) fora do bunker.
- **Biogás (`1,29 m³/d`) e Gasogênio:** 2 colunas PVC DN150 `Fe₂O₃` (`0,18–18,28 g H₂S/d`), bolsa `4–5 m³`, selo hidráulico + corta-chama. Gasogênio (`18–22% CO` = `167× IDLH`) só ao ar livre em depressão a `≥ 15–20 m` a sotavento.
- **LFP (`375 kWh` nominais):** `0,57–0,80 L/Ah` (`~40% H₂`), `20–200 mg/Wh HF` (`7,5–75 kg`); `1` módulo `10 kWh` já passa o LFL no abrigo de `28 m³` → NFPA 68 + 69 + 855 (`≥ 10–15 m` das construções/tomadas).
- **Depuração CO₂ e salas (`reabrir_solver_b0 = false`):** híbrido 4 leitos zeólita 13X (`0,4–0,8 kW`) + backup cal sodada (`20,42 kg/d`; `30 d = 612 kg`); ocupa `51–59 m²` em `suporte` (`90–150 m²`, `60×30 = 150 m²`) e `50 m²` em `baterias` (`90–150 m²`, `60×30 = 150 m²`). **Bloco E concluído.**


## THREE fora do gancho ?debug (08/12/2026)
Aplicada: `src/main.js` não expõe mais `THREE` em `__sitio` (e perdeu o import sem uso); `tests/harness.js` injeta `tests/three.min.js` só para a matemática do detector coplanar. `dist/index.html` 745.637 → 665.766 B (−79.871 B). Suíte completa: tudo OK exceto golden (visao-geral 0,769%, casa-fachada 0,607%, engenho 0,791%), com os mesmos números antes e depois da mudança (falha antiga, não causada por ela).

## B1 dividida (09/12/2026)
`plan/B1-partes.md`: B1a (dados 60×30, **feita**: `tools/gerar-bunker-3d.mjs` → `src/data/bunker-plan.js`, teste `tests/unit/bunker-plan.test.js`), B1b casca, B1c circulação, B1d ambientes, B1e 1ª pessoa e imagens. Cuidado: `plan/bunker.json` → `salas` é a planta ANTIGA 50×40; as salas válidas estão em `plan/bunker-opcoes.json` (opção `fixa-60x30`). Risco: depois da B1b o bunker novo fica fora do lugar sob a casa antiga até B5–B7 (decisão pendente do Mestre).

## B1b feita (09/12/2026)
Casca do bunker 60×30 (`src/world/bunker/shell.js`: laje a −10,2, piso −10, topo −7, paredes 0,6 m dentro da pegada). `BUNKER` = pegada x −5..25, z −44..16. O **interior antigo foi removido** (construtores em `rooms/`, `fixtures.js`, divisórias, corredor, escada, placas): o bunker está vazio até a B1c/B1d; código antigo no git (commit b7a423e ou anterior). Rótulos `u`, pontos de 1ª pessoa e limites usam as salas novas; memorial do bunker (BOM) com áreas novas (texto completo na B8). Hash e métricas regravados; **golden não regravado** (espera revisão do Mestre: corte-100 3,5%, fp-bunker-corredor 58%, fp-suite 61%). Incoerência temporária aceita: bunker fora do lugar sob a casa antiga até B5–B7.

## B1c + Casca Opção 4 (09/12/2026)
Decisão do Mestre: **Opção 4 máx arredondada para `1,00 m` crescendo para FORA**, mantendo **`60×30 m` (`1.800 m²`) internos livres** (`BUNKER_INNER`: `x −5..25, z −44..16`; `BUNKER`: `x −6..26, z −45..17`, `32×62 m`, `wall: 1.0`, laje de cobertura `1,0 m`). `validate.js` e `areas.test.js` validam ladrilhamento contra `BUNKER_INNER`. Criado `src/world/bunker/circulation.js` (`galeria`, `ramal`, poço `2×2` + escada de marinheiro até escotilha na superfície, `montacarga` e `saida2`). Triângulos `307.790 → 309.194`; `dist` `651.301 B`; `0` erros/avisos. Próxima: **B1d** (volumes das 23 salas). Alerta para o lote: borda norte externa `z = 17` avança `0,5 m` sob a `jazida` (`z = 16,5` em `plan/site.json`; empurrar `jazida.z` para `17,5` quando sincronizar o plano).

## B1d feita (09/12/2026)
Criados `src/data/bunker-doors.js` (topologia pura: 22 portas + passagem aberta `galeria↔ramal`, 23/23 salas conexas), `src/world/bunker/rooms.js` (pisos dos 18 ambientes com recuo 2 cm, divisórias internas deduplicadas/mescladas por eixo com offset 5 mm anti-coplanaridade, batentes e colliders `'u'`) e `tests/unit/bunker-rooms.test.js`. `coplanar` **OK** (0 novos conflitos); `test:fast` **TUDO OK** (`116,3 s`, 18/18 arquivos, 216/216 testes); `tris` `309.194 → 312.626`, `drawCalls` `162`, `dist` `654.720 B`. Hash e métricas regravados. Próxima: **B1e** (1ª pessoa na galeria, câmeras, setores e regravação de imagens do corte).

## B1 fechada (B1e) + GitHub Pages (09/12/2026)
Setores do bunker atualizados para `60×30` em `src/data/sectors.js`, 1ª pessoa validada com movimento/colisão real (`fpStep`) percorrendo toda a galeria até o Estar em `tests/fp.js`, e `golden/ref/` regravado após aprovação visual do Mestre. **Suíte completa (`node tests/run-all.js`) TUDO OK em `144,8 s`** (`18/18` unitários · `216/216` testes · `coplanar` OK · `golden` 6/6 `0.000%`). Workflow `.github/workflows/pages.yml` ativado para publicar `dist/index.html` automaticamente em `https://phylippus-source.github.io/sitio-vale-do-cafe/`. Próxima etapa: **B2** (ala privada do bunker; **Swarm** `share` Neon `medium` + Hydrogen `medium`, ou **Solo · Neon `medium`**).

## B2 fechada (09/12/2026)
Ala privada mobiliada via Swarm (`suite-mestre`, `suite-pais`, `quartos` em Hydrogen `medium` + `verifier` em Neon `medium`): `src/world/bunker/rooms/mestre.js`, `src/world/bunker/rooms/pais.js` e `src/world/bunker/rooms/quartos.js` (`irma`, `sobrinha` e `convidado` com beliche), integrados em `src/world/bunker/index.js`, sem hex solto e respeitando `bunker-plan.js` e `bunker-doors.js`. `tests/fp.js` ampliado e aprovado nos 5/5 quartos privados pela porta real; `coplanar` travado em `pairs: 1517` e `bunkerPairs: 20` (0 novos conflitos vs B1e); `golden/ref/` regravado (6/6 `0.000%`). **Suíte completa (`node tests/run-all.js`) TUDO OK em `158,9 s`** (`201` malhas · `322.442` tris · `166` drawCalls · `dist/index.html` `667.593 B`). Próxima etapa: **B3** (convivência e armazenagem — **Solo · Hydrogen `high`** ou **Neon `medium`**; decisão #3 padrão: grãos dentro da despensa).

## B3 fechada (09/12/2026)
Convivência e armazenagem concluídas: `src/world/bunker/rooms/convivencia.js` (`estar` com jantar 10 lugares, ilha, fogão de indução 4 bocas, lounge/TV e bar; `cinema` com telão, 2 fileiras escalonadas, sinuca e fliperamas; `enfermaria` com 2 leitos, biombo e emergência) e `src/world/bunker/rooms/armazenagem.js` (`despensa` 90d + 4 silos herméticos de grãos [Decisão #3], freezer/bancada e `adega`/queijaria com racks, 4 barris, mesa de degustação e estantes de queijos), integrados em `src/world/bunker/index.js`. `tests/fp.js` aprovado entrando pelas portas reais de B1/B2/B3; `coplanar` travado em `pairs: 1517` / `bunkerPairs: 20` (0 novos conflitos); `golden/ref/` regravado (6/6 `0.000%`). **Suíte completa (`node tests/run-all.js`) TUDO OK em `158,4 s`** (`201` malhas · `338.946` tris · `166` drawCalls · `dist/index.html` `676.064 B`). Próxima etapa: **B4** (técnico, produção e luz solar — **Swarm** Neon `high` orch + 3× Hydrogen `high` slaves).

## B4 fechada (09/12/2026)
Técnico, produção e luz solar concluídos via Swarm (`tecnicas`, `producao`, `luz-solar` em Hydrogen `high` + `verifier-b4` em Neon `high`): `src/world/bunker/rooms/tecnicas.js` (`suporte` depurador CO₂ zeólita 13X/sílica + QBRN 3 estágios + 13 cilindros O₂, `baterias` OPzS + 2 exaustores Ex N+1 + inversores/BMS, `agua` 4 cisternas + ETA/OR/UV, `datacenter` 6 tanques imersão óleo + 5 racks 4,2 PB), `src/world/bunker/rooms/producao.js` (`hidroponia` 6 racks em 3 níveis visíveis + LEDs, `labs` ISO 7, `limpa` ISO 5, `oficina` CNC/torno/eletrônica/CoreXY) e `src/world/bunker/rooms/luz-solar.js` + `src/data/bunker-solar.js` (8 tubos solares com heliostat em `y=0` até `estar` ×2, `mestre`, `pais`, `irma`, `sobrinha`, `convidado`, `hidroponia` + fibra óptica em `galeria`/`ramal`), integrados em `src/world/bunker/index.js`. `tests/fp.js` ampliado e aprovado nas `17/17` portas (B2/B3/B4); `coplanar` travado em `pairs: 1517` / `bunkerPairs: 20` (0 novos conflitos); `golden/ref/` regravado (`6/6` `0.000%`). **Suíte completa (`node tests/run-all.js`) TUDO OK em `172,7 s`** (`201` malhas · `394.462` tris · `166` drawCalls · `dist/index.html` `699.326 B`). **Bunker 60×30 100% concluído (B1–B4).**

## Decisão registrada: Ativos no Blender (low-poly objetivo + comparação A/B)
- O Mestre Philippe decidiu modelar parte dos móveis, veículos, animais, máquinas e flora no **Blender** mantendo foco **low-poly objetivo** (`.glb` com compressão Draco + `InstancedMesh` para clonados + Texture Atlas `≤ 2K` em WebP/KTX2 para telas e rótulos).
- **Critério de aceite:** após integrar os `.glb`, comparar lado a lado com a versão procedural atual (`394.462 tris` / `33,94 MB` VRAM / `166` draw calls / `699 KB` HTML) para avaliar **estética vs. peso real** no navegador de celular.

## Onde continuar (para qualquer agente — Gemini / Claude)
1. **Próxima etapa:** **B5 — Casa Grande e sobrado `25×20 m`** (`Solo · Neon medium` ou `Hydrogen high`, ou equivalente Sonnet).
2. **Escopo da B5:** alinhar a Casa Grande (`25×20 m`, varanda `25×5 m`, sobrado e colisões) à nova posição sobre o bunker `60×30 m` e resolver a divergência `texto 24×19` vs `modelo 26×20` (ver `plan/PLANO-MESTRE.md`).
3. **Na sequência:** **B6** (lotes de produção + `jazida.z` para `17.5`) → **B7** (zona de animais e cascata por gravidade) → **C0–C3** (limpeza e revisão) → **D** (entrega final).


