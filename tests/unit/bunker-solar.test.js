// B4: valida layout dos 8 tubos de luz solar com heliostat e da fibra óptica nos corredores.
import { describe, it, expect } from 'vitest';
import { BFL, BWH } from '../../src/config/dimensions.js';
import { BUNKER_PLAN } from '../../src/data/bunker-plan.js';
import { SOLAR_TUBES, FIBER_RUNS } from '../../src/data/bunker-solar.js';

const CEIL_Y = BFL + BWH;
const SALA_BY_ID = Object.fromEntries(BUNKER_PLAN.salas.map((s) => [s.id, s]));

function insideWithMargin(x, z, rect, margin) {
  return (
    x >= rect.x1 + margin && x <= rect.x2 - margin && z >= rect.z1 + margin && z <= rect.z2 - margin
  );
}

function overlapsRect(x, z, r, rect) {
  const cx = Math.max(rect.x1, Math.min(x, rect.x2));
  const cz = Math.max(rect.z1, Math.min(z, rect.z2));
  return Math.hypot(x - cx, z - cz) <= r;
}

describe('bunker-solar (B4)', () => {
  it('define 8 tubos solares nas salas esperadas (2 em estar e 1 em cada dormitório/hidroponia)', () => {
    expect(SOLAR_TUBES).toHaveLength(8);
    const counts = SOLAR_TUBES.reduce((acc, t) => {
      acc[t.sala] = (acc[t.sala] || 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual({
      estar: 2,
      mestre: 1,
      pais: 1,
      irma: 1,
      sobrinha: 1,
      convidado: 1,
      hidroponia: 1,
    });
  });

  it('cada tubo referencia sala válida, fica estritamente dentro dela (folga >= 0.5 m) e não sobrepõe escada/monta-carga', () => {
    const escada = SALA_BY_ID.escada;
    const montacarga = SALA_BY_ID.montacarga;
    for (const tube of SOLAR_TUBES) {
      const sala = SALA_BY_ID[tube.sala];
      expect(sala, `sala inválida: ${tube.sala}`).toBeDefined();
      expect(
        insideWithMargin(tube.x, tube.z, sala, 0.5),
        `tubo ${tube.id} fora da folga de 0.5 m em ${tube.sala}`,
      ).toBe(true);
      expect(
        insideWithMargin(tube.x, tube.z, sala, 0.5 + tube.radius),
        `borda do tubo ${tube.id} invade margem de 0.5 m em ${tube.sala}`,
      ).toBe(true);
      expect(
        overlapsRect(tube.x, tube.z, tube.radius, escada),
        `tubo ${tube.id} sobrepõe escada`,
      ).toBe(false);
      expect(
        overlapsRect(tube.x, tube.z, tube.radius, montacarga),
        `tubo ${tube.id} sobrepõe montacarga`,
      ).toBe(false);
    }
  });

  it('cada tubo conecta a superfície (topY >= 0) ao teto do bunker (bottomY <= FL + WB)', () => {
    expect(CEIL_Y).toBe(-7);
    for (const tube of SOLAR_TUBES) {
      expect(tube.topY).toBeGreaterThanOrEqual(0);
      expect(tube.bottomY).toBeLessThanOrEqual(CEIL_Y);
    }
  });

  it('tubos de estar não bloqueiam a faixa central x=9.25 nem ficam abaixo de FL + WB', () => {
    const estarTubes = SOLAR_TUBES.filter((t) => t.sala === 'estar');
    for (const tube of estarTubes) {
      expect(Math.abs(tube.x - 9.25)).toBeGreaterThan(2.0);
      expect(tube.bottomY).toBeLessThanOrEqual(CEIL_Y);
    }
  });

  it('fibra óptica corre no eixo central x=9.25 entre os dutos (8.80 e 9.70) com difusores a cada 4 m e concentrador na superfície', () => {
    expect(FIBER_RUNS.axisX).toBe(9.25);
    expect(FIBER_RUNS.diffusers.length).toBe(12);
    expect(FIBER_RUNS.diffusers[0].z).toBe(-42);
    expect(FIBER_RUNS.diffusers[FIBER_RUNS.diffusers.length - 1].z).toBe(2);
    for (let i = 1; i < FIBER_RUNS.diffusers.length; i++) {
      expect(FIBER_RUNS.diffusers[i].z - FIBER_RUNS.diffusers[i - 1].z).toBe(4);
    }
    const conc = FIBER_RUNS.concentrator;
    expect(conc.x).toBe(9.25);
    expect(conc.z).toBe(-42);
    expect(conc.topY).toBeGreaterThanOrEqual(0);
    expect(conc.bottomY).toBeLessThanOrEqual(CEIL_Y);
    expect(overlapsRect(conc.x, conc.z, conc.radius, SALA_BY_ID.escada)).toBe(false);
    expect(overlapsRect(conc.x, conc.z, conc.radius, SALA_BY_ID.montacarga)).toBe(false);
  });
});
