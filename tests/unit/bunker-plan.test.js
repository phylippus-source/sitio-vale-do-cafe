// B1a: os retângulos do bunker 3D (src/data/bunker-plan.js) vêm da opção escolhida do plano e fecham a conta.
import { describe, it, expect } from 'vitest';
import { BUNKER_PLAN as P } from '../../src/data/bunker-plan.js';
import { calcular } from '../../tools/gerar-bunker-3d.mjs';

const area = (r) => (r.x2 - r.x1) * (r.z2 - r.z1);
const sobreposicao = (a, b) =>
  Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)) *
  Math.max(0, Math.min(a.z2, b.z2) - Math.max(a.z1, b.z1));

describe('bunker-plan (B1a)', () => {
  it('está em dia com plan/bunker-opcoes.json (rode tools/gerar-bunker-3d.mjs)', () => {
    expect(P).toEqual(calcular());
  });

  it('é a opção fixa-60x30, envelope 30 × 60 m em x −5..25, z −44..16, piso −10 m e pé-direito 3 m', () => {
    expect(P.opcao).toBe('fixa-60x30');
    expect(P.envelope).toEqual({ x1: -5, z1: -44, x2: 25, z2: 16, piso: -10, altura: 3 });
  });

  it('tem as 23 salas do plano, todas dentro do envelope', () => {
    expect(P.salas).toHaveLength(23);
    for (const s of P.salas) {
      expect(s.x1).toBeGreaterThanOrEqual(P.envelope.x1);
      expect(s.x2).toBeLessThanOrEqual(P.envelope.x2);
      expect(s.z1).toBeGreaterThanOrEqual(P.envelope.z1);
      expect(s.z2).toBeLessThanOrEqual(P.envelope.z2);
    }
  });

  it('não tem salas sobrepostas (tolerância 0,01 m²)', () => {
    const erros = [];
    P.salas.forEach((a, i) =>
      P.salas
        .slice(i + 1)
        .forEach((b) => sobreposicao(a, b) > 0.01 && erros.push(a.id + '×' + b.id)),
    );
    expect(erros).toEqual([]);
  });

  it('as salas ocupam a pegada (aceite da B1: ±0,5 m² contra os 1.800 m²)', () => {
    const soma = P.salas.reduce((t, s) => t + area(s), 0);
    expect(Math.abs(soma - area(P.envelope))).toBeLessThanOrEqual(0.5);
  });

  it('escada de emergência e monta-carga ficam onde o Mestre adotou (E1)', () => {
    const por = Object.fromEntries(P.salas.map((s) => [s.id, s]));
    expect(por.escada).toMatchObject({ x1: 2.5, x2: 7, z1: -44, z2: -40.5 });
    expect(por.montacarga).toMatchObject({ x1: 17.5, x2: 21.5, z1: -14, z2: -8 });
  });

  it('cada sala tem nome em português, único', () => {
    const nomes = P.salas.map((s) => s.nome);
    expect(new Set(nomes).size).toBe(nomes.length);
    nomes.forEach((n) => expect(n).toMatch(/\S/));
  });
});
