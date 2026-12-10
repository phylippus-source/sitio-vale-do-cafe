/* Lista de materiais e memorial técnico (capítulos 01–25), com áreas e cotas geradas dos dados. */
import { CASA, BARN, STREAM } from '../config/dimensions.js';
import {
  fmtPt,
  casaRoomAreas,
  casaGroundTotal,
  casaUpperTotal,
  bunkerRoomAreas,
  bunkerAreaSummary,
  siteMetrics,
} from './areas.js';
import { TANKS } from './sisteminha.js';
import { SOLAR_TUBES, FIBER_RUNS } from './bunker-solar.js';

const sm = siteMetrics();
const lots = sm.lots;
const ca = casaRoomAreas();
const ba = bunkerRoomAreas();

const casaArea = Math.round(casaGroundTotal());
const sobradoArea = Math.round(casaUpperTotal());
const casaPerim = 2 * (CASA.w + CASA.d);
const varandaArea = Math.round(ca['Varanda e escadaria']);
const piscinaArea = Math.round(ca['Piscina coberta']);
const cozinhaArea = Math.round(ca['Cozinha de serviço']);
const despensaCasaArea = Math.round(ca['Despensa de catástrofe']);
const banheirosCasaArea = Math.round(ca['Banheiros coletivos']);

const eng = lots['Engenho 1850'];
const galpao = lots['Pátio técnico'];
const curral = lots['Curral'];
const bio = lots['Biodigestor'];
const animaisTotal = Math.round(curral.area + bio.area);
const animaisPerim = Math.round(2 * (curral.w + curral.d + bio.d));
const estufa = lots['Estufa'];
const nucleo = lots['Núcleo Sisteminha'];
const jazida = lots['Jazida de argila'];
const quadrasBox = lots['Quadras de rotação'];
const pomar = lots['Pomar'];
const bambu = lots['Bambuzal'];
const silvi = lots['Silvicultura'];
const estrada = lots['Estrada'];

const agroTotal = Math.round(sm.quadras.totalArea + pomar.area + estufa.area);
const extracaoTotal = Math.round(bambu.area + silvi.area + jazida.area);
const tecProducaoArea = Math.round(
  ba['Suporte de vida'] + ba['Hidroponia'] + ba['Oficina maker'] + ba['Despensa 90 dias'],
);
const habArea = Math.round(
  ba['Suíte cyberpunk do Mestre'] +
    ba['Suíte dos pais'] +
    ba['Quarto da irmã'] +
    ba['Quarto da sobrinha'] +
    ba['Quarto do convidado'] +
    ba['Estar, jantar e cozinha'] +
    ba['Cinema e jogos'] +
    ba['Enfermaria'],
);
const bk = sm.bunker;
const streamW = STREAM.x2 - STREAM.x1;

export const BOM = [
  {
    t: '01 · Gleba e implantação',
    tag: `${fmtPt(sm.gleba.ha)} ha`,
    items: [
      [
        'Gleba',
        `${sm.gleba.w} × ${sm.gleba.d} m (${fmtPt(sm.gleba.area)} m², perímetro ${sm.gleba.perim} m) na microbacia do Vale do Café, entre Vassouras, Paty do Alferes e Rio das Flores (RJ).`,
      ],
      [
        'Terreno e córrego',
        `Córrego de ${streamW} m na divisa oeste (x ${STREAM.x1} a ${STREAM.x2}) com recuo C2 de 5 m para todos os 12 itens da superfície; declividade de 8% a 15% em latossolo e gnaisse.`,
      ],
      [
        'Pré-obra e normas',
        'Antes de qualquer obra: validação CAR/pré-2008 e FMP INCRA (2 ha), campanha geotécnica com 8 furos mistos + 2 piezômetros Casagrande e cálculo estrutural da casca e da laje-jardim [estimativa].',
      ],
    ],
  },
  {
    t: '02 · Engenho histórico de 1850',
    tag: `${fmtPt(eng.area)} m²`,
    items: [
      [
        'Construção',
        `${BARN.w} × ${BARN.d} m (${fmtPt(eng.area)} m², perímetro ${eng.perim} m), pé-direito de 4,80 m. Paredes de pedra com 80 cm, cal e saibro.`,
      ],
      [
        'Cobertura',
        'Tesouras de aroeira e braúna tratadas com bórax, telha colonial sobre ripas de cedro.',
      ],
      ['Eixo de transmissão', 'Aço forjado de 60 mm e 18 m, com mancais de bronze grafitado.'],
      [
        'Roda d’água overshot',
        '3,80 m de diâmetro por 1,20 m, em peroba, abastecida por bicame elevado de 5 m sobre a margem do córrego (recuo C2). Potência sujeita à medição de vazão em campo [estimativa].',
      ],
      ['Engrenagem mestra', 'Ferro fundido de 2,40 m multiplicando a rotação do eixo principal.'],
      [
        'Máquinas acopladas',
        'Serra de fita (volantes de 700 mm), moenda de granito de 80 cm, engenho de cana de 3 rolos e bomba de pistão duplo.',
      ],
      ['Forja', 'Bigorna de 180 kg, fole duplo acoplável ao eixo e morsa de ferreiro.'],
    ],
  },
  {
    t: '03 · Galpão técnico, oficina e elevador oculto',
    tag: `${fmtPt(galpao.area)} m²`,
    items: [
      ['Veículos', 'Van Asia Towner e moto de 175 cc.'],
      [
        'Galpão técnico',
        `${galpao.w} × ${galpao.d} m (${fmtPt(galpao.area)} m²) com laje-jardim plantada sobre a oficina, encostado ao engenho e à estrada: minicarregadeira, miniescavadeira, carrinhos elétricos, paletes e ferramentas.`,
      ],
      [
        'Equipamentos',
        'Torno Nardini Mascote de 1 m, fresadora com inversor, solda TIG/MIG, prensa de 30 t e bancada para ESP32 e STM32.',
      ],
      [
        'Elevador oculto',
        `Plataforma de 3 × 5 m para 4,5 t com cilindro hidráulico de duplo estágio, ligando o engenho ao subsolo (${bk.floor} m).`,
      ],
      [
        'Painéis solares',
        '48 painéis de 450 W (21,6 kWp) na água norte do telhado do engenho, integrados à expansão FV dos telhados do conjunto (E3).',
      ],
    ],
  },
  {
    t: '04 · Casa Grande de superfície',
    tag: `${fmtPt(casaArea)} m² + sobrado`,
    items: [
      [
        'Arquitetura',
        `Sobrado imperial reformado (${CASA.w} × ${CASA.d} m, ${fmtPt(casaArea)} m² no térreo + ${fmtPt(sobradoArea)} m² no sobrado + varanda de ${CASA.w} × ${CASA.porchD} m = ${fmtPt(varandaArea)} m²) para até 10 moradores na superfície.`,
      ],
      [
        'Quartos e banhos',
        `Sobrado com 6 suítes e banheiro privativo (4 frontais 5 × 5 m e 2 de fundos 10 × 10 m), corredor 25 × 5 m e sala íntima 5 × 10 m, mais banheiros coletivos de ${banheirosCasaArea} m² no térreo.`,
      ],
      [
        'Cozinha de serviço',
        `${cozinhaArea} m² (5 × 10 m) com fogão de indução principal e fogão a lenha auxiliar, bancada com pia e copa 5 × 5 m.`,
      ],
      [
        'Despensa de catástrofe',
        `${despensaCasaArea} m² (5 × 5 m) com prateleiras, barris, freezer e sacarias.`,
      ],
      [
        'Piscina coberta e aquecida',
        `Puxadinho de ${CASA.poolW} × ${CASA.poolD} m (${fmtPt(piscinaArea)} m²) colado à face oeste da Casa Grande, com raia aquecida de 5 × 18 m, deck de 2 m, claraboia e acesso interno pelo escritório.`,
      ],
      [
        'Porão e monta-carga',
        `Porão alto de pedra sobre a projeção do monta-carga do bunker (${bk.innerD} × ${bk.innerW} m).`,
      ],
    ],
  },
  {
    t: '05 · Zootecnia de ciclo fechado',
    tag: '10 moradores',
    items: [
      [
        'Aves (55 cabeças)',
        '35 poedeiras Rhode Island Red e lote rotativo de 20 frangos de corte em galinheiro e piquete no núcleo Sisteminha (Embrapa) [estimativa].',
      ],
      [
        'Suínos Moura (6 cabeças)',
        `1 reprodutor, 2 matrizes e 3 em terminação em pocilga no terraço alto (${curral.w} × ${curral.d} m = ${fmtPt(curral.area)} m²) com piso ripado.`,
      ],
      [
        'Cabras Saanen (leite)',
        `8 matrizes (6 em lactação + 2 secas), 1 bode e 4 crias em aprisco ripado na zona de ${fmtPt(animaisTotal)} m² (~9,6 L/dia de leite, rebanho aprovado E3-B) [estimativa].`,
      ],
      [
        'Piscicultura',
        `${TANKS.length} tanques redondos de 10 m³ (≈ 108 kg de peixe/ano cada, IEA-SP/Embrapa) mais o lago de reúso de 120 m² [estimativa].`,
      ],
      [
        'Minhocário e larvas',
        '8 canteiros de alvenaria ao lado da composteira e criação de mosca-soldado para reciclar resíduos orgânicos em proteína e húmus.',
      ],
      [
        'Apicultura',
        '6 colmeias Langstroth na borda leste do pomar, voltadas ao sol da manhã (~70 kg de mel/ano) [estimativa].',
      ],
    ],
  },
  {
    t: '06 · Biodigestor integrado (E3/E5)',
    tag: '1,29 m³/dia',
    items: [
      [
        'Cascata por gravidade',
        `Zona de ${fmtPt(animaisTotal)} m² em 2 terraços: baias no patamar alto (${fmtPt(curral.area)} m²) drenando por gravidade ao biodigestor no patamar inferior (${bio.w} × ${bio.d} m = ${fmtPt(bio.area)} m²) e ao núcleo Sisteminha.`,
      ],
      [
        'Produção aprovada (E3-B)',
        '1,29 m³/dia de biogás (~60% CH₄, 0,84 suínos + 0,45 caprinos; 5,81 kWh térmicos/dia). Uso dedicado a forno e água quente; fogão principal é elétrico de indução [estimativa].',
      ],
      [
        'Depuração de H₂S (E5)',
        '2 colunas em série (lead-lag) PVC DN 150 mm × 1,0 m com óxido de ferro (Fe₂O₃, 4–5 kg/coluna; autonomia 109–205 dias a 2.000 ppm), sifão de condensado, selo hidráulico, corta-chama e bolsa de 4–5 m³ (Embrapa / SARE) [estimativa].',
      ],
      [
        'Biofertilizante',
        'Efluente estabilizado direcionado por gravidade ao núcleo Sisteminha e às quadras de rotação.',
      ],
    ],
  },
  {
    t: '07 · Agroecologia e pomar',
    tag: `${fmtPt(agroTotal)} m²`,
    items: [
      [
        'Quadras de rotação',
        `${sm.quadras.count} quadras de ${sm.quadras.w} × ${sm.quadras.d} m (${fmtPt(sm.quadras.eachArea)} m² cada, ${fmtPt(sm.quadras.totalArea)} m² no total, bloco ${quadrasBox.w} × ${quadrasBox.d} m com caminhos de 5 m). Q1 fixadores, Q2 tubérculos, Q3 milho/abóbora, Q4 adubação verde (Conab 2025/26).`,
      ],
      [
        'Horta intensiva',
        `5 canteiros no núcleo Sisteminha (${nucleo.w} × ${nucleo.d} m = ${fmtPt(nucleo.area)} m²), irrigados por gotejo com a água dos ${TANKS.length} tanques (Embrapa).`,
      ],
      [
        'Farmácia viva',
        'Ora-pro-nóbis em 120 m de cerca viva, boldo, guaco, erva-baleeira, açafrão e gengibre.',
      ],
      [
        'Pomar consorciado',
        `${pomar.w} × ${pomar.d} m (${fmtPt(pomar.area)} m²) ao sul do núcleo Sisteminha, com citros, abacate, acerola, banana, jabuticaba e amora.`,
      ],
      [
        'Estufa arqueada',
        `${estufa.w} × ${fmtPt(estufa.d)} m (${fmtPt(estufa.area)} m²) ao norte da estrada, com bancadas em níveis, tomate protegido (10,2 kg/m²/ciclo, Pesagro) e sala estéril integrada para cogumelos.`,
      ],
    ],
  },
  {
    t: '08 · Extração e silvicultura',
    tag: `${fmtPt(extracaoTotal)} m²`,
    items: [
      [
        'Bambuzal',
        `${bambu.w} × ${bambu.d} m (${fmtPt(bambu.area)} m²) de Guadua angustifolia e Dendrocalamus asper na borda sul, touceiras a cada 6 m (~120 colmos/ano) [estimativa].`,
      ],
      [
        'Silvicultura energética',
        `${silvi.w} × ${silvi.d} m (${fmtPt(silvi.area)} m²) de eucalipto (espaçamento 3 × 2 m, talhadia de 4 anos), cedrinho e pinus no canto sudoeste para lenha do forno e engenho.`,
      ],
      [
        'Jazida de argila',
        `${jazida.w} × ${jazida.d} m (${fmtPt(jazida.area)} m²) de argila refratária ao norte do engenho, com forno de tijolos e areia de quartzo.`,
      ],
    ],
  },
  {
    t: '09 · Geração de energia (E1–E3)',
    tag: '~200 kWp FV',
    items: [
      [
        'Demanda elétrica e térmica (E1)',
        'Cargas T1 essenciais: 136,5 kWh/dia; T1+T2: 310,4 kWh/dia; total com T3: 444 kWh/dia elétricos (pico 53 kW) e 141 kWh/dia térmicos [estimativa].',
      ],
      [
        'Solar fotovoltaica (E3)',
        'Telhados orientados ao norte (≈ 200 kWp no projeto E3, incluindo 48 painéis de 21,6 kWp no engenho). Validado na série diária NASA POWER 2005–2024 (7.305 dias, PR = 0,75): déficit máximo em 20 anos sobre T1 = 72,4 kWh (0 dias zerados) [estimativa].',
      ],
      [
        'Micro-hidro e vento (E2/E3)',
        'Córrego de cabeceira (estimado em 0,5–40 kWh/dia; vazão e queda a medir em campo) e torre eólica de 14 m como complemento [estimativa].',
      ],
      [
        'Gasogênio emergencial (E5)',
        'Reator downdraft (eucalipto/bambu, 18–22% CO = 167× IDLH) exclusivamente ao ar livre sob telheiro de 10–15 m² em depressão, a ≥ 15–20 m a sotavento, com detector de CO (35/200 ppm) (FAO 72 / IISc).',
      ],
    ],
  },
  {
    t: '10 · Armazenamento de energia e gases (E4–E5)',
    tag: '450 kWh elét. + 464 kWh térm.',
    items: [
      [
        'Banco A — LFP externo (E4/E5)',
        '300 kWh úteis (375 kWh nominais, DoD 80%, 4 racks) em abrigo externo ventilado de 15 m² fora do bunker, com afastamento ≥ 10–15 m, alívio de deflagração NFPA 68 e exaustão ≥ 300–600 m³/h NFPA 69/855 contra H₂ e HF [estimativa].',
      ],
      [
        'Banco B — OPzS no bunker (E4/E5)',
        `150 kWh úteis (300 kWh nominais, DoD 50%) + 75 kWh secos de reserva de décadas na sala de baterias (${Math.round(ba['Baterias'])} m², 50 m² ocupados). 2× exaustores Ex N+1 de 200 m³/h (EN IEC 62485-2:2018), plugues AquaGen e proibição de boost em modo QBRN. Total ativo: 450 kWh úteis (3,3 dias de T1) [estimativa].`,
      ],
      [
        'Armazenamento térmico (E4)',
        '2 × 4 m³ (8 m³) de água quente isolada = 464 kWh úteis a ΔT = 50 K (3,3 dias para piscina, sauna e banho) no galpão técnico; areia quente 300–500 °C fica como opcional externo [estimativa].',
      ],
      [
        'Eletrólise H₂/O₂ externa (E5)',
        'Gera 5,4 kg O₂/dia e 0,68 kg H₂/dia (35–37 kWh/dia, 6,08 L H₂O/dia, NREL 70380) em abrigo aberto externo (ISO 22734 / NFPA 2), com rack de 12 cilindros 50 L @ 200 bar (8,78 kg H₂ / 293 kWh PCI). Proibido H₂ pressurizado no subsolo [estimativa].',
      ],
    ],
  },
  {
    t: '11 · Hidrologia e água',
    tag: `≥ 22 m³ bunker · ${Math.round(ba['Água'])} m²`,
    items: [
      [
        'Poços artesianos e chuva',
        '5 poços artesianos (65 a 110 m, bombas 48 V DC) e captação pluvial dos telhados, preservando o córrego com recuo C2 de 5 m.',
      ],
      [
        'Reserva do bunker',
        `Sala de água de ${Math.round(ba['Água'])} m² com 4 cisternas (≥ 22 m³ potáveis dedicados ao bunker; a eletrólise consome 547 L em 90 dias, 2,5% da reserva) + ETA, osmose reversa e UV-C [estimativa].`,
      ],
      [
        'Reúso na superfície',
        `${TANKS.length} tanques de 10 m³ do Sisteminha, lago de reúso de 120 m² e reaproveitamento dos efluentes tratados na horta e lavouras.`,
      ],
    ],
  },
  {
    t: '12 · Telecomunicações e sensoriamento',
    tag: 'OpSec + E5',
    items: [
      [
        'Links e torre de 14 m',
        '3 links externos redundantes + terminal satelital na torre de 14 m (mantida para antenas e tomada de ar; armazenamento gravitacional descartado como banco elétrico principal em E3).',
      ],
      [
        'Malha de longo alcance',
        'Antenas HF/VHF e LoRaWAN com criptografia AES-256 e mascaramento de tráfego na borda.',
      ],
      [
        'Sensoriamento de segurança',
        '40 geofones sísmicos no perímetro + detectores de H₂ (0,4% / 1,0% LIE), CO (35/200 ppm) e CO₂ intertravados à Aura Core.',
      ],
    ],
  },
  {
    t: '13 · Estrutura do bunker (fixa-60×30)',
    tag: `1 nível · ${fmtPt(bk.innerArea)} m²`,
    items: [
      [
        'Geometria (B1)',
        `Nível único ${bk.innerD} × ${bk.innerW} m internos livres (${fmtPt(bk.innerArea)} m², ${bk.roomsCount} ambientes; ${bk.outerD} × ${bk.outerW} m externos = ${fmtPt(bk.outerArea)} m² com casca Opção 4 de ${fmtPt(bk.wall, 2)} m), piso a ${bk.floor} m, pé-direito ${bk.height} m, topo a ${bk.roof} m. Dimensionado para 7 pessoas por tempo indefinido.`,
      ],
      [
        'Circulação e acessos',
        `Galeria central (${Math.round(ba['Galeria'])} m²) e ramal (${Math.round(ba['Ramal'])} m²), escada de emergência (${Math.round(ba['Escada de emergência'])} m²), monta-carga (${Math.round(ba['Monta-carga'])} m²) sob a Casa Grande e saída 2 (${Math.round(ba['Saída 2'])} m²).`,
      ],
      [
        'Iluminação natural (B4)',
        `${SOLAR_TUBES.length} tubos solares com heliostat na superfície (estar ×2, suítes, quartos e hidroponia) e fibra óptica com ${FIBER_RUNS.diffusers.length} difusores na galeria e no ramal (MDPI 2023).`,
      ],
      [
        'Pré-obra geotécnica',
        `Verificação do lençol freático a ${bk.floor} m (8 furos + 2 piezômetros Casagrande), concreto com barita/cristalizante, gaiola de Faraday e 2 portas estanques balísticas [estimativa].`,
      ],
    ],
  },
  {
    t: '14 · Técnico · Datacenter Aura',
    tag: `${Math.round(ba['Datacenter'])} m² · 2,45 kW`,
    items: [
      [
        'Tanques de imersão',
        `Sala de ${Math.round(ba['Datacenter'])} m² com 6 tanques de óleo mineral dielétrico e 5 racks (4,2 PB offline em ZFS, ruído próximo de 0 dB) [estimativa].`,
      ],
      [
        'Reaproveitamento térmico',
        'Trocadores de calor aproveitam o calor residual do óleo a 48 °C.',
      ],
      [
        'Aura Core',
        'Cluster local offline para telemetria de energia, gases (H₂/CO/CO₂), água, sensores sísmicos e automação do sítio.',
      ],
    ],
  },
  {
    t: '15 · Técnico · Laboratórios',
    tag: `${Math.round(ba['Laboratórios'])} m² · ISO 7`,
    items: [
      [
        'Biossegurança',
        `Área de ${Math.round(ba['Laboratórios'])} m² com cabine classe II tipo B2, exaustão total e duplo HEPA.`,
      ],
      ['Análise', 'qPCR de 96 poços e cromatografia UHPLC-MS/MS recalibrada.'],
      [
        'Preparo',
        'Rotavapor, centrífuga refrigerada e biorreatores de 10 L com controle térmico fino.',
      ],
    ],
  },
  {
    t: '16 · Técnico · Sala limpa',
    tag: `${Math.round(ba['Sala limpa'])} m² · ISO 5`,
    items: [
      [
        'Mesa óptica',
        `Área de ${Math.round(ba['Sala limpa'])} m² com mesa de granito negro sobre bolsões pneumáticos.`,
      ],
      ['Litografia', 'Projetor DLP UV de 365 nm sem máscara para pastilhas de 100 mm.'],
      [
        'Processo',
        'Spin coater de 8.000 RPM, forno de quartzo de 1.200 °C e câmara RIE de 13,56 MHz.',
      ],
    ],
  },
  {
    t: '17 · Técnico · Suporte de vida, hidroponia e oficina',
    tag: `${fmtPt(tecProducaoArea)} m²`,
    items: [
      [
        'Ventilação e depuração CO₂ (E5)',
        `Sala de suporte (${Math.round(ba['Suporte de vida'])} m², 51 m² ocupados): 3 modos (normal 250–350 m³/h; QBRN +30 a +50 Pa; hermético) com 4 leitos regenerativos de zeólita 13X (0,4–0,8 kW) + backup em cal sodada (20,42 kg/dia; 612 kg para 30 d) e 13 cilindros O₂ (buffer 30 d; NASA OCHMO-TB-002 / Sofnolime 797) [estimativa].`,
      ],
      [
        'Hidroponia 3 níveis (B4)',
        `${Math.round(ba['Hidroponia'])} m² com 6 racks em 3 níveis visíveis (100 m² de dossel: 40 m² sustento + 60 m² ervas de alto valor), LEDs full-spectrum e tubo solar dedicado (UnB / Thunder Said Energy).`,
      ],
      [
        'Despensa, adega e oficina',
        `Despensa 90 dias de ${Math.round(ba['Despensa 90 dias'])} m² (estoque para 7–12 pessoas + 4 silos herméticos de grãos), adega/queijaria de ${Math.round(ba['Adega e queijaria'])} m² e oficina maker de ${Math.round(ba['Oficina maker'])} m² (CNC, torno, impressoras 3D e eletrônica).`,
      ],
    ],
  },
  {
    t: '18 · Habitação · 7 pessoas',
    tag: `${fmtPt(habArea)} m²`,
    items: [
      [
        'Suíte cyberpunk do Mestre',
        `${Math.round(ba['Suíte cyberpunk do Mestre'])} m²: closet, estação dev com 3 telas curvas, mesa holográfica, lounge, fliperama, parede aquário, cama-casulo redonda com neon e tubo solar.`,
      ],
      [
        'Suíte dos pais',
        `${Math.round(ba['Suíte dos pais'])} m² com banheiro privativo, cama king, leitura, adega, TV e tubo solar.`,
      ],
      [
        'Irmã, sobrinha e convidado',
        `Três quartos com banheiro privativo e tubo solar: irmã (${Math.round(ba['Quarto da irmã'])} m²), sobrinha (${Math.round(ba['Quarto da sobrinha'])} m²) e convidado com beliche (${Math.round(ba['Quarto do convidado'])} m²).`,
      ],
      [
        'Estar, cinema e enfermaria',
        `Estar, jantar e cozinha de ${Math.round(ba['Estar, jantar e cozinha'])} m² com ilha, fogão de indução 4 bocas e 2 tubos solares; cinema e jogos de ${Math.round(ba['Cinema e jogos'])} m²; enfermaria de ${Math.round(ba['Enfermaria'])} m² com 2 leitos.`,
      ],
      [
        'Iluminação',
        `LED circadiano CRI 98 (2.200–5.500 K) integrado aos ${SOLAR_TUBES.length} tubos solares e fibra óptica nos corredores.`,
      ],
    ],
  },
  {
    t: '19 · Defesa passiva',
    tag: 'Sem muros',
    items: [
      [
        'Infrassom',
        'Transdutores de 18,9 Hz nas trilhas de mata, acionados por telemetria sísmica.',
      ],
      [
        'Alarme biológico',
        'Cinturão vivo de ora-pro-nóbis no perímetro e seis colmeias na borda leste do pomar.',
      ],
      [
        'Geofones',
        '40 sensores piezoelétricos enterrados a 40 cm que distinguem passos humanos de fauna.',
      ],
    ],
  },
  {
    t: '20 · Operação e pessoal',
    tag: 'Escala 4x3',
    items: [
      ['Equipe', 'Mínimo de 2 funcionários e máximo recomendado de 4 a 5 na superfície.'],
      [
        'Automação',
        'Válvulas solenóides, bombas, irrigação por timer, elevador e monitoramento de gases/energia pela Aura Core.',
      ],
      [
        'Manutenção',
        'Datacenter semanal/semestral, laboratórios mensal/anual, sala limpa diária, filtros Fe₂O₃ e suporte de vida semanais.',
      ],
      [
        'Trabalho humano',
        'Manejo animal, colheita, usinagem fina, protocolos de laboratório e limpeza.',
      ],
    ],
  },
  {
    t: '21 · Núcleo Sisteminha Embrapa',
    tag: `${fmtPt(nucleo.area)} m²`,
    items: [
      [
        'Tanques',
        `${TANKS.length} tanques redondos de 4,4 m (10 m³) em placas de concreto, sobre terreno plano de ${nucleo.w} × ${nucleo.d} m, perto da energia e dos poços, sem árvores ao redor (Embrapa).`,
      ],
      [
        'Biofiltro e sedimentador',
        'Baldes de 20 L ao lado de cada tanque, com bomba, retorno por gravidade e sifão do lodo para a composteira.',
      ],
      [
        'Horta',
        '5 canteiros irrigados por gotejo com a água dos tanques (alface, couve, tomate, beterraba e temperos).',
      ],
      [
        'Aves, composteira e minhocário',
        'Galinheiro de poedeiras, trator móvel de corte, 3 baias de composto e 8 canteiros de minhoca integrados ao módulo.',
      ],
      [
        'Mosca-soldado',
        'Galpão de larvas que recicla restos orgânicos em proteína para peixes e aves.',
      ],
      [
        'Separação de suínos',
        'Seguindo a recomendação da Embrapa, suínos e caprinos ficam fora do módulo, nos terraços do biodigestor a oeste.',
      ],
    ],
  },
  {
    t: '22 · Estrada e porteira',
    tag: `${estrada.w} × ${estrada.d} m`,
    items: [
      [
        'Porteira',
        'Dois pilares de pedra de 3,6 m no eixo central leste (z = 0), travessa de madeira, placa “Sítio Vale do Café” e duas folhas abertas.',
      ],
      [
        'Traçado',
        `Eixo reto leste-oeste de ${estrada.w} × ${estrada.d} m (${fmtPt(estrada.area)} m²), separando a ala sul (Casa Grande, Sisteminha, animais, pomar) da ala norte (estufa, galpão, engenho, quadras).`,
      ],
      [
        'Acesso técnico',
        'Acesso direto pela estrada ao galpão técnico, à escadaria da Casa Grande e ao portão sul do engenho.',
      ],
    ],
  },
  {
    t: '23 · Orientação solar (lat. 22,4° S)',
    tag: 'Norte = frente',
    items: [
      [
        'Convenção',
        'O norte aponta para a frente da maquete (bússola no canto). Sol ao meio-dia: 44° no inverno, 68° nos equinócios e quase a pino no verão.',
      ],
      [
        'Painéis',
        'Telhado do engenho com água de 30° voltada ao norte (e telhados FV do conjunto a 22° norte na E3): ganho máximo no inverno sem sombreamento.',
      ],
      [
        'Casa Grande',
        'Varanda e sala ao norte voltadas para a estrada, com beiral de 1,8 m que sombreia no verão e admite o sol de inverno.',
      ],
      [
        'Núcleo Sisteminha',
        'Sem árvores sobre os tanques nem sobre a laje do bunker; pomar ao sul com média de apenas 0,2 h de sombra no inverno (conferência solar B0).',
      ],
      [
        'Estufa e quadras',
        'Estufa com cumeeira leste-oeste ao norte da estrada e 4 quadras com 0,0 h de sombra no inverno.',
      ],
      [
        'Bambu e eucalipto',
        'Na borda sul da gleba: a sombra cai para fora e não atinge as lavouras.',
      ],
    ],
  },
  {
    t: '24 · Quadro de áreas e perímetros',
    tag: `Gleba ${fmtPt(sm.gleba.area)} m²`,
    items: [
      [
        'Gleba',
        `${sm.gleba.w} × ${sm.gleba.d} m · ${fmtPt(sm.gleba.area)} m² · perímetro ${sm.gleba.perim} m`,
      ],
      [
        'Casa Grande',
        `${CASA.w} × ${CASA.d} m · ${casaArea} m² · ${casaPerim} m (+ sobrado ${sobradoArea} m²). Cozinha ${cozinhaArea} m², despensa ${despensaCasaArea} m². Varanda ${CASA.w} × ${CASA.porchD} m (${varandaArea} m²). Puxadinho da piscina ${CASA.poolW} × ${CASA.poolD} m (${piscinaArea} m²)`,
      ],
      [
        'Engenho e Galpão',
        `Engenho ${eng.w} × ${eng.d} m (${fmtPt(eng.area)} m² · ${eng.perim} m). Galpão técnico ${galpao.w} × ${galpao.d} m (${fmtPt(galpao.area)} m² · ${galpao.perim} m)`,
      ],
      [
        'Animais e biodigestor',
        `${curral.w} × ${curral.d + bio.d} m · ${fmtPt(animaisTotal)} m² · ${animaisPerim} m em 2 terraços (curral ${fmtPt(curral.area)} m² + biodigestor ${fmtPt(bio.area)} m²)`,
      ],
      [
        'Núcleo Sisteminha',
        `${nucleo.w} × ${nucleo.d} m · ${fmtPt(nucleo.area)} m² · ${nucleo.perim} m. ${TANKS.length} tanques de 10 m³ · horta · galinheiro · lago de reúso 120 m²`,
      ],
      [
        'Estufa',
        `${estufa.w} × ${fmtPt(estufa.d)} m · ${fmtPt(estufa.area)} m² · ${estufa.perim} m`,
      ],
      [
        'Quadras',
        `${sm.quadras.count} × (${sm.quadras.w} × ${sm.quadras.d} m) = ${fmtPt(sm.quadras.totalArea)} m² · ${sm.quadras.eachPerim} m de perímetro cada (bloco ${quadrasBox.w} × ${quadrasBox.d} m)`,
      ],
      [
        'Pomar, bambu e mata',
        `Pomar ${pomar.w} × ${pomar.d} m (${fmtPt(pomar.area)} m²). Bambuzal ${bambu.w} × ${bambu.d} m (${fmtPt(bambu.area)} m²). Silvicultura ${silvi.w} × ${silvi.d} m (${fmtPt(silvi.area)} m²)`,
      ],
      ['Jazida', `${jazida.w} × ${jazida.d} m · ${fmtPt(jazida.area)} m² · ${jazida.perim} m`],
      [
        'Estrada de cascalho',
        `${estrada.w} m de eixo × ${estrada.d} m · ${fmtPt(estrada.area)} m²`,
      ],
      [
        'Bunker',
        `1 nível de ${bk.innerD} × ${bk.innerW} m = ${fmtPt(bk.innerArea)} m² (${bk.outerD} × ${bk.outerW} m externos com casca de ${fmtPt(bk.wall, 2)} m). ${bunkerAreaSummary()} m²`,
      ],
      [
        'Fontes e nota',
        'Fontes: Embrapa, Pesagro, IEA-SP, Conab 2025/26, UnB, NASA POWER 2005–2024, NASA OCHMO-TB-002, EN IEC 62485-2, NFPA 2/68/69/855, ISO 22734, NREL 70380, FAO 72 e MDPI 2023. Itens marcados com [estimativa] aguardam medição/laudo em campo.',
      ],
    ],
  },
  {
    t: '25 · Cronograma de implantação',
    tag: '6 meses [estimativa]',
    items: [
      [
        'Mês 1',
        'Campanha geotécnica (8 furos + 2 piezômetros), documentação e restauro do engenho.',
      ],
      [
        'Mês 2',
        'Escavação e estrutura da casca do bunker 60 × 30 m com drenagem e impermeabilização.',
      ],
      ['Mês 3', 'Isolamento termoacústico, divisórias internas, 8 tubos solares e fibra óptica.'],
      [
        'Mês 4',
        'Instalação do datacenter, laboratórios, sala limpa, OPzS, LFP externo e eletrólise H₂/O₂.',
      ],
      [
        'Mês 5',
        'Zootecnia em terraços, biodigestor com Fe₂O₃, Sisteminha, estufa e quadras de rotação.',
      ],
      ['Mês 6', 'Comissionamento do cluster Aura OS, testes de gases/QBRN e entrada em operação.'],
    ],
  },
];
