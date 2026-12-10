# Guia Mestre de Modelagem Low-Poly (Blender MCP + Three.js) & Orquestração `/swarm` / `/teamwork` — Sítio Vale do Café

> **Objetivo:** Spec técnica única para gerar, validar e exportar todos os ativos 3D do projeto **Sítio Vale do Café** com **mínimo de triângulos, draw calls e VRAM** para rodar fluido (60 FPS) em celular intermediário (ex.: Moto G52 / Adreno 610 / 4–6 GB RAM), usando **Blender MCP**, **`/swarm`** e **`/teamwork`** no Google Antigravity.

---

## 1. Diagnóstico Atual e Orçamento Global (Mobile-Safe)

Levantamento técnico baseado no estado atual da cena (pós-**Etapa B4**, `dist/index.html` = **699 KB**):
- **Cena atual medida em runtime (WebGL):** `201` malhas · **`394.462` triângulos** (`197.231` base + `197.231` contorno *hull* cel-shaded) · **`33,94 MB` de VRAM** (buffers de geometria).
- **Peso atual em disco/rede:** objetos gerados por JS procedural (`src/world/` soma apenas **0,21 MB** de código-fonte antes de minificar). Cada item individual pesa **~0,0005 a 0,01 MB no HTML**, mas ocupa **`180 bytes/triângulo` na VRAM** (`108 B` malha principal + `72 B` contorno *hull*).

### Teto Seguro para Celular Intermediário (Regras Inegociáveis)
| Recurso | Hoje (Procedural) | Orçamento Alvo c/ Blender (Mobile-Safe) | Regra de Proteção |
| :--- | :---: | :---: | :--- |
| **Triângulos visíveis na câmera** | `394.462 tris` (c/ hull) | **`450.000 – 650.000 tris`** (teto máx. `700k`) | Multiplicar malha base por `2×` se mantiver *hull* de contorno |
| **Draw calls** | `166` | **`180 – 230`** (teto máx. `250`) | `InstancedMesh` em repetidos + **Texture Atlas** |
| **Download `.glb` (Draco) + Atlas WebP** | `0,7 MB` (HTML único) | **`12 – 22 MB` total** (teto `25 MB`) | Lazy Loading: superfície primeiro (~5–8 MB), bunker sob demanda |
| **VRAM total (geometria + texturas)** | `33,9 MB` | **`85 – 120 MB`** (`~55 MB` c/ KTX2; teto `150 MB`) | Proibido textura `4K`; máx. `2048×2048` por atlas |

---

## 2. Regras de Baixo Custo de Desenho (Blender → Three.js)

Todo script `bpy`/`bmesh` ou modelagem via **Blender MCP** deve obedecer estritamente a estas 7 regras:

1. **Topologia Enxuta (Zero Geometria Desperdiçada):**
   - Cilindros, tubos e rodas: **`6` a `12` segmentos** (volantes grandes no máx. `16–20`).
   - Esferas e copas orgânicas: **`Icosphere` nível `1` ou `2`** em vez de `UV Sphere`.
   - **Proibido** `Subdivision Surface` e `Bevel` geométrico pesado (usar *Flat Shading* limpo ou *Smooth Shading* com arestas marcadas).
   - **Deletar faces ocultas/internas** (ex.: fundo de móveis apoiados no chão ou faces encostadas na parede).
2. **Regra de Ouro do `InstancedMesh`:**
   - Objetos repetidos (árvores, capim, cadeiras, animais, paletes, cilindros O₂, células OPzS, racks, painéis solares) são modelados e exportados **1 única vez**.
   - 100 instâncias custam apenas `100 × 64 bytes` de matriz (`6 KB`) e **1 único draw call**.
   - **Combinar malhas estáticas** que compartilham o mesmo material em um único objeto antes de exportar.
3. **Escala, Grid e Medidas Arredondadas (`1 unidade = 1 metro`):**
   - Arredondar sempre para múltiplos de **`0,05 m` ou `0,10 m`** (encaixe limpo no grid de `0,5 m` do bunker e melhor leitura com contorno *hull*).
   - Respeitar larguras/profundidades máximas para não invadir portas (`1,20–1,50 m`) nem travar a colisão em 1ª pessoa (`tests/fp.js`).
4. **Pivô (Origin) e Transformações Zeradas:**
   - Origem rigorosamente no **centro da base (`X = 0, Y = 0, Z = 0`)** apoiada no chão.
   - **Exceções:** **rotor do moinho** e **roda d'água** (origem no **centro do eixo de rotação**).
   - Sempre aplicar rotação e escala (`Ctrl+A` / `bpy.ops.object.transform_apply(rotation=True, scale=True)`): escala final **`(1, 1, 1)`** e rotação **`(0, 0, 0)`**.
5. **Eixos e Nomenclatura Programática:**
   - Modelar no padrão Blender (`Z` para cima, frente consistente em `-Y` ou `+Y`). O exportador glTF 2.0 converte automaticamente para **`+Y Up`** do Three.js.
   - Usar nomes limpos em `camelCase` ou `snake_case` (ex.: `skidSteerArm`, `windmillRotor`, `pbrPallet`) para referência direta no código Three.js.
6. **Texturas, Materiais e Texture Atlas (Regra Mobile):**
   - **Nunca** criar 30 arquivos de textura separados para rótulos ou telas (explode *draw calls* e VRAM).
   - **Atlas 1 (`2048×2048` WebP 80% — `~250–450 KB`):** grade com até 64 rótulos de despensa (`256×256` cada), quadros e detalhes.
   - **Atlas 2 (`2048×2048` WebP emissivo):** todas as telas (estação dev, osciloscópio, CNC, painel O₂/CO₂/H₂/CO, fliperamas, TV, monitor enfermaria).
   - Custo em VRAM por atlas 2K: `16 MB` em RGBA8 ou **`4 MB` em KTX2 (Basis Universal)**.
   - Para estilo toon/diorama: usar apenas **BaseColor (Albedo)** + **Emissive** (quando necessário); dispensar mapas Normal/Roughness/AO pesados.
   - **Telas de arame, folhas e capim:** usar planos/cards com **Alpha Cutout** (nunca modelar fio por fio ou folha por folha).
7. **Exportação `.glb` Padronizada com Draco:**
   - Exportar apenas selecionados (`use_selection=True`), com **`export_apply=True`**, **`export_yup=True`**, sem tangentes desnecessárias e sem trilhas de animação em ativos estáticos.
   - Ativar compressão **Draco** (quantização 11-bit, redução de `70–85%` no peso de download):
     ```python
     bpy.ops.export_scene.gltf(
         filepath=out_path,
         export_format='GLB',
         use_selection=True,
         export_apply=True,
         export_yup=True,
         export_animations=False,
         export_draco_mesh_compression_enable=True,
         export_draco_mesh_compression_level=6,
         export_draco_position_quantization=11,
     )
     ```
   - Alternativa pós-exportação em lote via CLI:
     ```bash
     npx @gltf-transform/cli optimize input.glb output-draco.glb --draco
     ```
   - **Arquitetura de hospedagem (GitHub Pages):** servir ativos em `public/models/*.glb` e `public/textures/*.webp` carregados sob demanda via `GLTFLoader` + `DRACOLoader` (mantendo o `index.html` inicial leve).

---

## 3. Tabela de Dimensões de Referência (`L × P × A` em metros)

| Categoria | Item | Medidas recomendadas (`L × P × A` em m) | Observação de encaixe |
| :--- | :--- | :--- | :--- |
| **Veículos** | Minicarregadeira (Skid Steer) | `1,80 × 3,20 × 2,00` | Cabine + braço |
| | Miniescavadeira | `1,60 × 3,80 × 2,40` | Com lâmina e braço |
| | Van Asia Towner | `1,40 × 3,40 × 1,90` | |
| | Moto 175 cc | `0,75 × 2,00 × 1,10` | |
| | Carrinho utilitário elétrico | `1,10 × 2,20 × 1,20` | |
| **Ferramentas / Pátio** | Palete padrão PBR | `1,20 × 1,00 × 0,15` | Empilhado até `0,45 m` |
| | Caixa de ferramentas | `0,55 × 0,30 × 0,28` | |
| | Cone de sinalização | `0,40 × 0,40 × 0,75` | |
| **Oficina / Máquinas** | Torno mecânico / Fresadora | `2,20 × 1,00 × 1,50` | |
| | Impressora 3D CoreXY | `0,55 × 0,55 × 0,65` | Sobre bancada `0,90 m` |
| | Osciloscópio / Fonte bancada | `0,35 × 0,25 × 0,18` | |
| **Instalações** | Moinho de vento (torre / rotor) | Torre `4,20 × 4,20 × 14,5` · Rotor `Ø 7,00 m` | Pivô do rotor no eixo |
| | Roda d'água overshot | `Ø 5,20 × 3,00` (largura) | Pivô no eixo X |
| | Tanque Sisteminha (10 m³) | `Ø 4,40 × 0,85` | |
| | Silo hermético de grãos | `Ø 1,20 × 2,20` | Cabem `4×` na despensa |
| | Rack de servidor / Baterias OPzS | `0,80 × 1,00 × 2,10` | |
| | Rack Hidroponia (3 níveis) | `2,40 × 0,80 × 2,20` | Níveis em `0,45 / 1,15 / 1,85 m` |
| **Animais** | Porco | `0,85 × 1,50 × 0,90` | |
| | Galinha | `0,36 × 0,45 × 0,55` | |
| | Cabra | `0,50 × 1,20 × 1,20` | |
| | Peixe | `0,14 × 0,90 × 0,28` | |
| **Flora** | Árvore nativa / Frutífera | Copa `Ø 3,5–5,5 × 5,0–8,0` | Escala variada no `InstancedMesh` |
| | Eucalipto / Pinheiro | `Ø 2,0–3,0 × 9,0–14,0` | |
| | Bambu (colmo) | `Ø 0,20 × 7,0–10,0` | |
| | Tufo de capim / Flor | `0,40 × 0,40 × 0,35` | |
| **Móveis (Casa/Bunker)** | Cama de casal | `1,60 × 2,00 × 0,55` (cabeceira `1,10`) | Arredondada de `1,58×1,88` |
| | Cama de solteiro / Beliche | `0,95 × 2,00 × 0,55` (beliche `1,75 A`) | |
| | Cama-casulo cyberpunk (Mestre) | `Ø 2,60 × 2,30` | |
| | Guarda-roupa | `1,80 × 0,60 × 2,20` | |
| | Sofá 3 lugares | `2,20 × 0,95 × 0,85` | Em L: `2,60 × 2,00 × 0,85` |
| | Poltrona / Poltrona cinema | `0,85 × 0,90 × 0,95` | |
| | Mesa de jantar (10–14 lugares) | `3,20 × 1,20 × 0,76` (Casa `4,20 m`) | |
| | Cadeira / Banqueta | `0,48 × 0,50 × 0,90` (banqueta `0,75 A`) | |
| | Bancada de cozinha / Ilha | `Prof. 0,65 × Alt. 0,90` (Ilha `2,60 × 1,00 × 0,90`) | |
| | Fogão indução (4 bocas) | `0,70 × 0,55 × 0,08` (embutido na bancada) | |
| | Geladeira dupla | `1,00 × 0,80 × 1,90` | |
| | Mesa de sinuca | `2,50 × 1,40 × 0,82` | |
| | Fliperama (arcade) | `0,75 × 0,80 × 1,85` | |
| | Vaso sanitário / Pia banheiro | Vaso `0,40 × 0,65 × 0,75` · Pia `0,60 × 0,50 × 0,85` | |
| | Piano de cauda | `1,55 × 2,10 × 1,00` | |
| **Objetos pequenos** | Cafeteira | `0,24 × 0,32 × 0,36` | Sobre bancada `0,90 m` |
| | Micro-ondas | `0,50 × 0,38 × 0,30` | |
| | Caixa de cereal / Mantimento | `0,22 × 0,08 × 0,32` | Usar atlas de rótulos |
| | Monitor PC / TV | Monitor `0,62 × 0,06 × 0,38` · TV `1,60 × 0,08 × 0,95` | Usar atlas emissivo |

---

## 4. Catálogo Completo de Ativos e Orçamento por Item

### 4.1 Veículos e Máquinas Móveis (`src/world/yard.js`)
| Item | Tipo / Qtd | Tris atuais (unid. / total) | Peso atual (VRAM / código) | Folga Blender (tris / `.glb` Draco) | Notas de modelagem |
| :--- | :---: | ---: | ---: | ---: | :--- |
| **Minicarregadeira (Skid Steer)** | Único (`1×`) | ~620 / 1.240 | 0,11 MB / ~1 KB | **3.000 – 6.000 tris** · `80–150 KB` | Separar braço/caçamba se quiser animar depois |
| **Miniescavadeira + lâmina** | Único (`1×`) | ~780 / 1.560 | 0,14 MB / ~1 KB | **4.000 – 8.000 tris** · `100–200 KB` | Separar cabine (giro 360°) e braço |
| **Van Asia Towner** | Único (`1×`) | ~440 / 880 | 0,08 MB / ~1 KB | **3.500 – 7.000 tris** · `90–180 KB` | Vidros simples sem interior ultra-detalhado |
| **Moto 175 cc** | Único (`1×`) | ~360 / 720 | 0,06 MB / ~1 KB | **2.500 – 5.000 tris** · `70–140 KB` | Rodas com raios em textura/alpha ou poucos segmentos |
| **Carrinho utilitário elétrico** | Clonado (`3×`) | ~280 / 1.680 | 0,15 MB / ~1 KB | **1.200 – 2.500 tris** · `40–80 KB` | 1 único `.glb` instanciado `3×` (cor por vértice/instância) |

### 4.2 Ferramentas, Cargas e Maquinário de Oficina (`yard.js`, `engenho.js`, `bunker/rooms/producao.js`)
| Item | Tipo / Qtd | Tris atuais (unid. / total) | Peso atual (VRAM / código) | Folga Blender (tris / `.glb` Draco) | Notas de modelagem |
| :--- | :---: | ---: | ---: | ---: | :--- |
| **Palete de madeira** | Clonado (`7×`) | ~96 / 1.344 | 0,12 MB / <1 KB | **200 – 450 tris** · `10–20 KB` | `InstancedMesh` |
| **Caixa de ferramentas empilhável** | Clonado (`9×`) | ~36 / 648 | 0,06 MB / <1 KB | **300 – 600 tris** · `15–25 KB` | `InstancedMesh` |
| **Cone de sinalização listrado** | Clonado (`8×`) | ~48 / 768 | 0,07 MB / <1 KB | **120 – 250 tris** · `8–15 KB` | `InstancedMesh` |
| **Engenho 1850: Serra de fita** | Único (`1×`) | ~320 / 640 | 0,06 MB / ~1 KB | **1.500 – 3.000 tris** · `40–80 KB` | Volantes com 16–20 segmentos |
| **Engenho 1850: Moenda de pedra 80 cm** | Único (`1×`) | ~280 / 560 | 0,05 MB / ~1 KB | **1.200 – 2.500 tris** · `35–70 KB` | Textura de pedra no atlas |
| **Engenho 1850: Engenho de cana 3 rolos** | Único (`1×`) | ~260 / 520 | 0,05 MB / ~1 KB | **1.500 – 3.000 tris** · `40–80 KB` | |
| **Engenho 1850: Bomba pistão duplo** | Único (`1×`) | ~200 / 400 | 0,04 MB / ~1 KB | **1.000 – 2.000 tris** · `30–60 KB` | |
| **Engenho 1850: Forja + bigorna + fole** | Único (`1×`) | ~240 / 480 | 0,04 MB / ~1 KB | **1.500 – 3.000 tris** · `40–80 KB` | Emissivo na brasa |
| **Oficina Engenho: Torno Nardini / Fresadora / Prensa 30t / Solda / Bancada** | Únicos (`5×`) | ~180–350 cada / ~2.600 | 0,23 MB / ~3 KB | **1.500 – 3.500 tris/máq.** · `40–90 KB` | 5 arquivos ou 1 kit modular |
| **Oficina Bunker: Router CNC, Torno, Estação Eletrônica, Impressoras 3D CoreXY, Estante chapas** | Únicos (`5×`) | ~200–450 cada / ~3.800 | 0,34 MB / ~5 KB | **1.500 – 3.500 tris/máq.** · `40–100 KB` | Telas via atlas de UI emissivo |

### 4.3 Prédios e Estruturas Arquitetônicas (`casa/*`, `engenho.js`, `bunker/shell.js`, `sisteminha.js`)
> [!NOTE]
> **Atenção à Etapa B5:** a **Casa Grande** atual (`26×20 m`) ainda será alinhada para **`25×20 m`** sobre o bunker na Etapa B5. Modele os **móveis internos** primeiro e deixe a casca definitiva da Casa Grande para após fechar a B5.

| Item | Tipo / Qtd | Tris atuais (total c/ hull) | Peso atual (VRAM / código) | Folga Blender (tris / `.glb` Draco) | Notas de modelagem |
| :--- | :---: | ---: | ---: | ---: | :--- |
| **Casa Grande (térreo + sobrado + varanda + telhado + relógio)** | Único (`1×`) | ~22.000 | 1,98 MB / 33 KB | **25.000 – 45.000 tris** · `0,6–1,2 MB` | Manter separação **Térreo / Sobrado / Telhado** para modo de corte |
| **Engenho 1850 (`22×10 m` + 48 painéis solares)** | Único (`1×`) | ~6.400 | 0,58 MB / 11 KB | **8.000 – 15.000 tris** · `250–450 KB` | Painel solar: 1 módulo instanciado `48×` |
| **Casca do Bunker (`60×30 m` + divisórias + escada + elevador)** | Único (`1×`) | ~14.500 | 1,30 MB / 12 KB | **Manter procedural** (ou **10k–20k tris**) | Detalhar no Blender só **portas blindadas e escotilhas** (`600–1.200 tris` instanciadas) |
| **Estufa arqueada (`12×10 m`)** | Único (`1×`) | ~2.800 | 0,25 MB / 2 KB | **3.000 – 6.000 tris** · `80–160 KB` | Película translúcida em malha separada |
| **Sala de cogumelos (`16 m²`)** | Único (`1×`) | ~600 | 0,05 MB / 1 KB | **1.000 – 2.000 tris** · `30–60 KB` | |
| **Galinheiro (`114 m²`) + Trator de frangos** | Único (`1×`) | ~1.800 | 0,16 MB / 2 KB | **2.500 – 5.000 tris** · `70–140 KB` | Tela de arame com textura alpha |
| **Curral (`300 m²`: cerca, abrigos, cochos)** | Único (`1×`) | ~2.400 | 0,22 MB / 3 KB | **3.000 – 6.000 tris** · `80–160 KB` | Mourões/tábuas instanciados |

### 4.4 Instalações Técnicas, Energia, Água e Produção (`windmill.js`, `waterwheel.js`, `sisteminha.js`, `bunker/rooms/*`)
| Item | Tipo / Qtd | Tris atuais (unid. / total) | Peso atual (VRAM / código) | Folga Blender (tris / `.glb` Draco) | Notas de modelagem |
| :--- | :---: | ---: | ---: | ---: | :--- |
| **Moinho de vento (torre + rotor 8 pás)** | Único animado (`1×`) | ~1.400 / 2.800 | 0,25 MB / 1,8 KB | **4.000 – 8.000 tris** · `100–200 KB` | Exportar **torre** e **rotor** separados (pivô no eixo!) |
| **Roda d'água overshot + calha** | Único animado (`1×`) | ~2.600 / 5.200 | 0,47 MB / 2,4 KB | **5.000 – 10.000 tris** · `120–250 KB` | Exportar **roda** separada com pivô no centro do eixo X |
| **Tanque Sisteminha Embrapa (10 m³ + biofiltro + bomba)** | Clonado (`2×`) | ~1.100 / 4.400 | 0,40 MB / 3 KB | **2.500 – 5.000 tris** · `70–140 KB` | 1 `.glb` instanciado `2×` |
| **Biodigestor tubular canadense (15 m³)** | Único (`1×`) | ~520 / 1.040 | 0,09 MB / 1 KB | **1.500 – 3.000 tris** · `40–80 KB` | |
| **Bateria gravitacional (trilho 35 m + bloco 12 t + guincho)** | Único (`1×`) | ~1.300 / 2.600 | 0,23 MB / 2 KB | **2.500 – 5.000 tris** · `70–140 KB` | Bloco móvel separado se animar |
| **Poço artesiano (cabeçote + tubulação)** | Clonado (`5×`) | ~120 / 1.200 | 0,11 MB / 1 KB | **300 – 700 tris** · `15–30 KB` | `InstancedMesh` |
| **Heliostat / Tubo de luz solar (topo + difusor)** | Clonado (`8×`) | ~380 / 6.080 | 0,55 MB / 3,8 KB | **800 – 1.800 tris** · `25–55 KB` | `InstancedMesh` |
| **Bunker · Suporte de Vida (CO₂ zeólita 13X, QBRN 3 estágios, 13 cilindros O₂, painel)** | Kit (`1×` / `13×`) | ~9.500 / 19.000 | 1,71 MB / 6 KB | **8.000 – 15.000 tris** · `200–400 KB` | Cilindro O₂ = 1 malha instanciada `13×` |
| **Bunker · Baterias OPzS (4 fileiras + 2 exaustores Ex N+1 + 3 inversores/BMS)** | Kit (células clonadas) | ~12.000 / 24.000 | 2,16 MB / 5 KB | **6.000 – 12.000 tris** · `150–300 KB` | 1 célula OPzS (`300 tris`) instanciada em grade |
| **Bunker · Água (4 cisternas + filtros + osmose reversa + UV + bombas N+1)** | Kit (`4×`) | ~8.200 / 16.400 | 1,48 MB / 5 KB | **6.000 – 12.000 tris** · `150–300 KB` | Cisterna `1×` instanciada `4×` |
| **Bunker · Datacenter (6 tanques imersão óleo + 5 racks 4,2 PB + trocador)** | Kit (`6×` / `5×`) | ~11.000 / 22.000 | 1,98 MB / 5 KB | **5.000 – 10.000 tris** · `120–250 KB` | 1 tanque (`800 tris`) × 6 + 1 rack (`900 tris`) × 5 |
| **Bunker · Hidroponia (6 racks × 3 níveis + LEDs)** | Clonado (`6×`) | ~10.500 / 21.000 | 1,89 MB / 6 KB | **2.500 – 4.500 tris/rack** · `70–130 KB` | 1 rack instanciado `6×` (folhas com alpha!) |
| **Bunker · Labs ISO 7 (UHPLC-MS/MS, qPCR, cabine B2, 2 biorreatores, autoclave, centrífuga)** | Únicos (`7×`) | ~6.500 / 13.000 | 1,17 MB / 6 KB | **1.000 – 2.500 tris/eq.** · `30–70 KB` | |
| **Bunker · Sala Limpa ISO 5 (forno 1200 °C, spin-coater, câmara RIE)** | Únicos (`3×`) | ~3.200 / 6.400 | 0,58 MB / 4 KB | **1.200 – 2.500 tris/eq.** · `35–70 KB` | |

### 4.5 Animais / Fauna Animada (`src/world/animals.js`, `src/world/fish.js`)
| Item | Tipo / Qtd | Tris atuais (unid. / total c/ hull) | Peso atual (VRAM / código) | Folga Blender (tris / `.glb` Draco) | Notas de modelagem |
| :--- | :---: | ---: | ---: | ---: | :--- |
| **Porco** | Clonado (`4×`) | **200** / 1.600 | 0,14 MB / <1 KB | **800 – 1.800 tris** · `25–50 KB` | Low-poly estilizado; rig opcional 4–6 ossos |
| **Galinha** | Clonado (`10×`) | **88** / 1.760 | 0,16 MB / <1 KB | **400 – 900 tris** · `15–30 KB` | `InstancedMesh` ou `BufferGeometry` compartilhado |
| **Cabra** | Clonado (`5×`) | **154** / 1.540 | 0,14 MB / <1 KB | **800 – 1.600 tris** · `25–45 KB` | |
| **Peixe (lagoa + tanques)** | Clonado (`16×`) | **12** / 192 | 0,02 MB / <1 KB | **120 – 300 tris** · `5–12 KB` | 2 variações de cor (tilápia/carpa) no mesmo mesh |

### 4.6 Árvores, Flora e Elementos Naturais (`src/world/flora.js`, `src/world/sisteminha.js`)
> [!WARNING]
> **Maior ganho de VRAM do projeto:** hoje `floraBatch` consome **`121.910 tris` (`10,46 MB` VRAM)** (~31% da cena). Trocar por **`InstancedMesh`** com 3–4 variações feitas no Blender melhora muito o visual e **corta a VRAM da flora em ~70%**.

| Item | Tipo / Qtd | Tris atuais (aprox. total c/ hull) | Peso atual (VRAM / código) | Folga Blender (tris / `.glb` Draco) | Notas de modelagem |
| :--- | :---: | ---: | ---: | ---: | :--- |
| **Árvore nativa (copa facetada)** | Clonado (`~380×`) | ~42.000 | 3,78 MB / <1 KB | **350 – 700 tris** (2–3 var.) · `20–40 KB` | **Obrigatório `InstancedMesh`** |
| **Árvore frutífera (pomar)** | Clonado (`~170×`) | ~22.000 | 1,98 MB / <1 KB | **400 – 800 tris** · `25–45 KB` | `InstancedMesh` |
| **Eucalipto (silvicultura)** | Clonado (`~95×`) | ~11.000 | 0,99 MB / <1 KB | **250 – 500 tris** · `15–30 KB` | `InstancedMesh` |
| **Pinheiro / Cedrinho** | Clonado (`~60×`) | ~7.500 | 0,68 MB / <1 KB | **250 – 500 tris** · `15–30 KB` | `InstancedMesh` |
| **Bambu (colmo com nós)** | Clonado (`~220×`) | ~24.000 | 2,16 MB / <1 KB | **120 – 250 tris** · `10–18 KB` | `InstancedMesh` (ou tufo de 3 colmos) |
| **Tufo de capim** | Clonado (`640×`) | ~11.500 | 1,04 MB / <1 KB | **12 – 36 tris** (3 planos cruzados) · `3–6 KB` | `InstancedMesh` c/ alpha |
| **Flor / planta pequena** | Clonado (`254×`) | ~2.400 | 0,22 MB / <1 KB | **20 – 60 tris** · `4–8 KB` | `InstancedMesh` |
| **Rocha / Tronco caído** | Clonado (`48×`) | ~1.200 | 0,11 MB / <1 KB | **150 – 400 tris** (2 var.) · `10–20 KB` | `InstancedMesh` |
| **Colmeia Langstroth (Apiário)** | Clonado (`6×`) | ~580 | 0,05 MB / <1 KB | **300 – 600 tris** · `15–25 KB` | `InstancedMesh` |
| **Horta + Composteira + Minhocário** | Kit clonado | ~6.500 | 0,59 MB / 3 KB | **80 – 200 tris/muda** · `10–25 KB` | 5 mudas instanciadas |

### 4.7 Móveis e Objetos de Interior (Casa Grande + Bunker B2/B3)
| Categoria / Item | Onde fica / Qtd | Tris atuais (unid. / total) | Peso atual (VRAM) | Folga Blender (tris / `.glb` Draco) | Notas de modelagem |
| :--- | :--- | ---: | ---: | ---: | :--- |
| **Cama-casulo cyberpunk (Mestre)** | Bunker (`1×`) | ~1.400 / 2.800 | 0,25 MB | **3.000 – 6.000 tris** · `80–160 KB` | Hero asset; neon emissivo |
| **Estação Dev + Cadeira Gamer + Monitores** | Bunker Mestre (`1×`) | ~1.100 / 2.200 | 0,20 MB | **3.000 – 6.000 tris** · `80–160 KB` | Telas no atlas UI |
| **Mesa holográfica + Aquário + Fliperama** | Bunker (`1×` / `1×` / `3×`) | ~400–600 cada / ~3.600 | 0,32 MB | **1.000 – 2.500 tris/item** · `35–80 KB` | Fliperama `3×` instanciado |
| **Cama de casal** | Casa + Bunker (`9×`) | ~180 / 3.240 | 0,29 MB | **1.200 – 2.500 tris** · `40–80 KB` | 2 estilos (colonial / moderno) |
| **Beliche (Quarto Convidado)** | Bunker (`1×`) | ~320 / 640 | 0,06 MB | **1.200 – 2.500 tris** · `40–80 KB` | |
| **Guarda-roupa / Armário** | Casa + Bunker (`10×`) | ~120 / 2.400 | 0,22 MB | **400 – 900 tris** · `15–35 KB` | `InstancedMesh` |
| **Louças de banheiro (vaso, pia, chuveiro)** | Casa + Bunker (`~12×` cada) | ~180 / 4.320 | 0,39 MB | **400 – 900 tris/peça** · `15–35 KB` | `InstancedMesh` |
| **Mesa de jantar + Cadeiras** | Casa + Bunker (`2×` / `24×`) | ~70/cad. / ~3.800 | 0,34 MB | **Mesa 800 tris · Cadeira 350–600 tris** | Cadeiras `InstancedMesh` (`24×`) |
| **Sofá / Poltrona / Poltrona de Cinema** | Casa + Bunker (`3×` / `12×`) | ~180 / 5.400 | 0,49 MB | **1.200 – 2.500** (sofá) · **600–1.200** (poltrona) | Poltronas cinema `8×` instanciadas |
| **Piano de cauda / armário** | Casa (`1×`) | ~420 / 840 | 0,08 MB | **2.000 – 4.000 tris** · `60–110 KB` | Hero asset da Casa Grande |
| **Altar da Capela + Bancos (`3×`) + Relógio + Quadros** | Casa (`1×` / `3×` / `1×` / `6×`) | ~1.200 / 2.400 | 0,22 MB | **600 – 2.000 tris/item** · `25–70 KB` | Pinturas num único atlas |
| **Cozinha Bunker (fogão, coifa, geladeira dupla, ilha + 4 banquetas)** | Bunker (`1×` / `4×`) | ~1.800 / 3.600 | 0,32 MB | **800 – 1.800 tris/peça** · `30–60 KB` | Banquetas `InstancedMesh` |
| **Mesa de sinuca** | Bunker Cinema (`1×`) | ~520 / 1.040 | 0,09 MB | **1.500 – 3.000 tris** · `45–90 KB` | |
| **Enfermaria (2 leitos, biombo, soro, monitor, carrinho)** | Bunker (`2×` / `1×`) | ~1.200 / 2.400 | 0,22 MB | **800 – 1.800 tris/peça** · `30–60 KB` | |
| **Despensa 90d + Silos (`4×`) + Freezer + Mantimentos** | Casa + Bunker | ~3.400 / 6.800 | 0,61 MB | **Silo 800 tris · Caixa/Lata 24–60 tris** | Atlas de rótulos + `InstancedMesh` |
| **Adega / Queijaria (3 racks vinho, 4 barris, estantes)** | Bunker (`3×` / `4×`) | ~2.100 / 4.200 | 0,38 MB | **Barril 500 tris · Rack 800 tris** | Garrafas/queijos instanciados |

---

## 5. Guia de Orquestração no Google Antigravity: MCP vs. `/swarm` vs. `/teamwork`

### 5.1 Qual comando escolher em cada fase?
| Comando | Quando usar neste projeto | Como funciona |
| :--- | :--- | :--- |
| **Chat normal + Blender MCP** | **1 ativo Hero por vez** (ex.: Minicarregadeira, Cama-casulo, Moinho, Piano) que exige inspeção visual ao vivo (`look`) e ajuste fino de silhueta. | O agente executa `execute_blender_code` no seu Blender aberto (`localhost:9876`), tira prints de vários ângulos e exporta `.glb`. |
| **`/swarm`** | **Produção em paralelo de lotes inteiros** (ex.: toda a Flora, todos os Animais, Móveis repetidos, Ferramentas) sem travar esperando um por um. | Um **Coordenador** divide o lote entre **Workers** nomeados em paralelo no quadro compartilhado + um **Verificador** que audita triângulos, pivôs e `.glb`. |
| **`/teamwork`** | **Frentes grandes e estruturais** (ex.: migrar `src/world/` inteiro de procedural para `GLTFLoader` + `DRACOLoader` + `InstancedMesh` + Lazy Loading superfície/bunker + testes `tests/fp.js`). | Roda em 2 fases: (1) **Entrevista de escopo** para gerar um plano revisável; (2) **Execução multiagente autônoma** com verificação por marco. |
| **`/grill-me` → `/plan`** | **Antes** de disparar um `/swarm` ou `/teamwork` grande, para fechar ambiguidades e economizar cota/tokens. | Faz perguntas diretas para travar contratos (nomes de arquivos, pastas, materiais) antes de gastar tokens com múltiplos agentes. |

### 5.2 Regra Crítica de Engenharia: Evitando Colisão no Socket do Blender MCP
> [!CAUTION]
> **NUNCA coloque múltiplos workers do `/swarm` chamando `execute_blender_code` ao mesmo tempo!**
> O add-on `blender-mcp` usa **um único socket (`localhost:9876`)** para **uma única cena do Blender aberta**. Chamadas simultâneas colidem na seleção e destroem os objetos uns dos outros.

**Arquitetura correta para produção paralela com `/swarm`:**
1. **Cada Worker escreve um script Python `bpy`/`bmesh` independente** (ex.: `scripts/assets/flora.py`, `scripts/assets/animais.py`, `scripts/assets/patio.py`) e executa o Blender em **modo headless paralelo**:
   ```powershell
   blender --background --python scripts/assets/flora.py
   ```
   Cada processo headless abre sua própria memória isolada, gera os ativos, valida a contagem de triângulos, salva um **render rápido de preview (`public/models/previews/<ativo>.png`)** e exporta `public/models/<categoria>/<ativo>.glb` com Draco!
2. **O Worker Verificador (`verifier`)** inspeciona os `.glb` gerados (via script Python ou `gltf-transform inspect`), conferindo:
   - `tris <= orçamento` da tabela;
   - tamanho do `.glb <= limite em KB`;
   - bounding box dentro de `L × P × A` (±5%);
   - pivô na base `Z = 0` e escala `(1,1,1)`.
3. **Revisão em Lote + Ajuste Fino:** você confere todos os previews `.png` de uma vez só e pede alterações **apenas nos objetos que precisar** — usando o **Blender MCP ao vivo (`look`)** ou editando só o script daquele item.

---

## 6. Templates de Prompts Prontos (Copiar e Colar no Antigravity)

### Template A — Pedir 1 Hero Asset ao vivo no Blender MCP
```text
Leia @GUIA_MODELAGEM_MCP_SWARM.md e modele o ativo [NOME DO ATIVO, ex: Minicarregadeira (Skid Steer)] diretamente no Blender conectado via MCP.

Regras obrigatórias:
- Dimensões exatas: [L × P × A da tabela, ex: 1,80 × 3,20 × 2,00 m].
- Teto rigoroso: entre [MIN] e [MAX] triângulos (imprima a contagem real de triângulos ao final).
- Origem (pivô) no centro da base (0, 0, 0) com escala (1,1,1) e rotação (0,0,0) aplicadas.
- Estilo low-poly limpo compatível com cel-shaded hull (sem Subdivision/Bevel pesado; use flat/smooth com arestas marcadas).
- Materiais simples (Principled BSDF) sem texturas 4K.
- Separe as partes móveis nomeadas em camelCase se aplicável ([ex: skidSteerBody, skidSteerArm, skidSteerBucket]).
- Use `look(mode="angles", shading="material")` para validar a silhueta em 4 ângulos antes de exportar para `public/models/yard/skid_steer.glb` com compressão Draco 11-bit.
```

### Template B — Disparar um Lote Paralelo com `/swarm` (Headless, Zero Colisão)
```text
/swarm Leia @GUIA_MODELAGEM_MCP_SWARM.md e produza em paralelo o Lote 1 de ativos low-poly (Flora + Animais + Ferramentas de Pátio) exportados em `.glb` com Draco em `public/models/`.

IMPORTANTE: NÃO use o socket do Blender MCP em paralelo. Cada worker deve escrever seu próprio script Python (`scripts/assets/<grupo>.py`) usando `bpy`/`bmesh` e executá-lo de forma isolada via `blender --background --python scripts/assets/<grupo>.py`.

Divisão sugerida:
- worker-flora: Árvore nativa (2 variações), Frutífera, Eucalipto, Pinheiro, Bambu, Tufo de capim, Flor, Rocha (todos otimizados para InstancedMesh).
- worker-animais: Porco, Galinha, Cabra, Peixe (low-poly limpo com pivô na base).
- worker-patio: Palete PBR, Caixa de ferramentas, Cone de sinalização, Carrinho utilitário elétrico.
- Cada worker também deve renderizar um preview rápido (`public/models/previews/<ativo>.png`) para conferência visual em lote.
- worker-verifier: Após os exports, auditar todos os `.glb` gerados (contagem de triângulos, peso em KB, dimensões L×P×A e pivô em Z=0) e reportar qualquer ativo acima do orçamento da tabela.
```

### Template C — Migrar a Cena Three.js Inteira com `/teamwork`
```text
/teamwork Leia @GUIA_MODELAGEM_MCP_SWARM.md e planeje a integração dos ativos `.glb` (Draco) e Texture Atlases (WebP 2K) no projeto Three.js do Sítio Vale do Café (`src/world/`).

Objetivos obrigatórios:
1. Criar um loader central (`src/world/assetLoader.js`) com `GLTFLoader` + `DRACOLoader` e cache de geometrias.
2. Converter os lotes repetidos (começando por `flora.js`, animais e móveis repetidos) para `THREE.InstancedMesh` mantendo o contorno cel-shaded *hull* dentro do teto de 650k tris e 230 draw calls.
3. Implementar carregamento em 2 fases (Lazy Loading): superfície primeiro (~5–8 MB) e interior do bunker sob demanda ao cortar/entrar.
4. Garantir que colisões de 1ª pessoa (`tests/fp.js`) continuem 100% verdes após a troca das malhas.
```

---

## 7. Ordem Recomendada de Produção (Maior Retorno Visual × Menor Custo)
1. **Fase 1 (`/swarm` Headless):** **Flora (`flora.js`)** — elimina o maior gargalo da cena (`121k tris` / `10,46 MB` VRAM → queda de ~70% com `InstancedMesh`).
2. **Fase 2 (`/swarm` Headless):** **Animais + Ferramentas/Pátio + Móveis repetidos** (cadeiras, camas, armários, louças, silos, racks, painéis solares).
3. **Fase 3 (Blender MCP ao vivo, 1 por vez):** **Hero Assets** — Moinho (torre + rotor), Roda d'água, Veículos (`yard.js`), Cama-casulo cyberpunk, Estação Dev e Piano de cauda.
4. **Fase 4 (Pós-Etapa B5):** Casca definitiva da **Casa Grande (`25×20 m`)** separada em Térreo / Sobrado / Telhado + **Texture Atlases 2K WebP** (rótulos da despensa + telas emissivas).

---

### Boas Práticas de Cota e Produtividade no Antigravity
- Use **`/compact`** no chat principal entre um lote e outro para não carregar histórico velho nos workers.
- Deixe os **workers de modelagem/código** no modelo padrão/rápido e reserve o modelo mais forte para o **Coordenador** e o **Verificador**.
- Se um script de exportação `.glb` + validação de orçamento funcionar redondo, use **`/learn`** para transformar o padrão em uma *Skill* reutilizável do seu workspace.
