import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import * as P from '../../src/config/palette.js';
import {
  FLOOR,
  BFL,
  BWH,
  GF,
  GHT,
  UF,
  UHT,
  LOT,
  STREAM,
  BUNKER,
  BUNKER_INNER,
  CASA_ORIGIN,
  BARN_ORIGIN,
} from '../../src/config/dimensions.js';

const isColor = (v) => Number.isInteger(v) && v >= 0 && v <= 0xffffff;
const named = Object.entries(P.PAL).flatMap(([group, o]) =>
  Object.entries(o).map(([name, hex]) => [group + '.' + name, hex]),
);
const insideLot = (x, z) => x >= LOT.x1 && x <= LOT.x2 && z >= LOT.z1 && z <= LOT.z2;

function listSourceJs(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(listSourceJs(full));
    else if (entry.name.endsWith('.js')) out.push(full);
  }
  return out;
}

describe('config/palette', () => {
  it('toda cor de K é um inteiro RGB válido', () => {
    Object.entries(P.K).forEach(([name, v]) => expect(isColor(v), name).toBe(true));
  });

  it('as cores avulsas exportadas são válidas', () => {
    [P.CW, P.WHT, P.IRON, P.MARB, P.AZB, P.AZW, P.TERRA].forEach((v) => {
      expect(isColor(v)).toBe(true);
    });
  });

  it('PAL guarda 26 cores nomeadas, todas válidas e sem sobreposição com K', () => {
    expect(named).toHaveLength(26);
    const baseSet = new Set([
      ...Object.values(P.K),
      P.CW,
      P.WHT,
      P.IRON,
      P.MARB,
      P.AZB,
      P.AZW,
      P.TERRA,
    ]);
    named.forEach(([name, hex]) => {
      expect(isColor(hex), name).toBe(true);
      expect(baseSet.has(hex), name + ' duplica cor base de K/avulsas').toBe(false);
    });
  });

  it('nenhum valor de cor se repete na PAL: uma cor, um nome', () => {
    const seen = new Map();
    named.forEach(([name, hex]) => {
      expect(seen.get(hex), name + ' repete ' + seen.get(hex)).toBeUndefined();
      seen.set(hex, name);
    });
  });

  it('a paleta enxuta inteira soma entre 50 e 65 cores únicas (exatamente 62)', () => {
    const all = new Set([
      ...Object.values(P.K),
      P.CW,
      P.WHT,
      P.IRON,
      P.MARB,
      P.AZB,
      P.AZW,
      P.TERRA,
      ...named.map(([, hex]) => hex),
    ]);
    expect(all.size).toBeGreaterThanOrEqual(50);
    expect(all.size).toBeLessThanOrEqual(65);
    expect(all.size).toBe(62);
  });

  it('nenhum outro arquivo em src/ declara literais hexadecimais de cor (0xRRGGBB)', () => {
    const palettePath = path.resolve('src/config/palette.js');
    const offenders = [];
    for (const file of listSourceJs(path.resolve('src'))) {
      if (file === palettePath) continue;
      const text = fs.readFileSync(file, 'utf8');
      const matches = text.match(/\b0x[0-9a-fA-F]{6}\b/g);
      if (matches) offenders.push(path.relative(process.cwd(), file) + ': ' + matches.join(', '));
    }
    expect(offenders).toEqual([]);
  });
});

describe('config/dimensions', () => {
  it('a gleba tem 100 × 150 m, centrada na origem', () => {
    expect(LOT.x2 - LOT.x1).toBe(100);
    expect(LOT.z2 - LOT.z1).toBe(150);
    expect(LOT.x1 + LOT.x2).toBe(0);
    expect(LOT.z1 + LOT.z2).toBe(0);
  });

  it('o córrego fica dentro da gleba', () => {
    expect(STREAM.x1).toBeLessThan(STREAM.x2);
    expect(STREAM.x1).toBeGreaterThanOrEqual(LOT.x1);
    expect(STREAM.x2).toBeLessThanOrEqual(LOT.x2);
  });

  it('o interior útil do bunker é o bunker menos as paredes', () => {
    expect(BUNKER_INNER.x1).toBeCloseTo(BUNKER.x1 + BUNKER.wall, 9);
    expect(BUNKER_INNER.x2).toBeCloseTo(BUNKER.x2 - BUNKER.wall, 9);
    expect(BUNKER_INNER.z1).toBeCloseTo(BUNKER.z1 + BUNKER.wall, 9);
    expect(BUNKER_INNER.z2).toBeCloseTo(BUNKER.z2 - BUNKER.wall, 9);
  });

  it('o bunker cabe dentro da gleba', () => {
    expect(insideLot(BUNKER.x1, BUNKER.z1)).toBe(true);
    expect(insideLot(BUNKER.x2, BUNKER.z2)).toBe(true);
  });

  it('as origens da casa e do engenho ficam dentro da gleba', () => {
    expect(insideLot(CASA_ORIGIN.x, CASA_ORIGIN.z)).toBe(true);
    expect(insideLot(BARN_ORIGIN.x, BARN_ORIGIN.z)).toBe(true);
  });

  it('as cotas verticais são coerentes', () => {
    expect(FLOOR).toBeLessThan(0);
    expect(BFL).toBeCloseTo(FLOOR + 0.2, 9);
    expect(BWH).toBeGreaterThan(0);
    expect(GHT).toBeGreaterThan(0);
    expect(UHT).toBeGreaterThan(0);
    expect(UF).toBeGreaterThanOrEqual(GF + GHT);
  });
});
