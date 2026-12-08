// Arranjos históricos de 22/11 em plan/arranjos/ foram resolvidos com córrego a 4 m (engenho encostado).
// Passam na régua histórica de 22/11 (corrego_dist: 4) e são reprovados pela régua vigente (corrego_dist: 5, C2).
import fs from 'node:fs';
import { describe, it, expect } from 'vitest';
import { avaliarArranjo, sobreMedidas } from '../../tools/avaliar-arranjo.mjs';

const ler = (f) => JSON.parse(fs.readFileSync(`plan/arranjos/${f}`, 'utf8'));
const site = JSON.parse(fs.readFileSync('plan/site.json', 'utf8'));
const ARQUIVOS = [
  'mestre-22-11-ajustado.json',
  'mestre-22-11-solver-viagens.json',
  'mestre-22-11-solver-vazio.json',
];

describe('arranjos do lote (plan/arranjos)', () => {
  for (const f of ARQUIVOS) {
    it(`${f}: passa na régua histórica de 22/11 (corrego_dist 4 m), todos os itens com rota`, () => {
      const r = avaliarArranjo({ ...ler(f), corrego_dist: 4 });
      expect(r.erros).toEqual([]);
      expect(r.semRota).toEqual([]);
    });
  }

  it('na régua vigente (5 m C2), arranjo histórico de 4 m acusa recuo insuficiente ao córrego', () => {
    const r = avaliarArranjo(ler(ARQUIVOS[0]));
    expect(r.erros.some((e) => e.includes('mínimo 5 m'))).toBe(true);
  });

  it('só a silvicultura difere do plano original: M a encolheu (hoje é a medida do plano), os do solver a mantêm em 25×25', () => {
    expect(ler(ARQUIVOS[0]).medidas_alteradas).toEqual({ silvicultura: [20, 27.5] });
    for (const f of ARQUIVOS.slice(1))
      expect(ler(f).medidas_alteradas).toEqual({ silvicultura: [25, 25] });
    expect(sobreMedidas(site, ler(ARQUIVOS[0])).medidas.silvicultura).toEqual([20, 27.5]);
  });

  it('o solver parte das âncoras do Mestre: casa, puxadinho, engenho, bunker e estrada ficam no lugar', () => {
    const base = ler(ARQUIVOS[0]);
    const ancora = (a) =>
      ['casa', 'puxadinho', 'engenho'].map((id) => a.itens.find((i) => i.id === id));
    for (const f of ARQUIVOS.slice(1)) {
      const a = ler(f);
      expect(ancora(a).map(({ x, z, w, d }) => [x, z, w, d])).toEqual(
        ancora(base).map(({ x, z, w, d }) => [x, z, w, d]),
      );
      expect(a.bunker).toEqual(base.bunker);
      expect(a.estrada).toEqual(base.estrada);
    }
  });

  it('a regra de 5 m do bunker ao córrego vale', () => {
    const a = { ...ler(ARQUIVOS[0]), corrego_dist: 4 };
    a.bunker.x = site.corrego.x1 - 5 - a.bunker.w + 1; // 1 m a menos do que o mínimo
    expect(avaliarArranjo(a).erros.some((e) => e.startsWith('bunker:'))).toBe(true);
  });
});
