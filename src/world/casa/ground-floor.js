/* Casa Grande · térreo 25 × 20 m (3 colunas: 5 + 15 + 5 m) e integração do puxadinho da piscina 7 × 20 m. */
import { GF, UF, CASA } from '../../config/dimensions.js';
import { K, CW, WHT, IRON, MARB, AZB, AZW, TERRA, PAL } from '../../config/palette.js';
import {
  casaBaseBatch,
  casaWallBatch,
  wall,
  Y0,
  groundH,
  casaWalls,
  casaG,
  flrMat,
  casaInteriorBatch,
  casaUnlitBatch,
} from './base.js';
import { addPoolAnnexBase, addPoolAnnexWalls, addPoolAnnexInterior } from './pool-annex.js';

const HX = CASA.hx; /* 12.5 */
const HZ = CASA.hz; /* 10.0 */
export const T = 0.3;

const SOUTH_OPENINGS = [
  [-10.8, -9.2, 0.9, 2.9],
  [-4.8, -3.2, 0.9, 2.9],
  [3.2, 4.8, 0.9, 2.9],
  [9.2, 10.8, 0.9, 2.9],
];
const EAST_OPENINGS = [
  [-6.8, -5.2, 0.9, 2.9],
  [-1.5, 0.1, 0.9, 2.9],
  [6.2, 7.8, 0.9, 2.9],
];
const WEST_OPENINGS = [
  [1.4, 3.6, 1.0, 2.8],
  [5.0, 6.8, 0, 3.0],
];
const NORTH_OPENINGS = [
  [-10.9, -9.1, 0.9, 2.9],
  [-4.6, -3.2, 0.9, 2.9],
  [-1.3, 1.3, 0, 3.4],
  [3.2, 4.6, 0.9, 2.9],
  [9.1, 10.9, 0.9, 2.9],
];
const CORNERS = [
  [-HX, -HZ],
  [HX, -HZ],
  [-HX, HZ],
  [HX, HZ],
];

/* ---------- base de pedra, paredes externas/internas e pisos (sem sobreposição) ---------- */
function buildGroundStructure() {
  casaBaseBatch.addBox(CASA.w + 0.5, GF - 0.22, CASA.d + 0.5, K.stone, 0, 0, 0);
  for (let i = 0; i < 4; i++)
    casaBaseBatch.addBox(CASA.w + 0.62, 0.05, CASA.d + 0.62, K.stoneD, 0, 0.18 + i * 0.18, 0);
  [-9.5, -6.5, -3.5, 3.5, 6.5, 9.5].forEach((px) => {
    casaWallBatch.addBox(0.6, 0.44, 0.16, PAL.dark.charcoal, px, 0.28, HZ + 0.32);
  });
  addPoolAnnexBase();

  /* paredes externas (25 × 20 m); face oeste tem porta para o puxadinho da piscina */
  wall(casaWallBatch, 'x', -HZ, -HX, HX, SOUTH_OPENINGS, Y0, groundH, 0.5, CW, 's', -1);
  wall(casaWallBatch, 'z', -HX, -HZ, HZ, EAST_OPENINGS, Y0, groundH, 0.5, CW, 's', 1);
  wall(casaWallBatch, 'z', HX, -HZ, HZ, WEST_OPENINGS, Y0, groundH, 0.5, CW, 's', 0);
  wall(casaWallBatch, 'x', HZ, -HX, HX, NORTH_OPENINGS, Y0, groundH, 0.5, CW, 's', 1);
  CORNERS.forEach(([cx, cz]) => {
    casaWallBatch.addBox(0.9, groundH, 0.9, WHT, cx, GF - 0.2, cz);
    casaWallBatch.addBox(1.0, 0.22, 1.0, K.stoneL, cx, GF + groundH - 0.24, cz);
  });
  casaWallBatch.addBox(CASA.w + 0.7, 0.3, 0.7, WHT, 0, GF + groundH - 0.32, HZ + 0.12);
  casaWallBatch.addBox(CASA.w + 0.7, 0.3, 0.7, WHT, 0, GF + groundH - 0.32, -HZ - 0.12);
  casaWallBatch.addBox(0.7, 0.3, CASA.d + 0.6, WHT, -HX - 0.12, GF + groundH - 0.32, 0);
}

function buildGroundPartitions() {
  const h = groundH - 0.04;
  /* colunas A/B (x = -7,5) e B/C (x = +7,5), recuadas 28 cm das paredes externas */
  wall(
    casaWallBatch,
    'z',
    -7.5,
    -9.72,
    9.72,
    [
      [-7.8, -6.2, 0, 3.0],
      [1.6, 3.2, 0, 3.0],
      [6.6, 8.2, 0, 3.0],
    ],
    Y0,
    h,
    T,
    WHT,
    's',
  );
  wall(
    casaWallBatch,
    'z',
    7.5,
    -9.72,
    9.72,
    [
      [-8.2, -6.8, 0, 3.0],
      [-3.2, -1.8, 0, 3.0],
      [5.2, 6.8, 0, 3.0],
    ],
    Y0,
    h,
    T,
    WHT,
    's',
  );
  /* divisórias horizontais: Col A (cozinha/copa/capela), Col B (jantar/visitas/hall), Col C */
  wall(casaWallBatch, 'x', 0, -12.22, -7.66, [[-10.6, -9.2, 0, 3.0]], Y0, h, T, WHT, 's');
  wall(casaWallBatch, 'x', 5, -12.22, -7.66, [], Y0, h, T, WHT, 's');
  wall(casaWallBatch, 'x', 0, -7.34, 7.34, [[-1.8, 1.8, 0, 3.2]], Y0, h, T, WHT, 's');
  wall(casaWallBatch, 'x', -5, -7.34, 7.34, [[-2.5, 2.5, 0, 3.2]], Y0, h, T, WHT, 's');
  wall(casaWallBatch, 'x', 0, 7.66, 12.22, [], Y0, h, T, WHT, 's');
  wall(casaWallBatch, 'x', -5, 7.66, 12.22, [], Y0, h, T, WHT, 's');
  addPoolAnnexWalls();
  casaWallBatch.build(casaWalls);
}

function addGroundFloor(x1, z1, x2, z2, c) {
  const pad = 0.02;
  casaBaseBatch.addBox(
    x2 - x1 - pad * 2,
    0.2,
    z2 - z1 - pad * 2,
    c,
    (x1 + x2) / 2,
    GF - 0.2,
    (z1 + z2) / 2,
  );
}

function buildGroundFloors() {
  /* Col A: Cozinha 5×10, Copa 5×5, Capela 5×5 */
  addGroundFloor(-12.5, -10, -7.5, 0, TERRA);
  addGroundFloor(-12.5, 0, -7.5, 5, PAL.light.linen);
  addGroundFloor(-12.5, 5, -7.5, 10, PAL.stone.sandstone);
  /* Col B: Jantar 15×5, Visitas 15×5, Hall 15×10 */
  addGroundFloor(-7.5, -10, 7.5, -5, PAL.wood.oak);
  addGroundFloor(-7.5, -5, 7.5, 0, PAL.wood.oak);
  addGroundFloor(-7.5, 0, 7.5, 10, MARB);
  /* Col C: Despensa 5×5, Banheiros 5×5, Escritório 5×10 */
  addGroundFloor(7.5, -10, 12.5, -5, K.concD);
  addGroundFloor(7.5, -5, 12.5, 0, K.blue);
  addGroundFloor(7.5, 0, 12.5, 10, PAL.wood.floorBoard);
  return casaBaseBatch.build(casaG, { mat: flrMat, outline: false });
}

/* ---------- escada interna (z 7,8 → 2,4), hall, capela, jantar e visitas ---------- */
function buildHallAndSocial() {
  /* xadrez de mármore no hall (peças escuras sobre o mármore) */
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 8; j++)
      if ((i + j) % 2)
        casaInteriorBatch.addBox(
          1.8,
          0.03,
          1.0,
          PAL.dark.slate,
          -6 + i * 2,
          GF + 0.005,
          1.0 + j * 1.1,
        );
  /* escada interna: 24 degraus subindo de z = 7,8 (GF) até z = 2,4 (UF) */
  const tread = 5.4 / 24;
  for (let i = 0; i < 24; i++) {
    const sh = GF + ((i + 1) * (UF - GF)) / 24;
    casaInteriorBatch.addBox(
      2.0,
      sh - GF,
      tread,
      [MARB, PAL.light.ivory][i % 2],
      0,
      GF + 0.005,
      7.8 - (i + 0.5) * tread,
    );
  }
  [-1.05, 1.05].forEach((sx) => {
    casaInteriorBatch.addBeam([sx, GF + 0.9, 7.9], [sx, UF + 0.9, 2.3], 0.04, IRON, 5);
    for (let i = 0; i <= 24; i += 2)
      casaInteriorBatch.addBox(
        0.05,
        0.9,
        0.05,
        IRON,
        sx,
        GF + (i * (UF - GF)) / 24,
        7.8 - i * tread,
      );
  });
  /* capela (x -12,5..-7,5 · z 5..10) */
  casaInteriorBatch.addBox(2.6, 0.3, 1.0, K.woodD, -10.0, GF + 0.005, 5.9);
  casaInteriorBatch.addBox(2.2, 2.2, 0.35, K.woodD, -10.0, GF + 0.005, 5.4);
  casaInteriorBatch.addBox(1.8, 1.8, 0.1, PAL.clay.gold, -10.0, GF + 0.22, 5.62);
  casaInteriorBatch.addBox(0.28, 0.8, 0.28, PAL.clay.gold, -10.0, GF + 2.22, 5.4);
  casaInteriorBatch.addBox(0.9, 0.03, 3.0, PAL.fabric.brickRed, -10.0, GF + 0.005, 7.8);
  for (let i = 0; i < 2; i++) {
    casaInteriorBatch.addBox(2.4, 0.48, 0.55, K.woodL, -10.0, GF + 0.005, 7.2 + i * 1.2);
    casaInteriorBatch.addBox(2.4, 0.48, 0.1, K.woodD, -10.0, GF + 0.48, 7.0 + i * 1.2);
  }
  /* hall: relógio de pé, banco de ferro, quadros */
  casaInteriorBatch.addBox(0.6, 2.2, 0.4, K.woodD, 6.2, GF + 0.005, 0.55);
  casaInteriorBatch.addBox(0.4, 0.5, 0.1, PAL.clay.gold, 6.2, GF + 1.2, 0.78);
  casaInteriorBatch.addBox(1.4, 0.5, 0.5, IRON, -4.6, GF + 0.005, 9.2);
  casaInteriorBatch.addBox(1.4, 0.1, 0.55, K.woodL, -4.6, GF + 0.505, 9.2);
  [
    [-5.2, 0.25],
    [-3.2, 0.25],
    [3.4, 0.25],
  ].forEach(([qx, qz], n) => {
    const paint = [PAL.flora.cornflower, PAL.clay.copperBrown, PAL.flora.sage][n];
    casaInteriorBatch.addBox(1.0, 1.3, 0.06, K.woodD, qx, GF + 1.4, qz);
    casaInteriorBatch.addBox(0.82, 1.1, 0.04, paint, qx, GF + 1.5, qz + 0.05);
  });
}

function buildDiningAndLiving() {
  /* sala de jantar (x -7,5..7,5 · z -10..-5): mesa para 14, cadeiras, aparador */
  casaInteriorBatch.addBox(6.0, 0.12, 1.7, K.woodD, 0, GF + 0.76, -7.4);
  [
    [-2.8, -8.05],
    [2.8, -8.05],
    [-2.8, -6.75],
    [2.8, -6.75],
  ].forEach(([lx, lz]) => {
    casaInteriorBatch.addBox(0.18, 0.75, 0.18, K.woodD, lx, GF + 0.005, lz);
  });
  for (let i = 0; i < 7; i++) {
    casaInteriorBatch.addBox(0.44, 0.5, 0.44, K.woodL, -2.7 + i * 0.9, GF + 0.005, -8.45);
    casaInteriorBatch.addBox(0.44, 0.5, 0.44, K.woodL, -2.7 + i * 0.9, GF + 0.005, -6.35);
    casaInteriorBatch.addBox(0.44, 0.52, 0.06, K.woodD, -2.7 + i * 0.9, GF + 0.505, -8.7);
  }
  casaInteriorBatch.addBox(3.4, 0.9, 0.5, K.woodD, 0, GF + 0.005, -9.45);
  casaInteriorBatch.addBox(3.5, 0.06, 0.55, MARB, 0, GF + 0.905, -9.45);
  [-1.2, 0, 1.2].forEach((cx) => {
    casaInteriorBatch.addBox(0.48, 0.4, 0.2, PAL.clay.gold, cx, GF + 1.4, -9.55);
  });
  /* sala de visitas (x -7,5..7,5 · z -5..0): sofá, poltronas, tapete, piano */
  casaInteriorBatch.addCylinder(1.8, 0.03, PAL.fabric.brickRed, 0, GF + 0.005, -2.4, 20);
  casaInteriorBatch.addBox(3.0, 0.55, 0.88, PAL.fabric.burgundy, 0, GF + 0.005, -3.9);
  casaInteriorBatch.addBox(3.0, 0.58, 0.24, PAL.fabric.burgundy, 0, GF + 0.52, -4.28);
  casaInteriorBatch.addBox(1.2, 0.4, 0.78, K.woodD, 0, GF + 0.005, -2.3);
  [
    [-3.6, -2.3],
    [3.6, -2.3],
  ].forEach(([px, pz]) => {
    casaInteriorBatch.addBox(0.9, 0.5, 0.9, PAL.paint.shutterGreen, px, GF + 0.005, pz);
    casaInteriorBatch.addBox(0.9, 0.48, 0.2, PAL.paint.shutterGreen, px, GF + 0.42, pz - 0.4);
  });
  casaInteriorBatch.addBox(1.6, 0.9, 0.7, PAL.dark.charcoal, 5.6, GF + 0.005, -1.2);
  casaInteriorBatch.addBox(1.7, 0.06, 0.88, K.woodD, 5.6, GF + 0.905, -1.2);
}

/* ---------- cozinha, copa, despensa, banheiros e escritório ---------- */
function jarColor(k) {
  return [
    PAL.flora.coral,
    PAL.flora.marigold,
    PAL.flora.sage,
    PAL.light.wheat,
    PAL.flora.purple,
    PAL.clay.copperBrown,
  ][k % 6];
}
function addPantryItem(B, x, y, z, k) {
  const m = k % 5;
  if (m === 0 || m === 3) B.addCylinder(0.12, 0.3, jarColor(k), x, y, z, 6);
  else if (m === 1) B.addCylinder(0.09, 0.2, K.steel, x, y, z, 6);
  else if (m === 2) B.addBox(0.34, 0.24, 0.3, PAL.clay.sandGold, x, y, z);
  else B.addBox(0.3, 0.3, 0.3, [K.woodL, PAL.clay.mustard, PAL.clay.terracotta][k % 3], x, y, z);
}
function shelfX(B, x1, x2, z, y0, t) {
  const L = x2 - x1;
  const n = Math.floor(L / 0.5);
  const nu = Math.max(1, Math.round(L / 1.5));
  for (let a = 0; a < 3; a++) {
    B.addBox(L, 0.06, 0.5, K.woodL, (x1 + x2) / 2, y0 + 0.55 + a * 0.7, z);
    for (let b = 0; b < n; b++)
      addPantryItem(B, x1 + 0.25 + b * 0.5, y0 + 0.61 + a * 0.7, z, b + a * 2 + (t || 0));
  }
  for (let c = 0; c <= nu; c++) B.addBox(0.08, 2.3, 0.54, K.woodD, x1 + (c * L) / nu, y0, z);
}
function shelfZ(B, z1, z2, x, y0, t) {
  const L = z2 - z1;
  const n = Math.floor(L / 0.5);
  const nu = Math.max(1, Math.round(L / 1.5));
  for (let a = 0; a < 3; a++) {
    B.addBox(0.5, 0.06, L, K.woodL, x, y0 + 0.55 + a * 0.7, (z1 + z2) / 2);
    for (let b = 0; b < n; b++)
      addPantryItem(B, x, y0 + 0.61 + a * 0.7, z1 + 0.25 + b * 0.5, b + a * 3 + (t || 0));
  }
  for (let c = 0; c <= nu; c++) B.addBox(0.54, 2.3, 0.08, K.woodD, x, y0, z1 + (c * L) / nu);
}

export function toilet(B, x, y, z, ry) {
  B.setOrigin(x, 0, z, ry || 0);
  B.addBox(0.42, 0.42, 0.6, K.white, 0, y, 0);
  B.addBox(0.4, 0.55, 0.2, K.white, 0, y, -0.38);
  B.addBox(0.44, 0.05, 0.5, K.steel, 0, y + 0.42, 0.02);
  B.setOrigin(0, 0, 0, 0);
}
export function sink(B, x, y, z, ry) {
  B.setOrigin(x, 0, z, ry || 0);
  B.addCylinder(0.1, 0.7, K.white, 0, y, 0, 6);
  B.addBox(0.65, 0.14, 0.48, K.white, 0, y + 0.7, 0);
  B.addCylinder(0.035, 0.3, K.steel, 0, y + 0.84, -0.17, 5);
  B.addBox(0.7, 0.7, 0.04, K.glass, 0, y + 1.3, -0.3);
  B.setOrigin(0, 0, 0, 0);
}
export function shower2(B, x, y, z, sx, sz) {
  B.addBox(1.1, 0.08, 1.1, K.ice, x, y, z);
  B.addCylinder(0.03, 1.9, K.steel, x - sx * 0.5, y + 0.08, z + sz * 0.5, 5);
  B.addBox(0.3, 0.05, 0.3, K.steel, x - sx * 0.38, y + 1.85, z + sz * 0.45);
  B.addBox(0.04, 1.9, 1.1, PAL.glass.showerGlass, x + sx * 0.55, y + 0.08, z);
}

function buildServiceWing() {
  /* cozinha (x -12,5..-7,5 · z -10..0): fogão a lenha, coifa, bancada, mesa, azulejos */
  casaInteriorBatch.addBox(0.06, 1.6, 9.0, AZW, -12.18, GF + 0.9, -5.0);
  for (let i = 0; i < 8; i++)
    casaInteriorBatch.addBox(0.06, 0.4, 0.4, AZB, -12.12, GF + 0.9 + (i % 4) * 0.4, -9.0 + i * 1.1);
  casaInteriorBatch.addBox(2.0, 1.0, 1.0, IRON, -11.0, GF + 0.005, -9.0);
  casaInteriorBatch.addCone(0.9, 0.95, IRON, -11.0, GF + 1.01, -9.0, 4, [0, Math.PI / 4, 0]);
  casaInteriorBatch.addCylinder(0.2, 1.8, IRON, -11.0, GF + 1.96, -9.0, 8);
  casaUnlitBatch.addBox(0.76, 0.24, 0.04, PAL.flora.pumpkin, -11.0, GF + 0.55, -8.46);
  casaInteriorBatch.addBox(0.68, 0.9, 4.4, K.woodL, -11.8, GF + 0.005, -4.4);
  casaInteriorBatch.addBox(0.72, 0.06, 4.5, PAL.light.cream, -11.8, GF + 0.905, -4.4);
  casaInteriorBatch.addBox(0.48, 0.12, 0.9, K.steel, -11.8, GF + 0.96, -3.9);
  casaInteriorBatch.addBox(2.2, 0.14, 1.3, K.wood, -9.4, GF + 0.76, -4.4);
  [
    [-0.9, -0.45],
    [0.9, -0.45],
    [-0.9, 0.45],
    [0.9, 0.45],
  ].forEach(([lx, lz]) => {
    casaInteriorBatch.addBox(0.14, 0.75, 0.14, K.woodD, -9.4 + lx, GF + 0.005, -4.4 + lz);
  });
  /* copa (x -12,5..-7,5 · z 0..5) */
  casaInteriorBatch.addBox(0.75, 0.95, 3.0, K.woodD, -11.8, GF + 0.005, 2.5);
  casaInteriorBatch.addBox(2.2, 0.9, 0.75, K.woodL, -9.4, GF + 0.005, 4.2);
}

function buildEastWing() {
  /* despensa 5×5 (x 7,5..12,5 · z -10..-5) */
  shelfX(casaInteriorBatch, 8.0, 12.0, -9.45, GF + 0.005);
  shelfZ(casaInteriorBatch, -9.1, -5.4, 11.95, GF + 0.005, 2);
  [
    [8.8, -6.4],
    [9.8, -6.4],
  ].forEach(([bx, bz]) => {
    casaInteriorBatch.addCylinder(0.4, 0.88, K.wood, bx, GF + 0.005, bz, 10, 0.38);
    casaInteriorBatch.addCylinder(0.42, 0.06, K.steelD, bx, GF + 0.45, bz, 10);
  });
  casaInteriorBatch.addBox(1.5, 0.85, 0.75, K.white, 10.6, GF + 0.005, -5.75);
  casaInteriorBatch.addBox(1.54, 0.08, 0.8, K.steel, 10.6, GF + 0.855, -5.75);
  /* banheiros coletivos 5×5 (x 7,5..12,5 · z -5..0, sala de banho 3×3,5 m) */
  casaInteriorBatch.addBox(0.06, 1.5, 4.4, AZB, 12.18, GF + 0.01, -2.5);
  casaInteriorBatch.addBox(0.06, 0.48, 4.4, AZW, 12.12, GF + 1.02, -2.5);
  toilet(casaInteriorBatch, 8.4, GF + 0.005, -0.75, Math.PI);
  toilet(casaInteriorBatch, 9.6, GF + 0.005, -0.75, Math.PI);
  sink(casaInteriorBatch, 10.7, GF + 0.005, -0.65, Math.PI);
  sink(casaInteriorBatch, 11.7, GF + 0.005, -0.65, Math.PI);
  shower2(casaInteriorBatch, 8.6, GF + 0.005, -4.1, 1, -1);
  shower2(casaInteriorBatch, 10.9, GF + 0.005, -4.1, 1, -1);
  /* escritório 5×10 (x 7,5..12,5 · z 0..10): escrivaninha, estante e mapa */
  casaInteriorBatch.addBox(2.0, 0.1, 0.95, K.woodD, 10.0, GF + 0.76, 8.5);
  casaInteriorBatch.addBox(2.0, 0.75, 0.12, K.woodD, 10.0, GF + 0.005, 8.1);
  casaInteriorBatch.addBox(0.5, 0.5, 0.5, K.woodL, 10.0, GF + 0.005, 7.5);
  shelfZ(casaInteriorBatch, 0.6, 4.0, 11.95, GF + 0.005, 4);
  casaInteriorBatch.addBox(1.5, 1.05, 0.05, PAL.light.parchment, 10.0, GF + 1.2, 9.68);
}

buildGroundStructure();
buildGroundPartitions();
export const casaBaseMesh = buildGroundFloors();
buildHallAndSocial();
buildDiningAndLiving();
buildServiceWing();
buildEastWing();
addPoolAnnexInterior();
casaInteriorBatch.build(casaG);
casaUnlitBatch.build(casaG, { unlit: true, outline: false });
