/* Casa Grande · sobrado 25 × 20 m (6 suítes, corredor 25 × 5 m, sala íntima 5 × 10 m e balcão). */
import { GX } from '../../core/geometries.js';
import { UHT, CASA } from '../../config/dimensions.js';
import { K, CW, WHT, IRON, AZB, TERRA, PAL } from '../../config/palette.js';
import {
  upperWallBatch,
  wall,
  upperInteriorBatch,
  casaUpW,
  upperUnlitBatch,
  casaUp,
} from './base.js';
import { T, toilet, sink, shower2 } from './ground-floor.js';

const HX = CASA.hx; /* 12.5 */
const HZ = CASA.hz; /* 10.0 */

const UP_SOUTH = [
  [-10.8, -9.2, 0.9, 3.0],
  [-4.8, -3.2, 0.9, 3.0],
  [3.2, 4.8, 0.9, 3.0],
  [9.2, 10.8, 0.9, 3.0],
];
const UP_SIDE = [
  [-6.8, -5.2, 0.9, 3.0],
  [-1.5, 0.1, 0.9, 3.0],
  [6.2, 7.8, 0.9, 3.0],
];
const UP_NORTH = [
  [-11.6, -10.3, 0, 3.1],
  [-9.5, -8.2, 0, 3.1],
  [-6.6, -5.3, 0, 3.1],
  [-4.5, -3.2, 0, 3.1],
  [3.2, 4.5, 0, 3.1],
  [5.3, 6.6, 0, 3.1],
  [8.2, 9.5, 0, 3.1],
  [10.3, 11.6, 0, 3.1],
];
const UP_CORNERS = [
  [-HX, -HZ],
  [HX, -HZ],
  [-HX, HZ],
  [HX, HZ],
];

function buildUpperOuterWalls() {
  wall(upperWallBatch, 'x', -HZ, -HX, HX, UP_SOUTH, 0, UHT, 0.5, CW, 'a', -1);
  [-HX, HX].forEach((fx) => {
    wall(upperWallBatch, 'z', fx, -HZ, HZ, UP_SIDE, 0, UHT, 0.5, CW, 'a', 1);
  });
  /* fachada norte do sobrado: 8 portas-janela até o piso sobre o balcão */
  wall(upperWallBatch, 'x', HZ, -HX, HX, UP_NORTH, 0, UHT, 0.5, CW, 'a', 1);
  UP_CORNERS.forEach(([cx, cz]) => {
    upperWallBatch.addBox(0.9, UHT, 0.9, WHT, cx, 0, cz);
  });
  upperWallBatch.addBox(CASA.w + 0.7, 0.34, 0.7, WHT, 0, UHT - 0.34, HZ + 0.12);
  upperWallBatch.addBox(CASA.w + 0.7, 0.34, 0.7, WHT, 0, UHT - 0.34, -HZ - 0.12);
  upperWallBatch.addBox(0.7, 0.34, CASA.d + 0.6, WHT, HX + 0.12, UHT - 0.34, 0);
  upperWallBatch.addBox(0.7, 0.34, CASA.d + 0.6, WHT, -HX - 0.12, UHT - 0.34, 0);
  [-10.95, -8.85, -5.95, -3.85, 3.85, 5.95, 8.85, 10.95].forEach((px) => {
    upperWallBatch.addBox(1.7, 0.18, 0.14, WHT, px, 3.1, HZ + 0.34);
    upperWallBatch.addGeometry(GX.box, WHT, px, 3.48, HZ + 0.34, [1.7, 0.36, 0.1], [0, 0, 0]);
    upperWallBatch.addBox(0.82, 0.9, 0.08, PAL.glass.windowDeep, px, 0.01, HZ + 0.28);
  });
}

function addUpperBathroom(xo, sx, zw, sz, size) {
  const s = size || 2.2;
  const xi = xo + sx * s;
  const zf = zw + sz * s;
  wall(upperWallBatch, 'x', zf, Math.min(xo, xi), Math.max(xo, xi), [], 0, UHT - 0.04, T, WHT, 'a');
  wall(
    upperWallBatch,
    'z',
    xi,
    Math.min(zw, zf),
    Math.max(zw, zf),
    [[Math.min(zw + sz * 0.55, zw + sz * 1.45), Math.max(zw + sz * 0.55, zw + sz * 1.45), 0, 2.4]],
    0,
    UHT - 0.04,
    T,
    WHT,
    'a',
  );
  const ry = sz > 0 ? 0 : Math.PI;
  toilet(upperInteriorBatch, xo + sx * 0.42, 0.05, zw + sz * 0.48, ry);
  sink(upperInteriorBatch, xo + sx * 1.35, 0.05, zw + sz * 0.36, ry);
  upperInteriorBatch.addBox(
    s - 0.2,
    0.04,
    s - 0.2,
    K.ice,
    xo + sx * (s / 2),
    0.05,
    zw + sz * (s / 2),
  );
  shower2(upperInteriorBatch, xo + sx * 0.65, 0.09, zw + sz * (s - 0.65), sx, sz);
  upperInteriorBatch.addBox(0.06, 1.4, s - 0.3, AZB, xo + sx * 0.06, 0.09, zw + sz * (s / 2));
}

function buildUpperPartitions() {
  const h = UHT - 0.04;
  /* frente (z = 5): 4 suítes 5×5 + vão central da escada 5×5 aberto ao corredor */
  wall(
    upperWallBatch,
    'x',
    5,
    -12.22,
    -2.5,
    [
      [-9.5, -8.2, 0, 2.9],
      [-4.5, -3.2, 0, 2.9],
    ],
    0,
    h,
    T,
    WHT,
    'a',
  );
  wall(
    upperWallBatch,
    'x',
    5,
    2.5,
    12.22,
    [
      [3.2, 4.5, 0, 2.9],
      [8.2, 9.5, 0, 2.9],
    ],
    0,
    h,
    T,
    WHT,
    'a',
  );
  [-7.5, -2.5, 2.5, 7.5].forEach((px) => {
    wall(upperWallBatch, 'z', px, 5.16, 9.72, [], 0, h, T, WHT, 'a');
  });
  /* fundos (z = 0): suíte E 10×10, sala íntima 5×10 (aberta) e suíte F 10×10 */
  wall(upperWallBatch, 'x', 0, -12.22, -2.5, [[-8.2, -6.8, 0, 2.9]], 0, h, T, WHT, 'a');
  wall(upperWallBatch, 'x', 0, 2.5, 12.22, [[6.8, 8.2, 0, 2.9]], 0, h, T, WHT, 'a');
  [-2.5, 2.5].forEach((px) => {
    wall(upperWallBatch, 'z', px, -9.72, -0.16, [], 0, h, T, WHT, 'a');
  });
  /* 6 banheiros privativos: cantos das 4 suítes frontais (2,0 m) e das 2 suítes dos fundos (2,5 m) */
  addUpperBathroom(-12.2, 1, 5.18, 1, 2.0);
  addUpperBathroom(-7.32, 1, 5.18, 1, 2.0);
  addUpperBathroom(7.32, -1, 5.18, 1, 2.0);
  addUpperBathroom(12.2, -1, 5.18, 1, 2.0);
  addUpperBathroom(-12.2, 1, -0.18, -1, 2.5);
  addUpperBathroom(12.2, -1, -0.18, -1, 2.5);
  upperWallBatch.build(casaUpW);
}

function addUpperFloor(x1, z1, x2, z2, c) {
  const pad = 0.02;
  upperInteriorBatch.addBox(
    x2 - x1 - pad * 2,
    0.04,
    z2 - z1 - pad * 2,
    c,
    (x1 + x2) / 2,
    0.005,
    (z1 + z2) / 2,
  );
}

function buildUpperSlabAndBalcony() {
  /* laje do sobrado com vão da escada (x -1,1..1,1 · z 2,4..8,0) */
  upperInteriorBatch.addBox(11.6, 0.2, 20.4, K.woodD, -6.9, -0.2, 0);
  upperInteriorBatch.addBox(11.6, 0.2, 20.4, K.woodD, 6.9, -0.2, 0);
  upperInteriorBatch.addBox(2.2, 0.2, 12.6, K.woodD, 0, -0.2, -3.9);
  upperInteriorBatch.addBox(2.2, 0.2, 2.2, K.woodD, 0, -0.2, 9.1);
  /* balcão corrido de ferro fundido na fachada norte (z 10,2..12,4) */
  upperInteriorBatch.addBox(25.8, 0.2, 2.2, K.woodD, 0, -0.2, 11.32);
  upperInteriorBatch.addBox(25.8, 0.12, 0.2, IRON, 0, 0.005, 12.4);
  for (let i = 0; i <= 50; i++)
    upperInteriorBatch.addBox(0.05, 1.0, 0.05, IRON, -12.5 + i * 0.5, 0.005, 12.4);
  upperInteriorBatch.addBox(25.8, 0.07, 0.1, IRON, 0, 1.0, 12.4);
  upperInteriorBatch.addBox(25.8, 0.05, 0.07, IRON, 0, 0.5, 12.4);
  for (let i = 0; i <= 24; i += 3)
    upperInteriorBatch.addSphere(0.14, IRON, -12 + i, 1.15, 12.4, 1, 1, 1);
  [-12.5, -8.5, -3.0, 3.0, 8.5, 12.5].forEach((px) => {
    upperInteriorBatch.addBox(0.22, 1.0, 0.22, IRON, px, 0.005, 12.4);
  });
  /* guarda-corpo do vão da escada (aberto em z = 2,4 para saída no corredor) */
  [-1.1, 1.1].forEach((sx) => {
    upperInteriorBatch.addBox(0.06, 1.0, 5.6, IRON, sx, 0.005, 5.2);
  });
  upperInteriorBatch.addBox(2.2, 0.06, 0.06, IRON, 0, 1.0, 8.0);
  /* pisos por cômodo sem sobreposição */
  addUpperFloor(-12.5, 5, -7.5, 10, PAL.wood.floorBoard);
  addUpperFloor(-7.5, 5, -2.5, 10, PAL.wood.floorBoard);
  addUpperFloor(2.5, 5, 7.5, 10, PAL.wood.floorBoard);
  addUpperFloor(7.5, 5, 12.5, 10, PAL.wood.floorBoard);
  addUpperFloor(-2.5, 5, -1.12, 10, PAL.wood.floorBoard);
  addUpperFloor(1.12, 5, 2.5, 10, PAL.wood.floorBoard);
  addUpperFloor(-1.1, 8.02, 1.1, 10, PAL.wood.floorBoard);
  addUpperFloor(-12.5, 0, -1.12, 5, TERRA);
  addUpperFloor(1.12, 0, 12.5, 5, TERRA);
  addUpperFloor(-1.1, 0, 1.1, 2.38, TERRA);
  addUpperFloor(-12.5, -10, -2.5, 0, PAL.wood.floorBoard);
  addUpperFloor(-2.5, -10, 2.5, 0, PAL.wood.oak);
  addUpperFloor(2.5, -10, 12.5, 0, PAL.wood.floorBoard);
}

function addUpperBed(bx, bz, c) {
  upperInteriorBatch.addBox(1.8, 0.48, 2.0, K.woodD, bx, 0.05, bz);
  upperInteriorBatch.addBox(1.7, 0.26, 1.9, PAL.light.ivory, bx, 0.53, bz);
  upperInteriorBatch.addBox(1.7, 0.12, 1.2, c, bx, 0.79, bz + 0.35);
  upperInteriorBatch.addBox(1.3, 0.16, 0.46, K.white, bx, 0.79, bz - 0.72);
  upperInteriorBatch.addBox(1.9, 1.2, 0.14, K.woodD, bx, 0.05, bz - 1.05);
  upperInteriorBatch.addBox(0.46, 0.44, 0.46, K.woodL, bx + 1.28, 0.05, bz - 0.7);
}
function wardrobe(wx, wz, wrot) {
  upperInteriorBatch.setOrigin(wx, 0, wz, wrot || 0);
  upperInteriorBatch.addBox(1.4, 2.2, 0.55, K.woodD, 0, 0.05, 0);
  upperInteriorBatch.addBox(0.03, 1.9, 0.05, PAL.clay.gold, 0, 0.2, 0.3);
  upperInteriorBatch.setOrigin(0, 0, 0, 0);
}

function buildUpperFurniture() {
  const sc = [
    PAL.flora.cornflower,
    PAL.flora.salmon,
    PAL.flora.grass,
    PAL.flora.violet,
    PAL.flora.marigold,
    PAL.flora.cornflower,
  ];
  /* 4 suítes frontais 5 × 5 m (A, B, C, D) */
  addUpperBed(-10.1, 8.2, sc[0]);
  wardrobe(-7.95, 6.2, -Math.PI / 2);
  addUpperBed(-5.1, 8.2, sc[1]);
  wardrobe(-2.95, 6.2, -Math.PI / 2);
  addUpperBed(5.1, 8.2, sc[2]);
  wardrobe(2.95, 6.2, Math.PI / 2);
  addUpperBed(10.1, 8.2, sc[3]);
  wardrobe(7.95, 6.2, Math.PI / 2);
  /* 2 suítes dos fundos 10 × 10 m (E, F) e sala íntima 5 × 10 m */
  addUpperBed(-7.8, -6.4, sc[4]);
  wardrobe(-10.8, -9.35, 0);
  addUpperBed(7.8, -6.4, sc[5]);
  wardrobe(10.8, -9.35, 0);
  upperInteriorBatch.addCylinder(1.8, 0.03, PAL.fabric.rust, 0, 0.05, -5.2, 20);
  upperInteriorBatch.addBox(2.6, 0.54, 0.86, PAL.fabric.royalBlue, 0, 0.05, -8.3);
  upperInteriorBatch.addBox(2.6, 0.56, 0.24, PAL.fabric.royalBlue, 0, 0.5, -8.68);
  upperInteriorBatch.addBox(1.1, 0.4, 0.74, K.woodD, 0, 0.05, -5.2);
  [-1.6, 1.6].forEach((px) => {
    upperInteriorBatch.addBox(0.82, 0.48, 0.82, PAL.paint.shutterGreen, px, 0.05, -5.8);
  });
  /* lustres de ferro e lampiões */
  [
    [-8, 2.5],
    [8, 2.5],
    [0, -5],
    [0, 1.2],
  ].forEach(([lx, lz]) => {
    upperInteriorBatch.addCylinder(0.03, 1.0, IRON, lx, UHT - 1.0, lz, 4);
    upperInteriorBatch.addCylinder(0.4, 0.06, IRON, lx, UHT - 1.05, lz, 10);
    upperUnlitBatch.addSphere(0.14, PAL.light.warmGlow, lx, UHT - 1.1, lz, 1, 1, 1);
  });
  upperInteriorBatch.build(casaUp);
  upperUnlitBatch.build(casaUp, { unlit: true, outline: false });
}

buildUpperOuterWalls();
buildUpperPartitions();
buildUpperSlabAndBalcony();
buildUpperFurniture();
