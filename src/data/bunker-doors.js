/* Topologia de passagens e portas internas do bunker 60×30 (B1d). Módulo puro (sem Three.js/DOM). */
import { BUNKER_PLAN } from './bunker-plan.js';

const EPS = 1e-6;

/* Passagens totalmente abertas (sem divisória entre as duas salas) */
export const OPEN_EDGES = new Set(['galeria|ramal']);

/* Portas definidas por par de salas adjacentes [idA, idB, largura, estilo] */
export const DOOR_SPECS = [
  /* acessos diretos a partir da galeria e ramal */
  ['escada', 'ramal', 1.6, 'metal'],
  ['baterias', 'galeria', 1.4, 'metal'],
  ['suporte', 'galeria', 1.4, 'metal'],
  ['sobrinha', 'galeria', 1.0, 'wood'],
  ['convidado', 'galeria', 1.0, 'wood'],
  ['hidroponia', 'galeria', 1.4, 'metal'],
  ['estar', 'galeria', 3.2, 'open'],
  ['cinema', 'galeria', 1.4, 'wood'],
  ['mestre', 'galeria', 1.2, 'wood'],
  ['oficina', 'galeria', 1.8, 'metal'],
  ['saida2', 'galeria', 2.0, 'metal'],
  ['pais', 'galeria', 1.1, 'wood'],
  /* conexões secundárias — garantem 100% das 23 salas acessíveis sem atravessar quartos */
  ['enfermaria', 'escada', 1.2, 'metal'],
  ['datacenter', 'suporte', 1.2, 'metal'],
  ['hidroponia', 'agua', 1.2, 'metal'],
  ['estar', 'despensa', 1.2, 'wood'],
  ['estar', 'adega', 1.2, 'wood'],
  ['adega', 'despensa', 1.1, 'wood'],
  ['irma', 'adega', 1.0, 'wood'],
  ['oficina', 'limpa', 1.2, 'metal'],
  ['labs', 'limpa', 1.2, 'metal'],
  /* vão para encaixar a porta blindada QBRN já construída em circulation.js */
  ['montacarga', 'saida2', 2.2, 'none'],
];

export function edgeKey(a, b) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

export function computeSharedEdges(salas = BUNKER_PLAN.salas) {
  const edges = [];
  for (let i = 0; i < salas.length; i++) {
    for (let j = i + 1; j < salas.length; j++) {
      const a = salas[i];
      const b = salas[j];
      if (Math.abs(a.x2 - b.x1) < EPS || Math.abs(b.x2 - a.x1) < EPS) {
        const fixed = Math.abs(a.x2 - b.x1) < EPS ? a.x2 : b.x2;
        const lo = Math.max(a.z1, b.z1);
        const hi = Math.min(a.z2, b.z2);
        if (hi - lo > 0.05) {
          edges.push({ axis: 'z', fixed, lo, hi, a: a.id, b: b.id, key: edgeKey(a.id, b.id) });
        }
      }
      if (Math.abs(a.z2 - b.z1) < EPS || Math.abs(b.z2 - a.z1) < EPS) {
        const fixed = Math.abs(a.z2 - b.z1) < EPS ? a.z2 : b.z2;
        const lo = Math.max(a.x1, b.x1);
        const hi = Math.min(a.x2, b.x2);
        if (hi - lo > 0.05) {
          edges.push({ axis: 'x', fixed, lo, hi, a: a.id, b: b.id, key: edgeKey(a.id, b.id) });
        }
      }
    }
  }
  return edges;
}
