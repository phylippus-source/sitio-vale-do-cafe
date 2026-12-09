// B1a: converte a opção de bunker ESCOLHIDA (plan/bunker-opcoes.json) em retângulos do mundo 3D.
// Uso: node tools/gerar-bunker-3d.mjs          (grava src/data/bunker-plan.js)
//      node tools/gerar-bunker-3d.mjs --check  (falha se o arquivo estiver desatualizado)
// Transformação (plan/bunker.json, mundo.nota, giro 1): x = x0 + (D − v − d_sala), z = z0 + u.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = path.join(ROOT, 'src/data/bunker-plan.js');
const ler = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

/* nome em português de cada sala do plano (mesmo estilo de src/data/rooms.js) */
export const NOMES = {
  mestre: 'Suíte cyberpunk do Mestre',
  pais: 'Suíte dos pais',
  irma: 'Quarto da irmã',
  sobrinha: 'Quarto da sobrinha',
  convidado: 'Quarto do convidado',
  estar: 'Estar, jantar e cozinha',
  cinema: 'Cinema e jogos',
  despensa: 'Despensa 90 dias',
  adega: 'Adega e queijaria',
  enfermaria: 'Enfermaria',
  hidroponia: 'Hidroponia',
  oficina: 'Oficina maker',
  datacenter: 'Datacenter',
  labs: 'Laboratórios',
  limpa: 'Sala limpa',
  suporte: 'Suporte de vida',
  baterias: 'Baterias',
  agua: 'Água',
  escada: 'Escada de emergência',
  montacarga: 'Monta-carga',
  saida2: 'Saída 2',
  galeria: 'Galeria',
  ramal: 'Ramal',
};

const r2 = (n) => Math.round(n * 100) / 100;

export function calcular() {
  const B = ler('plan/bunker.json');
  const O = ler('plan/bunker-opcoes.json');
  const op = O.opcoes.find((o) => o.id === O.escolhida);
  if (!op) throw new Error('opção escolhida não encontrada: ' + O.escolhida);
  const { x0, z0, piso, pe_direito: altura, giro } = B.mundo;
  if (giro !== 1) throw new Error('só giro = 1 é suportado');
  const D = op.pegada.d;
  const salas = op.salas.map((s) => {
    if (!NOMES[s.id]) throw new Error('sala sem nome: ' + s.id);
    const x2 = x0 + D - s.v;
    return {
      id: s.id,
      nome: NOMES[s.id],
      x1: r2(x2 - s.d),
      z1: r2(z0 + s.u),
      x2: r2(x2),
      z2: r2(z0 + s.u + s.w),
      grupo: s.grupo ?? null,
    };
  });
  return {
    opcao: op.id,
    envelope: { x1: x0, z1: z0, x2: x0 + D, z2: z0 + op.pegada.w, piso, altura },
    salas,
  };
}

export function texto() {
  const d = calcular();
  return (
    '/* GERADO por tools/gerar-bunker-3d.mjs a partir de plan/bunker-opcoes.json (B1a). Não edite à mão.\n' +
    '   Retângulos do bunker em coordenadas do mundo (x+ = oeste, z+ = norte), em metros. */\n' +
    `export const BUNKER_PLAN = ${JSON.stringify(d, null, 2)};\n`
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--check')) {
    const { BUNKER_PLAN } = await import(SAIDA);
    if (JSON.stringify(BUNKER_PLAN) !== JSON.stringify(calcular())) {
      console.error(
        'src/data/bunker-plan.js desatualizado: rode node tools/gerar-bunker-3d.mjs e prettier',
      );
      process.exit(1);
    }
    console.log('bunker-plan.js em dia');
  } else {
    fs.writeFileSync(SAIDA, texto());
    console.log('gravado', path.relative(ROOT, SAIDA));
  }
}
