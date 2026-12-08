# Dossiê Pré-Obra — Normas RJ/CAR, Engenho Restaurado e Geotecnia −10 m (B0-6f)

Documento técnico de fechamento das pendências pré-obra da Etapa B0 (região-alvo do sítio: eixo **Vassouras / Paty do Alferes / Rio das Flores — RJ**, lote base `100×150 m = 15.000 m²`, arranjo adotado **S1 + J1 + C2** e bunker `60×30 E1` na cota `−10 m`). Consolida enquadramentos legais, critérios objetivos para compra da área e o Termo de Referência geotécnico que destravam a **Etapa B1** no modelo 3D.

---

## 1. Odor e Criação de Animais (Trava `20 m` Mantida)

- **Parâmetro do projeto:** mantida a trava `animais_longe_da_casa = 20 m` (origem técnica original: `IN nº 11/2025 IMA-SC`, distância mínima de depósito de dejetos/instalações suínas a habitação rural). No arranjo **S1 + C2**, a zona `animais` (`x −48…−33, z −24,5…−9,5`) fica a **`39,0 m`** da `casa` (`x 6…31, z −29,5…−4,5`) — **`19 m` acima do mínimo técnico**.
- **Enquadramento estadual (RJ):** pela **`NOP-INEA-46 Rev. 7`** (Resolução INEA nº 295/2024, Boletim de Serviço INEA nº 59 de 25/06/2024, vinculada ao Decreto RJ nº 46.890/2019 — SELCA):
  - Código `03.01.03` — Criação de caprinos e ovinos (`CE020`) e Código `03.01.04` — Criação de suínos (`CE021`), em pequena escala familiar/subsistência (rebanho do sítio: 10–12 cabras e 6 suínos), enquadram-se em **PPIM Desprezível** (Potencial Poluidor e Impacto Ambiental Desprezível), com dispensa de licenciamento ambiental estadual.
  - A dispensa estadual **não afasta** posturas municipais nem regras de direito de vizinhança (Art. 1.277 do Código Civil).
- **Municípios-alvo (Vale do Café — RJ):**
  - **Vassouras:** `LC nº 18/2001` (Código Sanitário), `Lei nº 2.831/2015` (Código de Posturas) e `Lei nº 3.484/2022` (art. 10 remete às normas estaduais/federais nos casos omissos); não há tabela rural numérica em metros para criação doméstica/familiar fora do perímetro urbano.
  - **Rio das Flores:** `LC nº 108` veda criação de animais de produção na área urbana/Sede, exigindo implantação em zona rural.
  - **Paty do Alferes:** não fixa cota única rural nos repositórios estaduais; conferir o zoneamento e o Código de Posturas diretamente com a matrícula antes da escritura.
- **Checklist antes de assinar escritura / iniciar obra:**
  1. Confirmar enquadramento da matrícula em **zona rural** no município escolhido.
  2. Verificar distância de habitações de vizinhos além da divisa leste (`x = −50`), onde a zona `animais` fica a `2 m` da cerca.
  3. Executar biodigestor enterrado fechado (`10×5 m` em cascata), compostagem coberta e cortina vegetal na borda leste/norte do curral.

---

## 2. Faixa do Córrego (`C2 = 5 m`), CAR, Código Florestal, Mata Atlântica e FMP INCRA (`2 ha`)

### 2.1 Cenário adotado C2 (`5 m` unificado) × histórico `4 m` (B0-6e)

Por decisão na B0-6f, **`corrego_dist` passou de `4 m` para `5 m` para todos os 12 itens** (eliminando a exceção `encosta: ["corrego"]` do `engenho`), alinhando toda a ocupação à mesma faixa mínima de `5 m` do bunker e à recomposição mínima do Art. 61-A § 1º da `Lei 12.651/2012`:

| Métrica do arranjo S1 + J1 | B0-6e (`4 m`, engenho encostado) | B0-6f (`C2 = 5 m`, todos os 12 itens) | Ganho / variação |
|---|---|---|---|
| Recuo mínimo ao córrego (`x1 = 43`) | `4,0 m` (`0 m` no engenho) | **`5,0 m`** (inclusive engenho) | Unificado com bunker (`5 m`) |
| Viagens diretas (menor é melhor) | `877` | **`847`** | `−30` (`−3,4%`) |
| Viagens pela rede de caminhos | `800` | **`740`** | `−60` (`−7,5%`) |
| Rede de caminhos / atalhos | `144 m` / `0` | `144 m` / `0` | Mantido |
| Maior bloco livre contínuo | `972 m²` (`54×18 m`) | **`990 m²` (`55×18 m`)** | `+18 m²` |
| Sombra quadras / núcleo (inverno 9h–15h) | `0,0 h` / `0,2 h` | `0,0 h` / `0,2 h` | Mantido |
| Distância animais–casa | `40 m` | **`39 m`** (mín. `20 m`) | Folga de `+19 m` |

### 2.2 Módulo Fiscal (MF) e Fração Mínima de Parcelamento (FMP `2 ha` INCRA)

| Município-alvo | Módulo Fiscal (INCRA / SNCR) | Enquadramento do sítio (`1,50 ha`) | Fração Mínima de Parcelamento (FMP) |
|---|---|---|---|
| Vassouras / RJ | `16 ha` | `0,094 MF` (`≤ 1 MF`) | **`2,0 ha` (`20.000 m²`)** |
| Paty do Alferes / RJ | `16 ha` | `0,094 MF` (`≤ 1 MF`) | **`2,0 ha` (`20.000 m²`)** |
| Rio das Flores / RJ | `22–24 ha` | `0,063–0,068 MF` (`≤ 1 MF`) | **`2,0 ha` (`20.000 m²`)** |

> [!WARNING]
> **Alerta fundiário crítico (`Lei 5.868/1972` art. 8º):** nos três municípios a **FMP do INCRA é `2,0 ha` (`20.000 m²`)**, maior que o lote geométrico de referência (`1,50 ha = 15.000 m²`). Não é possível desmembrar um imóvel rural novo abaixo de `2,0 ha` no Registro de Imóveis (RGI), salvo se: (a) a matrícula com `≥ 1,5 ha` **já existir** como área autônoma registrada antes do fracionamento; (b) o imóvel estiver em zona urbana/expansão urbana ou núcleo de chacreamento regularmente aprovado; ou (c) for adquirida gleba com **área total `≥ 2,0 ha`**.

### 2.3 Código Florestal × Mata Atlântica e Jurisprudência Vinculante

- **APP padrão (`Lei 12.651/2012` art. 4º I "a"):** faixa de **`30 m`** para cursos d'água naturais com menos de `10 m` de largura. No lote de `100×150 m`, APP cheia de `30 m` subtrairia `4.500 m²` (`x 13…43`), inviabilizando a implantação de `100 m` de largura sem ampliação de testada.
- **Área rural consolidada pré-22/07/2008 até `1 MF` (`Lei 12.651/2012`):**
  - **Art. 61-A § 1º:** para imóveis rurais com até **`1 MF`** com área consolidada em APP antes de `22/07/2008`, exige-se recomposição de faixa marginal mínima de **`5 m`** (exatamente a cota **C2** adotada neste projeto).
  - **Art. 61-B inciso I:** limita o somatório de recomposição em APP ao teto de **`10%` da área total do imóvel** para propriedades até `2 MF` (em `15.000 m²`, teto de `1.500 m²` = `10 m` médios ao longo de `150 m`).
  - **Art. 61-A §§ 11 e 12:** proíbe conversão de novas áreas nativas (§ 11), mas autoriza a manutenção de residências, benfeitorias e infraestrutura rural consolidadas até `22/07/2008` (§ 12).
- **Prevalência da Lei da Mata Atlântica (`Lei 11.428/2006` art. 5º):** pela decisão definitiva do **STF na `ADI 6.446/DF`** (trânsito em julgado `03/08/2023`) e pelo **STJ no `AgInt na SLS 2950`** (`12/08/2024`), onde existir remanescente de vegetação nativa de Mata Atlântica (mesmo secundária média/avançada), a lei especial prevalece sobre o Art. 61-A do Código Florestal — não se consolida supressão sobre fragmento florestal nativo.
- **Uso privado de lazer × atividade rural/histórica (STJ 2026):** os julgados recentes **`AgInt no AREsp 3041045`** e **`AgInt no AREsp 2749205`** vedaram novas residências/casas de veraneio estritamente privadas em APP; em sentido oposto, o **`AgInt no AREsp 2902559`** (2026) admitiu manutenção de edificação rural/gastronômica histórica consolidada (1956) em imóvel `< 1 MF`, desde que executada a recomposição ciliar cabível.

### 2.4 Critério objetivo de aquisição da gleba

Para blindar o arranjo `S1 + J1 + C2` contra embargo ambiental ou bloqueio cartorial, a compra deve satisfazer **uma** das duas condições:
1. **Cenário A (lote compacto `~1,5 ha`, `100×150 m`):** matrícula rural autônoma pré-existente (ou chacreamento regularizado) + histórico comprovado de **área rural consolidada pré-22/07/2008** até a faixa de **`5 m`** sem remanescente nativo de Mata Atlântica entre `5 m` e `30 m`.
2. **Cenário B (gleba blindada `≥ 2,0 ha`, ex. `≥ 130×150 m`):** atende integralmente a **FMP (`2,0 ha`)** e reserva uma faixa de **`30 m` de APP intocada** a oeste do córrego mantendo `100×150 m` úteis livres para o arranjo `S1 + J1 + C2` sem nenhuma dependência de consolidação.

---

## 3. Engenho Antigo Restaurado e Roda d'Água no Cenário C2

### 3.1 Solução hidráulica mantendo a roda d'água como atração (`x = 38`)

Com o recuo **C2**, o corpo do `engenho` (`20×10 m`) ocupa `x 18…38, z 4,5…14,5`, deixando a parede oeste (`x = 38`) a **`5,0 m`** da margem do córrego (`x1 = 43`). A roda d'água *overshot* (`Ø 3,80 m`, largura típica `0,80–1,00 m`) permanece montada na fachada oeste voltada para o córrego e alimentada por uma das duas opções hidráulicas:

- **Opção H1 — Derivação natural por gravidade (bicame elevado de `5 m` + canal de fuga):**
  - Tomada de água a montante no córrego por pequena soleira/caixa de areia, condução por **bicame elevado de madeira/aço galvanizado de `5,0 m`** até o topo da roda em `x = 38`, e retorno de **100% da vazão** por canal de fuga calha-revestida até o córrego (uso **não consuntivo**).
  - **Enquadramento em APP:** captação e condução de água e infraestrutura de baixo impacto ambiental previstas na **`Lei 12.651/2012` Art. 3º X alínea "e"**, **Art. 8º** e **Art. 9º**; para imóvel `≤ 4 MF`, aplica-se procedimento por **declaração simples** no órgão ambiental competente (**Art. 52**).
  - **Outorga / Uso Insignificante (RJ):** protocolo na **`NOP-INEA-40`** (`Resolução INEA nº 174/2019` — Certidão Ambiental de Uso Insignificante). Como referência de corte histórico em normativas estaduais (ex.: Res. INEA nº 63/2012 revogada pela 174/2019), vazões muito baixas (ordem de `0,4 L/s` / `34.560 L/d`) recebem certidão simplificada; se a roda d'água exigir vazão contínua superior ao teto de uso insignificante (típico `5–15 L/s` em *overshot*), protocolar **Outorga de Direito de Uso Não Consuntivo** no INEA (sem cobrança por consumo, apenas passagem hidráulica com restituição integral).
- **Opção H2 — Circuito fechado solar / água de chuva (recomendada em estiagem ou restrição de tomada):**
  - Cisterna enterrada junto ao engenho + motobomba alimentada por arranjo fotovoltaico local elevando água ao bicame suspenso no próprio lote (`x ≤ 38`), com queda na roda e retorno integral ao reservatório.
  - **Zero intervenção na faixa de `5 m`**, **dispensa outorga e certidão de uso insignificante** (captação de água pluvial e reuso em circuito fechado são isentos perante a `NOP-INEA-40` e `NOP-INEA-38` / Res. INEA nº 172/2019) e garante operação cenográfica contínua o ano inteiro.

### 3.2 Roteiro documental para registrar/regularizar engenho antigo restaurado

Caso o imóvel adquirido possua ruína, alicerce ou prédio histórico de engenho em faixa próxima ao córrego e se deseje restaurá-lo juridicamente blindado:

1. **Prova material de anterioridade pré-22/07/2008 (`Lei 12.651/2012` Art. 61-A § 12 e Art. 68 § único):**
   - Reunir imagens de satélite/aerofotogrametria datadas de `2003–2008` (Google Earth histórico, IBGE, DRM-RJ/INEA), certidão de inteiro teor da matrícula (RGI) com menção às benfeitorias originais, CCIR/ITR antigos, plantas de inventário rural ou notas de reforma históricas.
2. **Vínculo patrimonial, cultural e de turismo rural (blindagem contra STJ `AREsp 3041045`):**
   - Protocolar consulta de registro/identificação no **Inventário de Bens Culturais do INEPAC-RJ** (que já cataloga conjuntos rurais e engenhos históricos em Vassouras e Rio das Flores), no **IPHAN** (se aplicável ao ciclo do café) e na **Secretaria Municipal de Cultura e Turismo**.
   - Caracterizar formalmente o conjunto restaurado como **equipamento de memória rural / produção artesanal / turismo rural**, e não residência recreativa privada isolada — alinhamento direto ao precedente **STJ `AgInt no AREsp 2902559` (2026)**.
3. **Levantamento *as built* e laudo técnico de restauro (`ART` CREA / `RRT` CAU):**
   - Levantamento planialtimétrico georreferenciado da ruína, laudo fotográfico de estabilidade/patologias e projeto executivo de restauro **mantendo rigorosamente a projeção existente** (sem ampliação de área construída dentro da faixa ciliar; se for construção nova ou relocada, implantar na cota recuada **C2 = `5 m`**).
4. **Cadastro Ambiental Rural (`CAR / SICAR-RJ`) + `PRA`:**
   - Demarcar a faixa ciliar de `5 m` (Art. 61-A § 1º), declarar a benfeitoria rural consolidada pré-2008 (§ 12) ou o novo prédio fora dos `5 m`, vincular o projeto de recomposição ciliar com espécies nativas da Mata Atlântica ao longo do córrego e, se adotar a Opção H1, anexar declaração de baixo impacto (**Art. 52** + **Art. 3º X "e"**).
5. **Regularização hídrica no INEA-RJ (`NOP-INEA-40` / `NOP-INEA-38`):**
   - Solicitar **Certidão Ambiental de Uso Insignificante** ou **Outorga Não Consuntiva** (`NOP-INEA-40`, Res. INEA nº 174/2019) para derivação superficial em H1, ou juntar memorial descritivo de **circuito fechado pluvial/reuso** em H2. (Se houver poço tubular auxiliar no sítio, enquadrar na **`NOP-INEA-38`**, Res. INEA nº 172/2019: limite de `5.000 L/d` padrão ou `28.800 L/d` para uso agrícola rural).

---

## 4. Geotecnia na Cota `−10 m`, Termo de Referência (TR) e Premissas `[E]` para B1

### 4.1 Geologia regional e risco hidrostático do bunker (`60×30 m`)

- **Contexto geológico (CPRM / DRM-RJ):** o eixo Vassouras–Rio das Flores insere-se na **Faixa Ribeira** (domínio *Klippe* Paraíba do Sul), com manto típico de solo residual maduro silto-argiloso sobre saprólito micáceo (xisto/gnáissico alterado) e embasamento em **gnaisse/migmatito fraturado** com foliação inclinada.
- **Risco crítico na escavação bruta (`−11,0 m`):** com pegada em `x −5…+25` (`18,0 m` da margem oeste do córrego em `x1 = 43`, acima do mínimo de `5 m`) e fundo próximo à soleira aluvial, a base da escavação tende a interceptar o nível d'água freático (NA) sazonal ou topo rochoso irregular antes dos `−11 m`.
- **Subpressão (empuxo de Arquimedes):** sobre a pegada de `1.800 m²`, cada metro de coluna d'água acima da face inferior do radier gera:

$$F_{\text{sub}} = \gamma_w \cdot h \cdot A = 10\text{ kPa/m} \times 1.800\text{ m}^2 = 1.800\text{ tf/m}$$

Para `3 m` de carga piezométrica na estação chuvosa, a força de flutuação atinge **`5.400 tf`**, superando o peso próprio apenas da laje de fundo (`0,60 m × 1.800 m² × 2,5 tf/m³ = 2.700 tf`) se não houver rebaixamento/drenagem permanente, tirantes em rocha ou peso de aterro compatível.

### 4.2 Termo de Referência (TR) mínimo de investigação geotécnica antes da obra

| Item do TR | Norma / Critério técnico | Especificação mínima para o bunker (`1.800 m²`, cota `−10 m`) |
|---|---|---|
| Quantidade e malha de furos | **`ABNT NBR 8036`** (item 4.1.1.2) | Mínimo **`8` furos** distribuídos na pegada (`x −5…+25, z −44…+16`), incluindo borda oeste voltada ao córrego (`x ≈ 25`) e canto noroeste perto da jazida |
| Profundidade e rocha | **`ABNT NBR 8036`** (item 4.1.2.8) | **`16–20 m`** por furo (sempre medindo além da cota de fundo `-11 m`), total **`~144 m`** perfurados, sendo **`≥ 5,0 m` de sondagem rotativa** em rocha sã/pouco alterada quando houver impenetrável ao SPT |
| Ensaios de penetração e NA | **`ABNT NBR 6484:2020`** | SPT metro a metro até impenetrável + registro rigoroso de **NA imediato e após 24 h** |
| Monitoramento piezométrico | Instrumentação sazonal | **`2` piezômetros tipo Casagrande** (1 a oeste voltado ao córrego em `x ≈ 25`, 1 a leste em `x ≈ −5`) com leituras na estação chuvosa (**novembro a março**) |
| Permeabilidade e taludes | **`ABNT NBR 11682`** / **`NBR 6122`** | Ensaios **Lefranc** (solo/saprólito) e **Lugeon** (rocha fraturada) para dimensionar drenagem/impermeabilização, contenção perimetral temporária e eventual atirantamento |

### 4.3 Estimativa de custo da campanha em BRL (RJ / CEP 23075-020 → Vale do Café)

Referência base: **EMOP-RJ 2025** (itens `01.002.0011` — perfuração em rocha alterada `R$ 152–219/m`; sondagem rotativa em rocha sã `R$ 396/m`) e cotações de mercado RJ 2026 com mobilização regional e ART inclusas:

- **Campanha preliminar apenas SPT (solo até impenetrável, `~144 m`):** `R$ 14.000 – R$ 22.000` (desbloqueia leitura inicial de perfil e NA).
- **Campanha executiva completa — Mista (SPT + `~40 m` rotativa em rocha + `2` piezômetros Casagrande + ensaios + laudo com ART, recomendada):** **`R$ 28.000 – R$ 48.000`**.

### 4.4 Premissas paramétricas `[E]` da casca para destravar a Etapa B1 no modelo 3D

Até a emissão do laudo geotécnico real no terreno escolhido, o modelo 3D da **Etapa B1** adota a seguinte envoltória estrutural paramétrica `[E]` (todos os parâmetros centralizados em dados para ajuste imediato pós-sondagem):

| Parâmetro da casca (`60×30 E1`, `1.800 m²`) | Cota / Dimensão `[E]` | Observação de engenharia |
|---|---|---|
| Piso acabado interno | `−10,00 m` | Cota do plano B0 |
| Pé-direito livre interno | `3,00 m` | Teto acabado em `−7,00 m` |
| Radier armado + colchão drenante | `0,60 m` + `0,40 m` | Cota máxima de escavação bruta `−11,00 m` (brita + drenos + manta/waterstop) |
| Paredes perimetrais de contenção | `0,50 m` | Concreto armado impermeável (`fck ≥ 35–40 MPa` com cristalizante) |
| Laje de cobertura | `0,60 m` | Topo bruto da laje em `−6,40 m` → **`6,40 m` de sobrecarga de terra** até `y = 0` |
| Drenagem de fundo | Poço *sump* + bombas N+1 | Alocado junto à borda técnica (`suporte`/`agua`) para esgotamento de infiltração residual |
