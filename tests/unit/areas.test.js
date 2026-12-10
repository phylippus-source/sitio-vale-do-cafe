import { describe, it, expect } from 'vitest';
import { ROOMS } from '../../src/data/rooms.js';
import {
  fmtPt,
  bunkerRoomAreas,
  bunkerRoomsTotal,
  bunkerAreaSummary,
  AREA_LABELS,
  CASA_GROUND_ROOMS,
  CASA_UPPER_ROOMS,
  casaRoomAreas,
  casaGroundTotal,
  casaUpperTotal,
  siteMetrics,
} from '../../src/data/areas.js';
import { BUNKER_INNER, CASA } from '../../src/config/dimensions.js';

const under = ROOMS.filter((r) => r[5] === 'u');
const rectArea = ([, x1, z1, x2, z2]) => (x2 - x1) * (z2 - z1);
const noOverlap = (list) => {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const [a, b] = [list[i], list[j]];
      const dx = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
      const dz = Math.min(a[4], b[4]) - Math.max(a[2], b[2]);
      expect(dx > 1e-9 && dz > 1e-9, a[0] + ' × ' + b[0]).toBe(false);
    }
  }
};

describe('data/areas', () => {
  it('só os cômodos de nível u entram nas áreas do bunker', () => {
    const names = Object.keys(bunkerRoomAreas());
    expect(names).toHaveLength(under.length);
    expect(new Set(names).size).toBe(names.length);
    names.forEach((n) => expect(under.some((r) => r[0] === n)).toBe(true));
  });

  it('a área de um cômodo é largura × profundidade, com uma casa decimal', () => {
    expect(bunkerRoomAreas()['Suíte cyberpunk do Mestre']).toBe(90);
    expect(bunkerRoomAreas()['Despensa 90 dias']).toBe(50);
  });

  it('o total é a soma das áreas dos cômodos', () => {
    const sum = under.reduce((s, r) => s + rectArea(r), 0);
    expect(bunkerRoomsTotal()).toBeCloseTo(sum, 9);
  });

  it('os rótulos do memorial apontam para cômodos que existem', () => {
    const areas = bunkerRoomAreas();
    Object.keys(AREA_LABELS).forEach((room) => expect(areas[room], room).toBeGreaterThan(0));
  });

  it('os cômodos do bunker ladrilham o interior livre (30 × 60 m), sem folga', () => {
    const inner = (BUNKER_INNER.x2 - BUNKER_INNER.x1) * (BUNKER_INNER.z2 - BUNKER_INNER.z1);
    expect(Math.abs(bunkerRoomsTotal() - inner)).toBeLessThan(0.5);
  });

  it('nenhum cômodo do bunker tem área vazia', () => {
    under.forEach((r) => expect(rectArea(r), r[0]).toBeGreaterThan(0));
  });

  it('os cômodos do bunker não se sobrepõem', () => {
    noOverlap(under);
  });

  it('térreo e sobrado da Casa Grande ladrilham 25 × 20 m (500 m²) sem sobreposição', () => {
    const body = CASA.w * CASA.d;
    expect(casaGroundTotal()).toBeCloseTo(body, 9);
    expect(casaUpperTotal()).toBeCloseTo(body, 9);
    noOverlap(ROOMS.filter((r) => CASA_GROUND_ROOMS.includes(r[0])));
    noOverlap(ROOMS.filter((r) => CASA_UPPER_ROOMS.includes(r[0])));
  });

  it('varanda (125 m²) e piscina coberta (140 m²) derivam da geometria', () => {
    const areas = casaRoomAreas();
    expect(areas['Varanda e escadaria']).toBe(CASA.w * CASA.porchD);
    expect(areas['Piscina coberta']).toBe(CASA.poolW * CASA.poolD);
  });

  it('siteMetrics deriva gleba, quadras, lotes de superfície e bunker com formatação pt-BR', () => {
    const sm = siteMetrics();
    expect(sm.gleba.area).toBe(15000);
    expect(sm.quadras.totalArea).toBe(3000);
    expect(sm.bunker.innerArea).toBe(1800);
    expect(sm.bunker.roomsCount).toBe(23);
    expect(sm.lots['Engenho 1850'].area).toBe(200);
    expect(sm.lots['Pátio técnico'].area).toBe(150);
    expect(sm.lots['Estufa'].area).toBe(150);
    expect(sm.lots['Núcleo Sisteminha'].area).toBe(750);
    expect(sm.lots['Pomar'].area).toBe(1000);
    expect(sm.lots['Bambuzal'].area).toBe(625);
    expect(sm.lots['Silvicultura'].area).toBe(625);
    expect(sm.lots['Jazida de argila'].area).toBe(500);
    expect(fmtPt(1800)).toBe('1.800');
    expect(fmtPt(7.5)).toBe('7,5');
    expect(bunkerAreaSummary()).toContain('Mestre 90');
  });
});
