/* Áreas e dimensões derivadas da geometria dos cômodos e lotes (fonte única: ROOMS, PLOTS, dimensions). */
import { ROOMS } from './rooms.js';
import { PLOTS } from './crops.js';
import { LOT, BUNKER, BUNKER_INNER, BFL, BWH } from '../config/dimensions.js';

const area = ([, x1, z1, x2, z2]) => (x2 - x1) * (z2 - z1);
const byName = (name) => ROOMS.find((r) => r[0] === name);

/** Formata número em pt-BR (separador de milhar "." e decimal "," sem zeros extras). */
export function fmtPt(n, decimals = 1) {
  const rounded = Math.round(n * 10 ** decimals) / 10 ** decimals;
  const [intPart, decPart] = String(rounded).split('.');
  const withDots = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return decPart ? `${withDots},${decPart}` : withDots;
}

export const CASA_GROUND_ROOMS = [
  'Cozinha de serviço',
  'Copa',
  'Capela',
  'Sala de jantar',
  'Sala de visitas',
  'Hall e escadaria',
  'Despensa de catástrofe',
  'Banheiros coletivos',
  'Escritório',
];

export const CASA_UPPER_ROOMS = [
  'Suíte A',
  'Suíte B',
  'Escada',
  'Suíte C',
  'Suíte D',
  'Corredor do sobrado',
  'Suíte E',
  'Sala íntima',
  'Suíte F',
];

export const SURFACE_ROOMS = [
  'Engenho 1850',
  'Pátio técnico',
  'Curral',
  'Biodigestor',
  'Estufa',
  'Núcleo Sisteminha',
  'Jazida de argila',
  'Quadras de rotação',
  'Pomar',
  'Bambuzal',
  'Silvicultura',
  'Estrada',
];

/* Áreas da Casa Grande derivadas dos retângulos em ROOMS (m²). */
export function casaRoomAreas() {
  const out = {};
  const list = [
    ...CASA_GROUND_ROOMS,
    ...CASA_UPPER_ROOMS,
    'Varanda e escadaria',
    'Piscina coberta',
  ];
  list.forEach((name) => {
    const r = byName(name);
    if (r) out[name] = Math.round(area(r) * 10) / 10;
  });
  return out;
}

export function casaGroundTotal() {
  return CASA_GROUND_ROOMS.reduce((sum, name) => {
    const r = byName(name);
    return sum + (r ? area(r) : 0);
  }, 0);
}

export function casaUpperTotal() {
  return CASA_UPPER_ROOMS.reduce((sum, name) => {
    const r = byName(name);
    return sum + (r ? area(r) : 0);
  }, 0);
}

/* Métricas { w, d, area, perim } de qualquer retângulo listado em ROOMS. */
export function roomMetrics(name) {
  const r = byName(name);
  if (!r) return null;
  const w = Math.round((r[3] - r[1]) * 10) / 10;
  const d = Math.round((r[4] - r[2]) * 10) / 10;
  return {
    w,
    d,
    area: Math.round(w * d * 10) / 10,
    perim: Math.round(2 * (w + d) * 10) / 10,
  };
}

/* Métricas derivadas da gleba, dos lotes de superfície, das quadras e do bunker. */
export function siteMetrics() {
  const lots = {};
  SURFACE_ROOMS.forEach((name) => {
    const m = roomMetrics(name);
    if (m) lots[name] = m;
  });
  const glebaW = LOT.x2 - LOT.x1;
  const glebaD = LOT.z2 - LOT.z1;
  const plot0 = PLOTS[0];
  const plotW = plot0.x2 - plot0.x1;
  const plotD = plot0.z2 - plot0.z1;
  const innerW = BUNKER_INNER.x2 - BUNKER_INNER.x1;
  const innerD = BUNKER_INNER.z2 - BUNKER_INNER.z1;
  const outerW = BUNKER.x2 - BUNKER.x1;
  const outerD = BUNKER.z2 - BUNKER.z1;
  return {
    gleba: {
      w: glebaW,
      d: glebaD,
      area: glebaW * glebaD,
      ha: (glebaW * glebaD) / 10000,
      perim: 2 * (glebaW + glebaD),
    },
    lots,
    quadras: {
      count: PLOTS.length,
      w: plotW,
      d: plotD,
      eachArea: plotW * plotD,
      totalArea: PLOTS.reduce((s, p) => s + (p.x2 - p.x1) * (p.z2 - p.z1), 0),
      eachPerim: 2 * (plotW + plotD),
    },
    bunker: {
      innerW,
      innerD,
      innerArea: innerW * innerD,
      outerW,
      outerD,
      outerArea: outerW * outerD,
      wall: BUNKER.wall,
      floor: BFL,
      height: BWH,
      roof: BFL + BWH,
      roomsCount: ROOMS.filter((r) => r[5] === 'u').length,
    },
  };
}

/* Cômodos do bunker: { nome: m² }. */
export function bunkerRoomAreas() {
  const out = {};
  ROOMS.filter((r) => r[5] === 'u').forEach((r) => {
    out[r[0]] = Math.round(area(r) * 10) / 10;
  });
  return out;
}

/* Soma das áreas dos cômodos do bunker (m²). */
export function bunkerRoomsTotal() {
  return ROOMS.filter((r) => r[5] === 'u').reduce((sum, r) => sum + area(r), 0);
}

/* Rótulo curto de cada cômodo do bunker, como aparece no memorial (BOM). */
export const AREA_LABELS = {
  'Suíte cyberpunk do Mestre': 'Mestre',
  'Suíte dos pais': 'pais',
  'Quarto da irmã': 'irmã',
  'Quarto da sobrinha': 'sobrinha',
  'Quarto do convidado': 'convidado',
  'Estar, jantar e cozinha': 'estar',
  'Despensa 90 dias': 'despensa',
  'Cinema e jogos': 'cinema',
  Hidroponia: 'hidroponia',
  'Oficina maker': 'oficina',
  'Adega e queijaria': 'adega',
  Enfermaria: 'enfermaria',
  Datacenter: 'datacenter',
  Laboratórios: 'laboratórios',
  'Sala limpa': 'sala limpa',
  'Suporte de vida': 'suporte',
  Baterias: 'baterias',
  Água: 'água',
};

/* Lista formatada de áreas dos 18 ambientes principais do bunker para o memorial (BOM). */
export function bunkerAreaSummary() {
  const areas = bunkerRoomAreas();
  return Object.entries(AREA_LABELS)
    .map(([room, label]) => `${label} ${Math.round(areas[room])}`)
    .join(', ');
}
