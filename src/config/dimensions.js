/* Cotas verticais (1 unidade = 1 metro). Origens e limites do terreno ficam abaixo. */

export const FLOOR = -10.2; /* laje de piso do bunker; piso acabado a −10 m (B1b) */

export const BFL = FLOOR + 0.2;

export const BWH = 3.0; /* pé-direito do bunker: topo a −7 m */

export const GF = 1.0;

export const GHT = 3.8;

export const UF = 5.0;

export const UHT = 3.6;

/* Gleba de 100 × 150 m (1,5 ha), centrada na origem; x+ = oeste, z+ = norte. */
export const LOT = { x1: -50, x2: 50, z1: -75, z2: 75 };

/* Córrego que corta a gleba a leste. */
export const STREAM = { x1: 43, x2: 48 };

/* Bunker 60 × 30 m internos (opção fixa-60x30 + casca Opção 4 de 1,0 m crescendo para fora, B1c):
   BUNKER_INNER = 30 × 60 m = 1.800 m² livres; BUNKER = cota externa 32 × 62 m = 1.984 m². x+ = oeste, z+ = norte. */
export const BUNKER = { x1: -6, x2: 26, z1: -45, z2: 17, wall: 1.0 };
export const BUNKER_INNER = {
  x1: -5,
  x2: 25,
  z1: -44,
  z2: 16,
};

/* Origem e medidas das construções de superfície (B5: Casa Grande 25 × 20 m + varanda 25 × 5 m + puxadinho 7 × 20 m). */
export const CASA_ORIGIN = { x: 18.5, y: 0, z: -19.5 };
export const CASA = {
  w: 25,
  d: 20,
  hx: 12.5,
  hz: 10,
  porchD: 5,
  stairD: 2,
  poolW: 7,
  poolD: 20,
};
export const BARN_ORIGIN = { x: 28, y: 0, z: 9.5 };
export const BARN = { w: 20, d: 10, hx: 10, hz: 5 };
export const ROAD = { x1: -50, x2: 43, z1: -2.5, z2: 2.5 };
export const GALPAO = { x1: 3, x2: 18, z1: 4.5, z2: 14.5 };
