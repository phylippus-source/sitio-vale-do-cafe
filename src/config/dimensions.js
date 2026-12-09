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

/* Bunker 60 × 30 m (opção fixa-60x30, B1b): cota externa = pegada do plano; interior útil descontadas as paredes de 0,6 m
   (as paredes ficam DENTRO da pegada, por causa da folga de 0,5 m da silvicultura no lote). x+ = oeste, z+ = norte. */
export const BUNKER = { x1: -5, x2: 25, z1: -44, z2: 16, wall: 0.6 };
export const BUNKER_INNER = {
  x1: -4.4,
  x2: 24.4,
  z1: -43.4,
  z2: 15.4,
};

/* Origem das construções de superfície. */
export const CASA_ORIGIN = { x: 1, y: 0, z: -58 };
export const BARN_ORIGIN = { x: 32, y: 0, z: -38 };
