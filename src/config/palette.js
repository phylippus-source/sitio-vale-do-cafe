/* Paleta enxuta (62 cores únicas): fonte única de verdade para todo o diorama.
 * Nenhum outro arquivo em src/ pode declarar literais hexadecimais de cor (0xRRGGBB). */

const BASE = {
  grass: 0x6cc13e,
  grass2: 0x5db234,
  grass3: 0x7dcd4b,
  tuft: 0x4a9b2b,
  soil: 0x7c4f2d,
  soilD: 0x5b3a21,
  water: 0x4cc6f2,
  pond: 0x2fd2c6,
  sand: 0xedd49b,
  stone: 0xbdb6a8,
  stoneD: 0x8f887b,
  stoneL: 0xd6d0c2,
  roof: 0xdb642f,
  roofD: 0xb44b22,
  cal: 0xf8f3e5,
  ocre: 0xe3a63f,
  wood: 0xab723f,
  woodD: 0x6b4527,
  woodL: 0xdaa768,
  conc: 0xcdd2d6,
  steel: 0xa5b0bc,
  steelD: 0x606b77,
  black: 0x25282d,
  yellow: 0xf7b90e,
  orange: 0xff7a14,
  red: 0xdc3b2d,
  blue: 0x3e86d8,
  green: 0x31a05a,
  glass: 0x9bd9f1,
  white: 0xf6f8f9,
  pink: 0xf5a9b9,
  copper: 0xd47f3b,
  navy: 0x1d3566,
};

export const K = {
  ...BASE,
  dirt: BASE.woodL,
  waterL: BASE.glass,
  rock: BASE.stoneD,
  concD: BASE.steel,
  ice: BASE.white,
};

export const CW = 0xe8bf63;

export const WHT = K.cal;

export const IRON = K.black;

export const MARB = K.cal;

export const AZB = 0x2f5fa8;

export const AZW = K.white;

export const TERRA = 0xc9724a;

/* Cores complementares agrupadas por papel; cada entrada é distinta entre si e distinta de K. */
export const PAL = {
  wood: {
    oak: 0x8a5a32,
    darkWalnut: 0x3a2418,
  },
  light: {
    warmGlow: 0xffe9a6,
    cream: 0xefe6d2,
  },
  dark: {
    void: 0x0a0c14,
    charcoal: 0x1a1c20,
  },
  fabric: {
    burgundy: 0x6b2f2a,
    brickRed: 0xa83a2a,
  },
  glass: {
    windowDeep: 0x2a4a73,
  },
  paint: {
    shutterGreen: 0x2f5a3a,
  },
  animal: {
    pigPink: 0xe98aa0,
    horn: 0x6b645b,
  },
  flora: {
    deepForest: 0x2a7a3f,
    leafGreen: 0x3fae4a,
    cropGreenC: 0x57c25c,
    sage: 0x7bb661,
    eucalyptus: 0x4d9a73,
    purple: 0x8e5fb0,
    magentaRose: 0xe03a86,
  },
  neon: {
    amber: 0xffb347,
    cyan: 0x35e0ff,
    yellow: 0xffe14a,
    violet: 0xb066ff,
    blue: 0x2a6cff,
    mint: 0x4dffa8,
    magenta: 0xff5ad2,
  },
};
