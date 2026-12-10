/* Validação dos dados e das cotas na carga. Devolve a lista de problemas (vazia = tudo certo). */
import { SECTORS } from './sectors.js';
import { LABELS } from './labels.js';
import { ROOMS } from './rooms.js';
import { PLOTS } from './crops.js';
import { FPSPOT } from './fpspots.js';
import { AURA } from './aura.js';
import { LOT, BUNKER, BUNKER_INNER, CASA, CASA_ORIGIN } from '../config/dimensions.js';
import {
  fmtPt,
  bunkerRoomsTotal,
  bunkerRoomAreas,
  AREA_LABELS,
  casaGroundTotal,
  casaUpperTotal,
  casaRoomAreas,
  siteMetrics,
} from './areas.js';
import { BOM } from './bom.js';

const LEVELS = ['s', 'u', 'a'];
/* Camada do rótulo = grupo da cena que o contém (ver main.js): superfície, subsolo, telhados, casa, engenho, sobrado. */
const LABEL_LAYERS = ['s', 'u', 'c', 'b', 'i', 'e', 'U'];
const EPS = 1e-9;
const OBSOLETE_TEXT = ['40 × 35', '1.400 m²', '320 kWh', 'B1b: texto a reescrever'];

function checkDimensions(problems) {
  const { x1, x2, z1, z2, wall } = BUNKER;
  const inner = BUNKER_INNER;
  const pairs = [
    ['x1', inner.x1, x1 + wall],
    ['x2', inner.x2, x2 - wall],
    ['z1', inner.z1, z1 + wall],
    ['z2', inner.z2, z2 - wall],
  ];
  pairs.forEach(([n, got, want]) => {
    if (Math.abs(got - want) > EPS)
      problems.push('BUNKER_INNER.' + n + ' = ' + got + ', esperado ' + want);
  });
  if (x1 < LOT.x1 || x2 > LOT.x2 || z1 < LOT.z1 || z2 > LOT.z2)
    problems.push('bunker fora da gleba');
  const cx1 = CASA_ORIGIN.x - CASA.hx;
  const cx2 = CASA_ORIGIN.x + CASA.hx + CASA.poolW;
  const cz1 = CASA_ORIGIN.z - CASA.hz;
  const cz2 = CASA_ORIGIN.z + CASA.hz + CASA.porchD;
  if (cx1 < LOT.x1 || cx2 > LOT.x2 || cz1 < LOT.z1 || cz2 > LOT.z2)
    problems.push('Casa Grande fora da gleba');
}

function checkSectors(problems) {
  const keys = new Set();
  SECTORS.forEach((s) => {
    if (keys.has(s.k)) problems.push('setor repetido: ' + s.k);
    keys.add(s.k);
    if (!s.n || !s.d) problems.push('setor sem nome/texto: ' + s.k);
    if (!Array.isArray(s.f) || s.f.length !== 3 || s.f.some((v) => !Number.isFinite(v)))
      problems.push('setor ' + s.k + ': foco f inválido');
    if (![s.ry, s.rx, s.z].every(Number.isFinite))
      problems.push('setor ' + s.k + ': câmera inválida');
  });
}

function checkLabels(problems) {
  LABELS.forEach((l) => {
    if (!l.t) problems.push('rótulo sem título');
    if (!Array.isArray(l.p) || l.p.length !== 3 || l.p.some((v) => !Number.isFinite(v)))
      problems.push('rótulo ' + l.t + ': posição inválida');
    if (!LABEL_LAYERS.includes(l.L)) problems.push('rótulo ' + l.t + ': camada inválida ' + l.L);
  });
}

function checkRooms(problems) {
  ROOMS.forEach(([name, x1, z1, x2, z2, lvl]) => {
    if (!(x1 < x2 && z1 < z2)) problems.push('cômodo ' + name + ': área vazia ou invertida');
    if (!LEVELS.includes(lvl)) problems.push('cômodo ' + name + ': nível inválido ' + lvl);
    if (
      lvl === 'u' &&
      (x1 < BUNKER_INNER.x1 || x2 > BUNKER_INNER.x2 || z1 < BUNKER_INNER.z1 || z2 > BUNKER_INNER.z2)
    )
      problems.push('cômodo ' + name + ' fora do bunker');
  });
}

/* Os cômodos do bunker devem ladrilhar o interior livre (BUNKER_INNER = 30 × 60 m), sem folga nem sobreposição. */
function checkBunkerTiling(problems) {
  const inner = (BUNKER_INNER.x2 - BUNKER_INNER.x1) * (BUNKER_INNER.z2 - BUNKER_INNER.z1);
  const total = bunkerRoomsTotal();
  if (Math.abs(total - inner) > 0.5)
    problems.push(
      'cômodos do bunker somam ' + total.toFixed(1) + ' m², pegada tem ' + inner.toFixed(1) + ' m²',
    );
}

/* Os cômodos da Casa Grande devem ladrilhar exatamente 25 × 20 m em cada pavimento. */
function checkCasaTiling(problems) {
  const target = CASA.w * CASA.d;
  const gTotal = casaGroundTotal();
  const uTotal = casaUpperTotal();
  if (Math.abs(gTotal - target) > 0.5)
    problems.push('térreo da Casa soma ' + gTotal.toFixed(1) + ' m², esperado ' + target + ' m²');
  if (Math.abs(uTotal - target) > 0.5)
    problems.push('sobrado da Casa soma ' + uTotal.toFixed(1) + ' m², esperado ' + target + ' m²');
}

function checkSurfaceAreaText(text, problems) {
  const sm = siteMetrics();
  const lots = sm.lots;
  const eng = lots['Engenho 1850'];
  const galpao = lots['Pátio técnico'];
  const estufa = lots['Estufa'];
  const nucleo = lots['Núcleo Sisteminha'];
  const pomar = lots['Pomar'];
  const bambu = lots['Bambuzal'];
  const silvi = lots['Silvicultura'];
  const jazida = lots['Jazida de argila'];
  const estrada = lots['Estrada'];
  const checks = [
    `Engenho ${eng.w} × ${eng.d} m (${fmtPt(eng.area)} m²`,
    `Galpão técnico ${galpao.w} × ${galpao.d} m (${fmtPt(galpao.area)} m²`,
    `${nucleo.w} × ${nucleo.d} m · ${fmtPt(nucleo.area)} m²`,
    `${estufa.w} × ${fmtPt(estufa.d)} m · ${fmtPt(estufa.area)} m²`,
    `${sm.quadras.count} × (${sm.quadras.w} × ${sm.quadras.d} m) = ${fmtPt(sm.quadras.totalArea)} m²`,
    `Pomar ${pomar.w} × ${pomar.d} m (${fmtPt(pomar.area)} m²)`,
    `Bambuzal ${bambu.w} × ${bambu.d} m (${fmtPt(bambu.area)} m²)`,
    `Silvicultura ${silvi.w} × ${silvi.d} m (${fmtPt(silvi.area)} m²)`,
    `${jazida.w} × ${jazida.d} m · ${fmtPt(jazida.area)} m²`,
    `${estrada.w} m de eixo × ${estrada.d} m · ${fmtPt(estrada.area)} m²`,
  ];
  checks.forEach((expected) => {
    if (!text.includes(expected))
      problems.push('memorial da superfície: esperado "' + expected + '"');
  });
}

/* O memorial do bunker, da Casa Grande e da superfície deve citar as áreas reais da geometria. */
function checkAreaText(problems) {
  const chapter = BOM.find((c) => c.t.includes('Quadro de áreas'));
  const text = chapter ? JSON.stringify(chapter.items) : '';
  const areas = bunkerRoomAreas();
  Object.entries(AREA_LABELS).forEach(([room, label]) => {
    const expected = label + ' ' + Math.round(areas[room]);
    if (!text.includes(expected)) problems.push('memorial do bunker: esperado "' + expected + '"');
  });
  const casaAreas = casaRoomAreas();
  const casaChecks = [
    CASA.w + ' × ' + CASA.d + ' m · ' + Math.round(casaGroundTotal()) + ' m²',
    'Varanda ' +
      CASA.w +
      ' × ' +
      CASA.porchD +
      ' m (' +
      Math.round(casaAreas['Varanda e escadaria']) +
      ' m²)',
    'Puxadinho da piscina ' +
      CASA.poolW +
      ' × ' +
      CASA.poolD +
      ' m (' +
      Math.round(casaAreas['Piscina coberta']) +
      ' m²)',
  ];
  casaChecks.forEach((expected) => {
    if (!text.includes(expected)) problems.push('memorial da Casa: esperado "' + expected + '"');
  });
  checkSurfaceAreaText(text, problems);
  const allText = JSON.stringify([BOM, SECTORS, LABELS, AURA]);
  OBSOLETE_TEXT.forEach((stale) => {
    if (allText.includes(stale)) problems.push('texto obsoleto encontrado: "' + stale + '"');
  });
  if (!allText.includes('[estimativa]')) problems.push('memorial sem marcação [estimativa]');
}

function checkPlots(problems) {
  PLOTS.forEach((p) => {
    const area = (p.x2 - p.x1) * (p.z2 - p.z1);
    if (area !== 750) problems.push('quadra ' + p.n + ': ' + area + ' m² (esperado 750)');
    if (p.x1 < LOT.x1 || p.x2 > LOT.x2 || p.z1 < LOT.z1 || p.z2 > LOT.z2)
      problems.push('quadra ' + p.n + ' fora da gleba');
  });
}

function checkSpots(problems) {
  Object.entries(FPSPOT).forEach(([name, s]) => {
    if (![s.x, s.z, s.yaw].every(Number.isFinite) || !LEVELS.includes(s.lvl))
      problems.push('ponto ' + name + ' inválido');
  });
}

export function validateData() {
  const problems = [];
  checkDimensions(problems);
  checkSectors(problems);
  checkLabels(problems);
  checkRooms(problems);
  checkBunkerTiling(problems);
  checkCasaTiling(problems);
  checkAreaText(problems);
  checkPlots(problems);
  checkSpots(problems);
  return problems;
}
