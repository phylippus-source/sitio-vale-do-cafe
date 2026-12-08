# Painel E5 — Gases, Depuração de CO₂ e Volumes Técnicos (08/12/2026)

Base técnica: `plan/energia-gases.json`, `plan/E5a-gases.md` (registro inicial), `plan/energia-armazenamento.json` (E4), `plan/energia-recursos.json` (E2/E3), `plan/bunker.json` e `plan/bunker-fixa/{45x40,55x35,60x30}.json`. Bunker dimensionado para **7 pessoas**.

> **Correção de E5a:** E5a calculou a corrente máxima de falha OPzS (`C/20`) sobre os `150 kWh` **úteis** (`n·I = 3.750 A·cél`). Pela **EN IEC 62485-2:2018**, o gaseamento depende da capacidade **nominal `C10`** (`300 kWh` a `DoD 50%` = `150.000 cell·Ah` a `2 V/cél`), dobrando a corrente de falha para **`n·I = 7.500 A·cél`**.

---

## 1. Ventilação de H₂ das OPzS (`300 kWh` nominais — EN IEC 62485-2:2018)

Fórmula normativa: $Q = 0,05 \times n \times I_{\text{gas}} \times C_{10} \times 10^{-3}\ \text{m}^3/\text{h}$ (diluição $v = 24$ para $4\%$ LIE, $q = 0,42\ \text{L/Ah}$, fator de segurança $s = 5$ → teto de **$0,8\%$ vol H₂**; fator térmico a $25\ ^\circ\text{C} = 1,095$). Para OPzS ventilado ($\text{Sb} < 3\%$), $I_{\text{gas}} = 5\ \text{mA/Ah}$ em flutuação e $20\ \text{mA/Ah}$ em *boost*.

| Regime (`150.000 cell·Ah`) | $I_{\text{gas}}$ | H₂ gerado ($25\ ^\circ\text{C}$) | Vazão $Q$ ($0\ ^\circ\text{C}$) | Vazão $Q$ ($25\ ^\circ\text{C}$) | Observação operacional |
|---|---:|---:|---:|---:|---|
| Flutuação ($2,23\ \text{V/cél}$) | `5 mA/Ah` | `0,35 m³/h` | `37,50 m³/h` | **`41,06 m³/h`** | Com plugues recombinadores catalíticos (*AquaGen*, $f_g=0,5$): ~`20,5 m³/h` |
| Carga *boost* / equalização | `20 mA/Ah` | `1,38 m³/h` | `150,00 m³/h` | **`164,25 m³/h`** | Sem recombinador (`164 m³/h`); com *AquaGen* ($f_g=0,5$): **`82,13 m³/h`** |
| Falha de carregador (`C/20`) | `50 mA/Ah` | **`3,45 m³/h`** | `375,00 m³/h` | **`410,6 m³/h`** | Teto `1%` vol exige `344,9 m³/h`; teto IEC ($s=5$, `0,8%`) exige `410,6 m³/h` |

- **Exaustão adotada (sala `baterias`):** **2× exaustores Ex (N+1) de `200 m³/h`** (`200 m³/h` em *boost* normal; `400 m³/h` juntos em falha/emergência), captação no ponto mais alto do teto com duto direto à superfície e entrada de ar baixa na parede oposta.
- **Intertravamentos:** pressostato/fluxostato no duto corta carga *boost* se falhar a exaustão; detector de H₂ com alarme a **`0,4%` (`10%` LIE)** e corte total a **`1,0%` (`25%` LIE)**.
- **Regra em modo selado (QBRN):** proibir carga *boost*/equalização durante isolamento hermético; operar só em descarga ou flutuação `≤ 2,23 V/cél` com plugues *AquaGen*.

---

## 2. Hidrogênio por Eletrólise (**APROVADO — sempre EXTERNO**)

Decisão do Mestre (`08/12/2026`): **entra no projeto**, acoplado à geração de O₂ para o bunker (`5,4 kg/dia` = `168,75 mol/dia` = `3,78 Nm³/dia` CNTP / `4,05 m³/dia` a `20 °C`) e usando excedente dos `200 kWp` fotovoltaicos.

| Parâmetro (PEM / Alcalino, `50–55 kWh/kg H₂`) | Valor | Referência / Impacto |
|---|---:|---|
| **H₂ coproduzido** (para `5,4 kg O₂/dia`) | **`0,680 kg/dia`** (`7,56 Nm³/dia`) | Estequiometria $2\text{H}_2\text{O} \rightarrow 2\text{H}_2 + \text{O}_2$ |
| **Água deionizada consumida** | **`6,08 L/dia`** (`547 L` em `90 d`) | Apenas `2,5%` da reserva do bunker (`22 m³`) |
| **Consumo elétrico** | **`35,4–37,4 kWh/dia`** | `~6 kW` durante `6 h` de sol (ou `~1,55 kW` contínuo), NREL 70380 (`~63%` PCI) |
| **Cilindro padrão `50 L @ 200 bar`** ($Z=1,13$) | **`0,732 kg H₂`** (`8,14 Nm³`) | **`24,4 kWh` PCI** por cilindro |
| **Rack de `12` cilindros** (`~1,5 m²` externos) | **`8,78 kg H₂`** (**`293 kWh` PCI**) | `~146 kWh` elét. (célula combustível `50%`) ou `~82 kWh` elét. (motor `28%`) |

- **Normas e localização (`ISO 22734` / `NFPA 2` / `ISO 15916`):** abrigo aberto externo (`~10–15 m²`, fora do bunker), afastado `≥ 6–10 m` de edificações, tomadas de ar e abrigo LFP. **Proibido estocar H₂ pressurizado no subsolo.**
- **Barreiras obrigatórias:** ventilação natural ascendente em cobertura inclinada, alívio vertical alto, corta-chama seco, purga com N₂, sensores cruzados de pureza (H₂ em O₂ / O₂ em H₂) contra ruptura de membrana e detector de H₂ (`0,4%` / `1,0%`).
- **Efeito no O₂ do bunker:** reduz o banco interno de O₂ na sala `suporte` de **`37` cilindros** (`90 d`) para **`13` cilindros** (`buffer` de `30 d` sem energia), mantendo-se opcional o estoque completo de `37`.

---

## 3. Biogás (`1,29 m³/dia`) e CO de Gasogênio (Externos)

### 3.1 Biogás (zona de animais externa — `25 m²` dentro dos `225 m²`)
- **Geração aprovada (E3-B):** **`1,29 m³/dia`** (`0,84` suínos + `0,45` caprinos), `~60%` CH₄, `20–30%` CO₂, `PCI = 6,0 kWh/m³` (`5,81 kWh` térm/dia ou `2,17 kWh` elét/dia).
- **Carga de $\text{H}_2\text{S}$ (a `20 °C`):** `0,18 g/dia` (`100 ppm`, `0,07 kg/ano`), **`3,66 g/dia` típico (`2.000 ppm`, `1,33 kg/ano`)** e **`18,28 g/dia` pior caso (`10.000 ppm`, `6,67 kg/ano`)**. (NIOSH IDLH $\text{H}_2\text{S} = 100\ \text{ppm}$).
- **Filtro desulfurizador:** **2 colunas em série (*lead-lag*) PVC DN 150 mm × `1,0 m`** (`~17,7 L`, `4–5 kg/coluna` de $\text{Fe}_2\text{O}_3$ em pellets ou palha de aço oxidada com maravalha). Capacidade de projeto conservadora `100–150 g H₂S/kg` (literatura SARE/Kilby `~212 g H₂S/kg`) = **`400–750 g H₂S/coluna`** → autonomia **`109–205 dias`** a `2.000 ppm` (`22–41 d` a `10.000 ppm`), regenerável `1–2×` ao ar livre (`-33%`/ciclo). Polimento opcional em carvão ativado impregnado (`KI/KOH`) para `< 10 ppm` em motogerador.
- **Acessórios obrigatórios:** sifão/dreno de condensado, selo hidráulico + alívio `10–20 mbar`, corta-chama e bolsa/gasômetro de `4–5 m³` (`3–4 dias`) sombreada.

### 3.2 Gasogênio de biomassa (eucalipto + bambu — uso emergencial ao ar livre)
- **Composição *downdraft* (FAO 72 / IISc SAE 2005):** **`18–22%` CO**, `15–20%` H₂, `1–3%` CH₄, `10–15%` CO₂, `45–50%` N₂; `PCI = 4,5–5,4 MJ/Nm³` (`1,25–1,50 kWh/Nm³`), rendimento `~2,2–2,5 Nm³/kg` biomassa seca (`15–20%` umidade).
- **Toxicidade crítica do CO:** gás pobre contém **`~200.000 ppm` de CO (`167×` NIOSH IDLH de `1.200 ppm`; REL `35 ppm`; teto `200 ppm`)**.
- **Limpeza para motor e operação:** ciclone + resfriador + filtro de biomassa + filtro fino para atingir `< 50 mg/Nm³` poeira (ideal `< 5`), `< 500 mg/Nm³` alcatrão e `< 50 mg/Nm³` ácidos (*derating* `-20 a -30%` Otto; `-15 a -20%` Diesel *dual-fuel*). Operar **100% ao ar livre** sob telheiro (`10–15 m²`) em **depressão**, afastado **`≥ 15–20 m`** a sotavento de tomadas do bunker/Casa Grande, com *flare* de partida, detector CO (`35/200 ppm`) e caixa selada para condensado ácido/fenóis.

---

## 4. Gases de Falha Térmica LFP (`375 kWh` nominais — Dados Abertos)

Base experimental aberta (MDPI *Batteries* 2025; Golubkov 2014; Larsson et al., *Sci. Rep.* 2017 PMC5577247) para Banco A (`300 kWh` úteis / **`375 kWh` nominais**, `4 racks × 93,75 kWh`, célula `3,2 V`):
- **Volume liberado (100% SoC, aquecimento externo):** **`0,57–0,80 L/Ah`** = **`0,178–0,250 m³/kWh`** (sobrecarga `0,11–0,68 L/Ah`; penetração `0,3–0,5 L/Ah`).
- **Composição típica (100% SoC):** **`35–50%` H₂**, `15–30%` CO₂, `5–15%` CO, `10–25%` hidrocarbonetos/solventes → `LFL ≈ 6–8%` vol.
- **Ácido fluorídrico ($\text{HF}$):** **`20–200 mg/Wh`** + $\text{POF}_3$ `15–22 mg/Wh` (NIOSH IDLH $\text{HF} = 30\ \text{ppm} \approx 25\ \text{mg/m}^3$). Água em névoa eleva pico de HF em `+35%`; usar resfriamento externo à distância para conter propagação.

| Escala da falha (Banco A `375 kWh`) | Volume de gás inflamável | Massa de $\text{HF}$ | Fração no abrigo `28 m³` livres |
|---|---:|---:|---:|
| **1 módulo (`10 kWh`)** | `1,78–2,50 m³` | `0,20–2,00 kg` | **`6,4–8,9%` vol** (já atinge LFL e supera **`3×` o teto `25%` LFL** NFPA 69) |
| **1 rack (`93,75 kWh`)** | `16,70–23,44 m³` | `1,88–18,75 kg` | `60–84%` do volume livre (exige alívio imediato NFPA 68) |
| **Banco total (`375 kWh`)** | `66,80–93,75 m³` | `7,50–75,00 kg` | `2,4–3,3×` volume do abrigo |

- **Pacote obrigatório (`NFPA 855 / 68 / 69`):** abrigo externo `5×3×2,6 m` (`15 m²`), detecção precoce *off-gas* + abertura de contator DC, exaustão de emergência **NFPA 69** (`≥ 300–600 m³/h`), painéis/teto de alívio de deflagração **NFPA 68** (`P_stat ≤ 0,05–0,10 bar`) e afastamento **NFPA 855** (`≥ 0,9 m` entre racks ou divisória corta-fogo; mínimo `≥ 3 m`, **adotado no sítio `≥ 10–15 m`** da Casa Grande e tomadas de ar do bunker).

---

## 5. Depurador de CO₂, Exaustão e Balanço das Salas Técnicas (E5c)

Carga metabólica (`7 pessoas`, NASA OCHMO-TB-002): **`2,45 m³/dia` CO₂** (`102,08 L/h` = `4,81 kg/dia` CNTP / `4,48 kg/dia` a `20 °C`). Teto NASA = `3 mmHg` (`3.900 ppm`); sem depuração atinge o teto em **`6,6 d`** (`48×32×3`), **`7,8 d`** (`45×40×3` e **`60×30×3` escolhida**) ou **`8,3 d`** (`55×35×3`).

- **Modos de ventilação do bunker:**
  1. **Normal filtrado (`250–350 m³/h`, duto `Ø 160–200 mm`):** tomada moinho → G4/MERV13 → HEPA H14 → carvão ativado → CO₂ equilíbrio **`~760–830 ppm`**.
  2. **QBRN sobrepressão (`50–70 m³/h`, `+30 a +50 Pa`):** CO₂ equilíbrio **`1.878–2.462 ppm`** sem gastar absorvente químico.
  3. **Hermético em recirculação:** vazão mínima no depurador (`η_passe = 80%`) = `51,0 m³/h` (`2.500 ppm`) a `63,8 m³/h` (`2.000 ppm`) → soprador adotado **`80–120 m³/h` (`40–100 W`)**.
- **Arquitetura híbrida de depuração:**
  - **Primário regenerativo (4 leitos zeólita 13X + sílica gel TSA/VSA):** leitos de `25–40 kg` (`40–60 L/leito`), **`0,4–0,8 kW`** contínuos (cabe no `1,0 kW` de `suporte-ar` em E1), dessorção antirretorno para a superfície.
  - ***Backup* passivo em cal sodada (*Sofnolime 797*, adotado `120 L CO₂/kg`, `0,90 kg/L`):** **`20,42 kg/dia`** → `7 d = 143 kg` (`8` tambores de 20 kg); **`30 d = 612 kg`** (`0,68 m³`, `31` tambores, `~2 m²`, **recomendado**); `90 d = 1.838 kg` (`2,04 m³`, `92` tambores, `~5 m²`).

### Balanço de Área Física nas Salas do Bunker (`reabrir_solver_b0_por_e5 = false`)

| Sala | Ocupação E4 + E5 detalhada | Total ocupado | Nominal (`10×10`) | `45×40` | `55×35` | **`60×30` (escolhida)** | Veredito |
|---|---|---:|---:|---:|---:|---:|---|
| **`suporte`** | UTA HEPA/carvão (`12`) + depurador zeólita/cal (`8`) + estoque cal `30 d` (`2`; `90 d` = `5`) + O₂ `30 d` (`3`; `90 d` = `8`) + concentrador/desumid. (`8`) + quadros/circulação (`18`) | **`51 m²`** (máx. sem eletrólise: **`59 m²`**) | `100 m²` | `90 m²` | `106,25 m²` | **`150 m²`** | **Cabe em todas** (folga `91–99 m²` na `60×30`) |
| **`baterias`** | Banco B OPzS (`32`) + prateleira seca (`10`) + plenum/duto Ex/exaustores (`4`) + contenção ácida/lava-olhos (`4`) | **`50 m²`** | `100 m²` | `90 m²` | `131,25 m²` | **`150 m²`** | **Cabe em todas** (folga `100 m²` na `60×30`) |

- **Abrigos externos no lote (todos fora do bunker):** LFP (`15 m²`), módulo eletrólise + rack H₂ (`15 m²`), biogás (`25 m²` dentro da zona de animais) e telheiro de gasogênio (`15 m²`).

---

## 6. Fontes e Premissas

- **EN IEC 62485-2:2018 / IEC 62485-2:2010** (`2018-04-09`, consulta `2026-12-08`, conf. **A**); **Manual HOPPECKE Vented / AquaGen** (`2023-01`, consulta `2026-12-08`, conf. **A**).
- **NREL/NLR 70380** (`2017-11-08`, consulta `2026-12-08`, conf. **A**); **ISO 22734 / NFPA 2 / ISO 15916** (consulta `2026-12-08`, conf. **A**).
- **Embrapa SDoc1961 / Cap. IV + SARE Kilby** (`2016/2018`, consultas `2026-11-25` e `2026-12-08`, conf. **B**).
- **FAO Forestry Paper 72 + Sridhar/IISc SAE 2005 + NIOSH IDLH CDC** (consulta `2026-12-08`, conf. **A**).
- **MDPI Batteries 11(7):267** (`2025-07-16`) + **Golubkov 2014** + **Larsson et al., *Sci. Rep.* PMC5577247** (`2017-08-30`) + **NFPA 855/68/69** (consulta `2026-12-08`, conf. **A**).
- **NASA OCHMO-TB-002 Rev A** (`2023-04-20`, consulta `2026-11-25`, conf. **A**); **NASA NTRS 20180006342** (`2017-07-12`, conf. **A**); **Sofnolime 797 + NIOSH 18-098** (consulta `2026-12-08`, conf. **A**).
- **Premissas `[E]`:** $Z_{\text{H}_2} = 1,13$ (`200 bar`), capacidade útil cal sodada `120 L/kg` (`0,90 kg/L`), `η_passe = 80%` no depurador, volume livre do abrigo LFP `28 m³`.
