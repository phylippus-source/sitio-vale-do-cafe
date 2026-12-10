import { BUNKER_PLAN } from './bunker-plan.js';
import { CASA_ORIGIN } from '../config/dimensions.js';

/* Cômodos para a 1ª pessoa: [nome, x1, z1, x2, z2, nível] em coordenadas do mundo. */
const { x: cx, z: cz } = CASA_ORIGIN;
const casaRoom = (name, x1, z1, x2, z2, lvl) => [name, cx + x1, cz + z1, cx + x2, cz + z2, lvl];

export const ROOMS = [
  /* Casa Grande · térreo 25 × 20 m = 500 m² (3 colunas: 5 m + 15 m + 5 m) */
  casaRoom('Cozinha de serviço', -12.5, -10, -7.5, 0, 's'),
  casaRoom('Copa', -12.5, 0, -7.5, 5, 's'),
  casaRoom('Capela', -12.5, 5, -7.5, 10, 's'),
  casaRoom('Sala de jantar', -7.5, -10, 7.5, -5, 's'),
  casaRoom('Sala de visitas', -7.5, -5, 7.5, 0, 's'),
  casaRoom('Hall e escadaria', -7.5, 0, 7.5, 10, 's'),
  casaRoom('Despensa de catástrofe', 7.5, -10, 12.5, -5, 's'),
  casaRoom('Banheiros coletivos', 7.5, -5, 12.5, 0, 's'),
  casaRoom('Escritório', 7.5, 0, 12.5, 10, 's'),
  /* Varanda 25 × 5 m (125 m²) e puxadinho da piscina coberta 7 × 20 m (140 m²) */
  casaRoom('Varanda e escadaria', -12.5, 10, 12.5, 15, 's'),
  casaRoom('Piscina coberta', 12.5, -10, 19.5, 10, 's'),
  /* Casa Grande · sobrado 25 × 20 m = 500 m² (frente 5 m, corredor 5 m, fundos 10 m) */
  casaRoom('Suíte A', -12.5, 5, -7.5, 10, 'a'),
  casaRoom('Suíte B', -7.5, 5, -2.5, 10, 'a'),
  casaRoom('Escada', -2.5, 5, 2.5, 10, 'a'),
  casaRoom('Suíte C', 2.5, 5, 7.5, 10, 'a'),
  casaRoom('Suíte D', 7.5, 5, 12.5, 10, 'a'),
  casaRoom('Corredor do sobrado', -12.5, 0, 12.5, 5, 'a'),
  casaRoom('Suíte E', -12.5, -10, -2.5, 0, 'a'),
  casaRoom('Sala íntima', -2.5, -10, 2.5, 0, 'a'),
  casaRoom('Suíte F', 2.5, -10, 12.5, 0, 'a'),
  ['Engenho 1850', 18, 4.5, 38, 14.5, 's'],
  ['Pátio técnico', 3, 4.5, 18, 14.5, 's'],
  ['Curral', -48, -24.5, -33, -14.5, 's'],
  ['Biodigestor', -48, -14.5, -33, -9.5, 's'],
  ['Estufa', -33, 4.5, -13, 12.0, 's'],
  ['Núcleo Sisteminha', -30, -29.5, 0, -4.5, 's'],
  ['Jazida de argila', 18, 16.5, 38, 41.5, 's'],
  ['Quadras de rotação', -47, 14.5, 18, 69.5, 's'],
  ['Pomar', -37, -69.5, -12, -29.5, 's'],
  ['Bambuzal', -12, -73, 13, -48, 's'],
  ['Silvicultura', 13, -73, 38, -48, 's'],
  ['Estrada', -50, -2.5, 43, 2.5, 's'],
  casaRoom('Sobrado', -12.5, -10, 12.5, 12.4, 'a'),
  /* bunker: gerado de plan/bunker-opcoes.json (tools/gerar-bunker-3d.mjs) */
  ...BUNKER_PLAN.salas.map((s) => [s.nome, s.x1, s.z1, s.x2, s.z2, 'u']),
];

/** Retângulo de um cômodo pelo nome: { x1, z1, x2, z2 } em coordenadas do mundo. */
export function roomRect(name) {
  const r = ROOMS.find((x) => x[0] === name);
  if (!r) throw new Error('cômodo desconhecido: ' + name);
  return { x1: r[1], z1: r[2], x2: r[3], z2: r[4] };
}
