// O plano adotado hoje (S1 + jazida J1 + bunker 60×30 E1, 08/12): lote, bunker girado e opção de bunker escolhida.
import fs from 'node:fs';
import { describe, it, expect } from 'vitest';
import { conferirLote, bunkerDoLote, AVISO_CASA } from '../../tools/lote-lib.mjs';
import { conferirOpcao, paraMundo, pegadaMundo } from '../../tools/layout-lib.mjs';

const ler = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const S = ler('plan/site.json');
const B = ler('plan/bunker.json');
const OJ = ler('plan/bunker-opcoes.json');
const esc = OJ.opcoes.find((o) => o.id === OJ.escolhida);
const S1 = ler('plan/arranjos/mestre-22-11-solver-viagens.json');

describe('plano adotado (S1 + J1 e 60×30 E1)', () => {
  it('itens, estrada e medidas vêm de S1 + jazida J1 (x 19..39, z 16.5..41.5)', () => {
    for (const it of S1.itens) {
      const esperado =
        it.id === 'jazida'
          ? { x: 19, z: 16.5, w: 20, d: 25 }
          : { x: it.x, z: it.z, w: it.w, d: it.d };
      expect(S.itens.find((i) => i.id === it.id)).toMatchObject(esperado);
    }
    expect(S.estrada).toEqual(S1.estrada);
    expect(S.medidas.silvicultura).toEqual([25, 25]);
    expect(S.total_itens).toBe(7990);
  });

  it('o bunker adotado (fixa-60x30 E1) tem projeção (−5, −44, 30×60), passa no mundo e mantém monta-carga na Casa Grande', () => {
    expect(esc.id).toBe('fixa-60x30');
    expect(esc.pegada).toEqual({ w: 60, d: 30 });
    expect(bunkerDoLote(B, esc.pegada)).toEqual({ u: -5, v: -44, w: 30, d: 60 });
    const r = conferirOpcao(B, esc, S); // com a régua do mundo: limites, córrego a 5 m, escotilha fora da casa (10 m) e dos itens (2 m)
    expect(r.erros).toEqual([]);

    const mc = paraMundo(
      B,
      esc.pegada,
      esc.salas.find((s) => s.id === 'montacarga'),
    );
    const casa = S.itens.find((i) => i.id === 'casa');
    expect(mc.x).toBeGreaterThanOrEqual(casa.x);
    expect(mc.x + mc.w).toBeLessThanOrEqual(casa.x + casa.w);
    expect(mc.z).toBeGreaterThanOrEqual(casa.z);
    expect(mc.z + mc.d).toBeLessThanOrEqual(casa.z + casa.d);
    expect(mc.z + mc.d).toBeLessThanOrEqual(S.estrada.z1);

    const escada = paraMundo(
      B,
      esc.pegada,
      esc.salas.find((s) => s.id === 'escada'),
    );
    expect(escada).toEqual({ x: 2.5, z: -44, w: 4.5, d: 3.5 });
  });

  it('a régua do lote só avisa que a casa está fora do bunker', () => {
    const r = conferirLote(S, bunkerDoLote(B, esc.pegada));
    expect(r.erros.filter((e) => !AVISO_CASA.test(e))).toEqual([]);
    expect(r.erros.some((e) => AVISO_CASA.test(e))).toBe(true);
  });

  it('gira 90° no sentido horário: o canto de cima à esquerda da planta vai para o de cima à direita', () => {
    const F = { w: 48, d: 32 };
    const P = { mundo: { x0: 10, z0: 20, giro: 1 } };
    expect(pegadaMundo(P, F)).toEqual({ w: 32, d: 48 });
    expect(paraMundo(P, F, { u: 0, v: 0, w: 10, d: 5 })).toEqual({
      x: 10 + 32 - 5,
      z: 20,
      w: 5,
      d: 10,
    });
    expect(paraMundo({ mundo: { x0: 10, z0: 20 } }, F, { u: 3, v: 4, w: 10, d: 5 })).toEqual({
      x: 13,
      z: 24,
      w: 10,
      d: 5,
    });
  });
});
