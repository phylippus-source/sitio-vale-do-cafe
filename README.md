# Sítio Vale do Café — Interactive 3D Diorama

**[English](#english)** | **[Português (BR)](#portugues-br)**

---

<a id="english"></a>

## English

Interactive 3D architectural and engineering diorama built with **Three.js** (`0.128.0`) modeling a 1.5-hectare (`100 × 150 m`, `1 unit = 1 meter`) self-sustainable homestead and underground technical complex located in Vale do Café, Rio de Janeiro, Brazil.

### Overview & Visual Architecture

- **Real-Scale World (`1 unit = 1 m`)**: Centered on a `100 × 150 m` lot (`x+ = west`, `z+ = north`) with geological soil strata, east-side stream, road network, surface buildings, agroecological systems, and a `1,400 m²` (`40 × 35 m`) single-level underground bunker (`floor at -8.7 m`).
- **Cel-Shaded Rendering & Merged Batches**: Uses 3-band `MeshToonMaterial` with `DataTexture` nearest-neighbor gradients, custom GLSL inverted-hull `ShaderMaterial` (`hullMat`) outlines, and deterministic `Batch` geometry merging to keep draw calls low.
- **Deterministic Build Order**: Imports in `src/main.js` and room builders in `src/world/bunker/index.js` follow a fixed order so the seeded PRNG (`src/core/random.js`) and geometry batches produce a reproducible scene hash.
- **Adaptive Quality**: `autoQ` monitors frame times and automatically drops pixel ratio (`1.0`) and hides outline hulls if frame rate falls below ~22 fps.

### 3D Elements Modeled

#### Surface (`surface`)
- **Casa Grande**: 2-story 19th-century imperial manor (`porão alto` stone base, marble front staircase, cast-iron porch balcony, 4-pitched tiled roof). Ground floor includes hall with staircase, chapel, office, living room, dining room, service kitchen, catastrophe pantry, and 2 collective bathrooms; upper floor includes 6 suites and an intimate room.
- **Engenho 1850 & Technical Yard**: Stone mill/workshop (`22 × 10 m`) with 80 cm stone walls, 18 m transmission shaft, bandsaw, granite grain mill, 3-roller sugarcane mill, double-piston pump, forge, lathe, milling machine, TIG/MIG welder, 30 t press, electronics bench, hidden 4.5 t platform elevator, and 48 rooftop PV panels (`21.6 kWp`). Adjacent `18 × 19 m` concrete yard with skid-steer, mini-excavator, electric tool carts, van, motorcycle, pallets, and rotating amber beacons.
- **Hydro, Wind & Gravitational Storage**: Animated overshot waterwheel in the east stream (with foam strips and water-splash particles), 14 m lattice/stone windmill with rotating 8-blade rotor and bunker air intake, and a 35 m gravitational battery rail (`12 t` concrete block).
- **Embrapa Sisteminha Core**: Two `10 m³` round concrete fish tanks with biofilters, `120 m²` reuse pond with swimming low-poly fish, 5 drip-irrigated vegetable beds, chicken coop, 3-bay composter, 8 worm-composting beds, and orchard.
- **Agroecology, Livestock & Extraction**: Four `500 m²` crop-rotation plots (`Q1–Q4`), `12 × 10 m` arched polycarbonate greenhouse with mushroom room and living pharmacy, `300 m²` animal pen with animated low-poly pigs, goats, and hens connected to a `15 m³` Canadian tubular biodigester, `728 m²` bamboo grove, eucalyptus/cedrinho forestry, 6-hive apiary, and refractory clay pit with solar brick kiln.

#### Underground Bunker (`under`, `-8.7 m`)
Single `40 × 35 m` reinforced-concrete level parameterized by `roomRect()` across 14 room modules:
- **Private Wing**: Master Cyberpunk Suite (`116 m²` with cocoon bed + mosquito dome, 3-monitor dev station, holographic table, lounge, arcade), Parents' Suite (`75 m²`), Sister's, Niece's, and Guest bedrooms.
- **Living & Utility Wing**: Living/dining/kitchen (`199 m²`), 90-day pantry, Cinema & games room, Hydroponics (`12` racks with purple LEDs), and Maker workshop (CNC, 3D printers, lathe).
- **Technical Wing**: Immersion Datacenter Aura (6 dielectric oil tanks, blinking LED groups), ISO 7 Laboratories, ISO 5 Clean Room, Life Support & 4 Thermal Sand/Salt Batteries (`320 kWh` at `550 °C`).

### Interactive Controls

- **27 Camera Sectors (`SECTORS`)**: Quick focus presets via side panel or bottom chip bar (`Corte geral`, `Subsolo`, `Casa Grande`, `Casa por dentro`, `Engenho 1850`, `Engenho por dentro`, `Pátio técnico`, `Painéis solares`, `Roda d’água`, `Lago de reúso`, `Núcleo Sisteminha`, `Estrada e porteira`, `Criação animal`, `Biodigestor`, `Quadras de rotação`, `Estufa & farmácia`, `Moinho de vento`, `Bambuzal`, `Silvicultura`, `Apiário`, `Bateria gravitacional`, `Jazida de argila`, `Datacenter Aura`, `Laboratórios`, `Sala limpa`, `Habitação do bunker`, `Baterias térmicas`).
- **Orbit, Pan & Zoom**: 1-pointer drag to orbit, scroll wheel or 2-finger pinch to zoom (`0.55×–8×`), 2-finger drag to pan, `↑ Subir` / `↓ Descer` vertical pan buttons, `Centralizar` reset, and live North compass.
- **Cutaway / X-Ray (`Abertura do corte`, `0%–100%`)**: Lifts the Casa Grande roof/upper floor and Engenho roof, scales down walls, and fades the bunker cap and Casa base meshes to expose interiors and underground rooms.
- **Simulation & Environment**:
  - **World speed** (`0%–500%`) controlling waterwheel, windmill, stream foam/splashes, fish, animals, beacons, and datacenter LEDs.
  - **Solar position** (`Padrão` or `6:00–19:00` computed for latitude `-22.4°`) and **Season** (`Inverno`, `Equinócio`, `Verão`).
  - **Water tint** (`Cristal`, `Lagoa`, `Sinestesia`).
- **Floating 3D Labels (`62` items)**: Clickable callouts with SVG leader lines, overlap-avoidance layout, zoom/interior/viewport filtering, and toggle button (`Legendas: on/off`).
- **First-Person Mode (`1ª Pessoa (Orbwalk)`)**:
  - Analog virtual joystick + drag to look around, or desktop keyboard (`WASD` / Arrow keys, `Shift` to sprint, `Esc` to exit).
  - Eye height toggle (`Em pé` `1.7 m` / `Sentado` `1.1 m`) and 5 instant spawn points (`Térreo (casa)`, `2º andar (casa)`, `Bunker (corredor)`, `Suíte cyberpunk`, `Porteira`).
  - AABB wall/boundary collision, smooth staircase elevation interpolation between ground and upper floors, live room + area HUD, and interior door plaques.
- **Drawers**:
  - **BOM & Master Inventory (`Lista BOM`)**: 25 technical specification chapters (`src/data/bom.js`).
  - **Aura OS v5.55 (`Aura OS`)**: Local telemetry panel with 4 audit queries (`Rede & OpSec`, `Energia térmica`, `Refúgio`, `Escala 4x3`).

### Engineering Plan (in progress)

> **The 3D model above still shows the old state** (bunker `40 × 35 m`, `21.6 kWp`, thermal batteries). The plan below is being worked out in `plan/` and will reach the model in stages B1–B8. All figures are estimates, not validated by a technician or a geotechnical report.

- **Bunker**: designed for at most `7` people, indefinitely. Plan `48 × 32 m` (rotated 90° on the lot), floor at `-10 m`. Studying a `+20 ± 5%` larger footprint with dimensions ending in 0 or 5: `55 × 35 m` vs `45 × 40 m`, using the fixed-footprint solver (`tools/pack-bunker.py --pegada 55x35`).
- **Energy** (stages E1–E4 done, E5 gases in progress): loads of `444 kWh/day` electric + `141 kWh/day` thermal; single-pitch 22° north roofs (~`208 kWp`); storage of `300 kWh` LFP outside + `150 kWh` OPzS lead-acid in the bunker + `8 m³` hot water; 3 days of autonomy.
- **Air**: CO₂ from 7 people limits the bunker air to about 7 days without scrubbing, so a CO₂ scrubber is required (stage E5).
- **Livestock**: 8 Saanen dairy goats, 6 pigs and 55 birds, feeding 10 residents of the Casa Grande.
- **Where to read**: `plan/PLANO-MESTRE.md`, `LEIA-ME-RETOMADA.md` and issue #1.

### Tech Stack

- **3D & Frontend**: Vanilla JavaScript (ES Modules), Three.js `0.128.0`, HTML5, CSS3 (`styles/`), SVG leader overlay.
- **Bundler**: Vite `8.3.6` + `vite-plugin-singlefile` `2.3.4` (outputs self-contained `dist/index.html` with no external CDN for Three.js).
- **Testing & Quality**: Vitest `5.1.0` (unit tests), Playwright `1.63.0` + `pixelmatch` + `pngjs` (smoke, interaction, first-person, coplanar detector, deterministic scene hash, 6 golden visual regression screenshots), ESLint `10.14.0`, Prettier `3.9.10`.

### Repository Structure

```text
sitio-vale-do-cafe/
├── index.html              # App shell (no inline JS/CSS)
├── styles/                 # Modular CSS (tokens, base, hud, panel, drawer, firstperson)
├── src/
│   ├── main.js             # Deterministic module assembly & ?debug hooks
│   ├── app/                # DOM helpers, shared state, animation loop & adaptive quality
│   ├── config/             # Color palette (K, PAL) and world dimensions
│   ├── core/               # Batch geometry merger, seeded PRNG, materials, WebGL renderer
│   ├── data/               # Pure tables (sectors, labels, rooms, fpspots, bom, aura, terrain) & validate.js
│   ├── ui/                 # Camera, orbit, controls, drawers, firstperson, hud, labels, lists
│   └── world/              # 3D builders: terrain, sisteminha, flora, engenho, casa/, bunker/rooms/, etc.
├── dist/                   # Pre-built production single-file bundle (dist/index.html)
├── dist-debug/             # Unminified bundle with ?debug test hooks
├── tests/                  # Unit tests (tests/unit/) and Playwright E2E/visual suites
├── golden/                 # Scene hash, metrics, coplanar baselines & 6 reference PNGs
├── plan/                   # Engineering specs, energy/layout JSONs, interactive 2D lot/bunker boards
├── tools/                  # AST refactoring scripts, layout/energy/bunker solvers (Node & Python)
└── legacy/                 # Original monolithic v13 HTML snapshot
```

### Running Locally

#### Option 1: Open the pre-built bundle directly
`dist/index.html` is a self-contained Vite single-file build committed in the repository. Serve the repo root with any static HTTP server (or open `dist/index.html` in a WebGL-capable browser):

```powershell
npx vite preview
```

#### Option 2: Development server & build
Requires **Node.js** (with npm):

```powershell
npm install
npx vite
```

Build production (`dist/index.html`) or debug (`dist-debug/index.html`) bundles:

```powershell
npm run build
npm run build:debug
```

#### Tests & Verification
- **Unit tests (Vitest)**: `npm run test:unit`
- **Lint & formatting**: `npm run lint` and `npm run format:check`
- **AST naming check**: `npm run check:names`
- **Browser suites** (requires global Playwright `1.63.0` + Chromium):
  - Fast suite (lint, format, unit, build, scenehash, metrics, fp, smoke, interact): `npm run test:fast`
  - Full suite (adds coplanar & 6 golden screenshots): `npm test`

> Add `?debug` to the URL when running `dist-debug/index.html` or the dev server to expose `window.__sitio` inspection hooks.

### License

[MIT](LICENSE)

---

<a id="portugues-br"></a>

## Português (BR)

Diorama 3D interativo de arquitetura e engenharia desenvolvido com **Three.js** (`0.128.0`), modelando um sítio autossuficiente de 1,5 hectare (`100 × 150 m`, `1 unidade = 1 metro`) com complexo técnico subterrâneo no Vale do Café, RJ.

### Visão Geral e Arquitetura Visual

- **Escala Real (`1 unidade = 1 m`)**: Gleba de `100 × 150 m` (`x+ = oeste`, `z+ = norte`) com estratos de solo, córrego a leste, estrada de cascalho, edificações de superfície, sistemas agroecológicos e um bunker em nível único de `1.400 m²` (`40 × 35 m`, piso a `-8,7 m`).
- **Cel-Shading e Lotes de Geometria**: Utiliza `MeshToonMaterial` com `DataTexture` de 3 faixas, contornos em GLSL via `ShaderMaterial` de casco invertido (`hullMat`) e mesclagem determinística de geometrias pela classe `Batch` para reduzir chamadas de desenho.
- **Ordem Determinística de Montagem**: A ordem de imports em `src/main.js` e de construção dos cômodos em `src/world/bunker/index.js` define a sequência do gerador pseudoaleatório com semente (`src/core/random.js`) e garante hash reprodutível da cena.
- **Qualidade Adaptativa**: A função `autoQ` monitora o tempo de quadro e reduz automaticamente a razão de pixels (`1.0`) e oculta contornos caso o desempenho caia abaixo de ~22 fps.

### Elementos 3D Modelados

#### Superfície (`surface`)
- **Casa Grande**: Sobrado imperial de 2 pavimentos sobre porão alto de pedra, com escadaria de mármore, varanda com gradil de ferro fundido e telhado de 4 águas. O térreo conta com hall e escada, capela, escritório, salas de visitas e jantar, cozinha de serviço, despensa de catástrofe e 2 banheiros coletivos; o sobrado possui 6 suítes e sala íntima.
- **Engenho 1850 e Pátio Técnico**: Engenho de pedra (`22 × 10 m`) com paredes de 80 cm, eixo de transmissão de 18 m, serra de fita, moenda de granito, engenho de cana de 3 rolos, bomba de pistão duplo, forja, torno, fresadora, solda TIG/MIG, prensa de 30 t, bancada de eletrônica, elevador oculto de 4,5 t e 48 painéis solares no telhado (`21,6 kWp`). Pátio de concreto adjacente (`18 × 19 m`) com minicarregadeira, miniescavadeira, carrinhos elétricos de ferramentas, van, moto, paletes e giroflex animados.
- **Hidráulica, Eólica e Armazenamento Gravitacional**: Roda d’água overshot animada no córrego (com espuma e respingos em partículas), moinho de vento de 14 m com rotor de 8 pás e tomada de ar do bunker, além de trilho de bateria gravitacional de 35 m (bloco de `12 t`).
- **Núcleo Sisteminha Embrapa**: Dois tanques redondos de `10 m³` com biofiltros, lago de reúso de `120 m²` com peixes animados em baixo-poli, 5 canteiros de horta irrigados por gotejamento, galinheiro, composteira de 3 baias, minhocário de 8 canteiros e pomar.
- **Agroecologia, Zootecnia e Extração**: Quatro quadras de rotação de `500 m²` (`Q1–Q4`), estufa arqueada de `12 × 10 m` com sala de cogumelos e farmácia viva, curral de `300 m²` com porcos, cabras e galinhas animados ligado a biodigestor tubular canadense de `15 m³`, bambuzal de `728 m²`, silvicultura (eucalipto/cedrinho), apiário com 6 colmeias e jazida de argila refratária com forno solar.

#### Subsolo / Bunker (`under`, `-8,7 m`)
Nível único de `40 × 35 m` em concreto armado parametrizado via `roomRect()` em 14 módulos de cômodos:
- **Ala Privada**: Suíte cyberpunk do Mestre (`116 m²` com cama-casulo e mosquiteiro em cúpula, estação dev de 3 telas, mesa holográfica, lounge e fliperama), Suíte dos pais (`75 m²`), quartos da irmã, sobrinha e convidado.
- **Ala de Convivência e Apoio**: Estar, jantar e cozinha (`199 m²`), despensa para 90 dias, sala de cinema e jogos, hidroponia (`12` prateleiras com LED roxo) e oficina maker (CNC, impressoras 3D, torno).
- **Ala Técnica**: Datacenter imerso Aura (6 tanques de óleo dielétrico e grupos de LEDs piscantes), Laboratórios ISO 7, Sala limpa ISO 5, Suporte de vida e 4 Baterias Térmicas de areia e sais (`320 kWh` a `550 °C`).

### Controles Interativos

- **27 Setores Navegáveis (`SECTORS`)**: Foco instantâneo pelo painel lateral ou barra inferior de atalhos (`Corte geral`, `Subsolo`, `Casa Grande`, `Casa por dentro`, `Engenho 1850`, `Engenho por dentro`, `Pátio técnico`, `Painéis solares`, `Roda d’água`, `Lago de reúso`, `Núcleo Sisteminha`, `Estrada e porteira`, `Criação animal`, `Biodigestor`, `Quadras de rotação`, `Estufa & farmácia`, `Moinho de vento`, `Bambuzal`, `Silvicultura`, `Apiário`, `Bateria gravitacional`, `Jazida de argila`, `Datacenter Aura`, `Laboratórios`, `Sala limpa`, `Habitação do bunker`, `Baterias térmicas`).
- **Órbita, Pan e Zoom**: Arraste com 1 ponteiro para girar, roda do mouse ou pinça para zoom (`0,55×–8×`), arraste com 2 dedos para mover, botões `↑ Subir` / `↓ Descer`, `Centralizar` e bússola dinâmica indicando o Norte.
- **Abertura do Corte / Raios-X (`0%–100%`)**: Eleva os telhados e o 2º pavimento, reduz a altura das paredes e torna translúcidos o tampo do bunker e a base da Casa Grande para expor os interiores e o subsolo.
- **Simulação e Ambiente**:
  - **Velocidade do mundo** (`0%–500%`) controlando roda d’água, moinho, espuma/respingos, peixes, animais, giroflex e LEDs.
  - **Sol · hora do dia** (`Padrão` ou `6:00–19:00` calculado para latitude `-22,4°`) e **Estação** (`Inverno`, `Equinócio`, `Verão`).
  - **Cor da água** (`Cristal`, `Lagoa`, `Sinestesia`).
- **Legendas 3D Flutuantes (`62` itens)**: Rótulos clicáveis com linhas-guia SVG, algoritmo anticolisão, filtro por zoom/interior/tela e botão `Legendas: on/off`.
- **Modo 1ª Pessoa (`1ª Pessoa (Orbwalk)`)**:
  - Joystick analógico virtual + arraste para olhar ao redor, ou teclado no desktop (`WASD` / setas, `Shift` para correr, `Esc` para sair).
  - Altura da câmera (`Em pé` `1,7 m` / `Sentado` `1,1 m`) e 5 pontos de entrada (`Térreo (casa)`, `2º andar (casa)`, `Bunker (corredor)`, `Suíte cyberpunk`, `Porteira`).
  - Colisão AABB em paredes e limites, interpolação contínua na escadaria da Casa Grande, HUD dinâmico com nome e área do cômodo atual e placas internas nas portas.
- **Gavetas**:
  - **Lista BOM (`BOM e inventário mestre`)**: 25 capítulos do memorial técnico (`src/data/bom.js`).
  - **Aura OS v5.55 (`Aura OS`)**: Painel de telemetria local com 4 consultas (`Rede & OpSec`, `Energia térmica`, `Refúgio`, `Escala 4x3`).

### Plano de Engenharia (em andamento)

> **O modelo 3D acima ainda mostra o estado antigo** (bunker de `40 × 35 m`, `21,6 kWp`, baterias térmicas). O plano abaixo está sendo feito em `plan/` e chega ao modelo nas etapas B1–B8. Todos os números são estimativas, sem validação de técnico nem laudo geotécnico.

- **Bunker**: projetado para no máximo `7` pessoas, por tempo indefinido. Plano `48 × 32 m` (girado 90° no lote), piso a `-10 m`. Em estudo uma pegada `+20 ± 5%` maior, com medidas terminando em 0 ou 5: `55 × 35 m` contra `45 × 40 m`, com o solver de pegada fixa (`tools/pack-bunker.py --pegada 55x35`).
- **Energia** (etapas E1–E4 feitas, E5 gases em andamento): cargas de `444 kWh/dia` elétricos + `141 kWh/dia` térmicos; telhados de uma água a 22° norte (~`208 kWp`); armazenamento de `300 kWh` LFP externo + `150 kWh` chumbo-ácido OPzS no bunker + `8 m³` de água quente; 3 dias de autonomia.
- **Ar**: o CO₂ de 7 pessoas limita o ar do bunker em cerca de 7 dias sem depuração, então é preciso depurador de CO₂ (etapa E5).
- **Rebanho**: 8 cabras Saanen leiteiras, 6 suínos e 55 aves, para os 10 moradores da Casa Grande.
- **Onde ler**: `plan/PLANO-MESTRE.md`, `LEIA-ME-RETOMADA.md` e a issue #1.

### Stack Técnica

- **3D e Frontend**: JavaScript puro (ES Modules), Three.js `0.128.0`, HTML5, CSS3 (`styles/`), camada SVG para linhas-guia.
- **Empacotamento**: Vite `8.3.6` + `vite-plugin-singlefile` `2.3.4` (gera `dist/index.html` autocontido, sem dependência de CDN para Three.js).
- **Testes e Qualidade**: Vitest `5.1.0` (testes unitários), Playwright `1.63.0` + `pixelmatch` + `pngjs` (smoke, interação, 1ª pessoa, detector coplanar, hash determinístico da cena e 6 capturas de regressão visual), ESLint `10.14.0`, Prettier `3.9.10`.

### Estrutura do Repositório

```text
sitio-vale-do-cafe/
├── index.html              # Estrutura HTML (sem JS/CSS inline)
├── styles/                 # CSS modular (tokens, base, hud, panel, drawer, firstperson)
├── src/
│   ├── main.js             # Ordem determinística de montagem e ganchos ?debug
│   ├── app/                # Utilitários DOM, estado compartilhado, loop e qualidade adaptativa
│   ├── config/             # Paleta de cores (K, PAL) e cotas/dimensões do mundo
│   ├── core/               # Mesclagem Batch, PRNG com semente, materiais toon/contorno, renderer
│   ├── data/               # Tabelas puras (setores, legendas, cômodos, fpspots, bom, aura) e validate.js
│   ├── ui/                 # Câmera, órbita, controles, gavetas, 1ª pessoa, HUD, legendas, listas
│   └── world/              # Construtores 3D: terreno, sisteminha, flora, engenho, casa/, bunker/rooms/, etc.
├── dist/                   # Bundle único pré-compilado de produção (dist/index.html)
├── dist-debug/             # Bundle não minificado com ganchos ?debug
├── tests/                  # Testes unitários (tests/unit/) e suítes Playwright/visuais
├── golden/                 # Baselines de hash da cena, métricas, coplanar e 6 PNGs de referência
├── plan/                   # Memoriais, JSONs de energia/arranjo e pranchas 2D interativas
├── tools/                  # Scripts AST, solvers de lote/bunker/energia (Node e Python)
└── legacy/                 # Cópia monolítica original (v13) em HTML
```

### Como Executar Localmente

#### Opção 1: Abrir o bundle pré-compilado
O arquivo `dist/index.html` já traz o build único do Vite versionado no repositório. Basta servir o diretório via servidor HTTP estático (ou abrir `dist/index.html` em um navegador com WebGL):

```powershell
npx vite preview
```

#### Opção 2: Servidor de desenvolvimento e build
Requer **Node.js** (com npm):

```powershell
npm install
npx vite
```

Gerar build de produção (`dist/index.html`) ou debug (`dist-debug/index.html`):

```powershell
npm run build
npm run build:debug
```

#### Testes e Verificações
- **Testes unitários (Vitest)**: `npm run test:unit`
- **Lint e formatação**: `npm run lint` e `npm run format:check`
- **Checagem de nomenclatura AST**: `npm run check:names`
- **Suítes de navegador** (requer Playwright `1.63.0` global + Chromium):
  - Suíte rápida (lint, format, unit, build, scenehash, metrics, fp, smoke, interact): `npm run test:fast`
  - Suíte completa (inclui detector coplanar e 6 capturas golden): `npm test`

> Adicione `?debug` na URL ao rodar `dist-debug/index.html` ou o servidor de desenvolvimento para expor `window.__sitio`.

### Licença

[MIT](LICENSE)
