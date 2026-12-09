// B1d: valida portas, adjacências e conectividade completa das 23 salas do bunker 60×30.
import { describe, it, expect } from 'vitest';
import { BUNKER_PLAN } from '../../src/data/bunker-plan.js';
import { computeSharedEdges, DOOR_SPECS, OPEN_EDGES } from '../../src/data/bunker-doors.js';

function edgeKey(a, b) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

describe('bunker-rooms (B1d)', () => {
  const edges = computeSharedEdges(BUNKER_PLAN.salas);
  const edgeByKey = new Map(edges.map((e) => [e.key, e]));

  it('todas as portas definidas correspondem a arestas compartilhadas reais e cabem com folga', () => {
    DOOR_SPECS.forEach(([a, b, width]) => {
      const e = edgeByKey.get(edgeKey(a, b));
      expect(e, `aresta ${a} <-> ${b} não encontrada`).toBeDefined();
      expect(e.hi - e.lo, `porta ${a} <-> ${b} larga demais`).toBeGreaterThanOrEqual(width + 0.3);
    });
  });

  it('todas as 23 salas são alcançáveis a partir da galeria (grafo conexo)', () => {
    const adj = new Map(BUNKER_PLAN.salas.map((s) => [s.id, []]));
    const link = (a, b) => {
      adj.get(a).push(b);
      adj.get(b).push(a);
    };
    OPEN_EDGES.forEach((k) => {
      const [a, b] = k.split('|');
      link(a, b);
    });
    DOOR_SPECS.forEach(([a, b]) => link(a, b));

    const seen = new Set(['galeria']);
    const queue = ['galeria'];
    while (queue.length) {
      const cur = queue.shift();
      for (const nxt of adj.get(cur) || []) {
        if (!seen.has(nxt)) {
          seen.add(nxt);
          queue.push(nxt);
        }
      }
    }
    expect(seen.size).toBe(BUNKER_PLAN.salas.length);
  });
});
