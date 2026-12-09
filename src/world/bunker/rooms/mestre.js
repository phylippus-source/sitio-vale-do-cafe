/* Bunker · Suíte cyberpunk do Mestre (Etapa B2): banheiro privativo, closet, estação dev,
   lounge holográfico, cama-casulo com mosquiteiro/neon, aquário e skyline. */
import { K, PAL, AZB } from '../../../config/palette.js';
import { BUNKER_PLAN } from '../../../data/bunker-plan.js';
import { wall } from '../../casa/base.js';
import { addCollider } from '../../scene.js';
import {
  bunkerBatch,
  bunkerWallBatch,
  neonBatch,
  netBatch,
  ledBatchA,
  ledBatchB,
  ledBatchC,
  FL,
  WB,
  PW,
  NEON,
  CY,
  GRN,
  DARK,
  addBunkerWallCollider,
} from '../shell.js';

const BASE_Y = FL + 0.065;
const BATH_Y = FL + 0.09;
const PART_TH = 0.22;

function addBatente(fixed, dxa, dxb, h) {
  const jamb = 0.06;
  const depth = PART_TH + 0.04;
  const w = dxb - dxa;
  bunkerBatch.addBox(jamb, h - jamb, depth, K.steelD, dxa + jamb / 2 + 0.01, BASE_Y, fixed);
  bunkerBatch.addBox(jamb, h - jamb, depth, K.steelD, dxb - jamb / 2 - 0.01, BASE_Y, fixed);
  bunkerBatch.addBox(w, jamb, PART_TH + 0.05, K.steelD, (dxa + dxb) / 2, BASE_Y + h - jamb, fixed);
}

function addToilet(x, z) {
  bunkerBatch.addBox(0.42, 0.4, 0.56, K.white, x, BATH_Y, z);
  bunkerBatch.addBox(0.4, 0.52, 0.2, K.white, x, BATH_Y, z - 0.36);
  bunkerBatch.addBox(0.44, 0.05, 0.48, K.steel, x, BATH_Y + 0.4, z + 0.02);
}

function addSink(x, z) {
  bunkerBatch.addBox(0.56, 0.72, 0.9, PAL.dark.navyBlack, x, BATH_Y, z);
  bunkerBatch.addBox(0.46, 0.12, 0.64, K.white, x, BATH_Y + 0.72, z);
  bunkerBatch.addCylinder(0.03, 0.24, K.steel, x - 0.16, BATH_Y + 0.84, z, 6);
  bunkerBatch.addBox(0.04, 0.78, 0.84, K.glass, x - 0.22, BATH_Y + 1.08, z);
  neonBatch.addBox(0.03, 0.82, 0.88, CY, x - 0.24, BATH_Y + 1.06, z);
}

function addShower(x, z) {
  bunkerBatch.addBox(1.04, 0.06, 1.04, K.ice, x, BATH_Y, z);
  bunkerBatch.addCylinder(0.03, 1.85, K.steel, x + 0.42, BATH_Y + 0.06, z - 0.42, 6);
  bunkerBatch.addBox(0.28, 0.05, 0.28, K.steel, x + 0.3, BATH_Y + 1.9, z - 0.3);
  bunkerBatch.addBox(0.04, 1.85, 1.04, PAL.glass.showerGlass, x - 0.52, BATH_Y + 0.06, z);
  neonBatch.addBox(0.03, 0.03, 0.96, CY, x - 0.52, BATH_Y + 1.92, z);
}

/* Banheiro privativo ~3.0 x 2.2 m no canto sudeste (x2 - 3.2 .. x2 - 0.2, z1 + 0.2 .. z1 + 2.4). */
function addBathroom({ x2, z1 }) {
  const bx1 = x2 - 3.2;
  const bx2 = x2 - 0.2;
  const bz1 = z1 + 0.2;
  const bz2 = z1 + 2.4;
  const dxa = bx1 + 0.55;
  const dxb = bx1 + 1.45;
  wall(bunkerWallBatch, 'z', bx1, bz1, bz2, [], FL + 0.07, WB - 0.12, PART_TH, PW, null);
  addBunkerWallCollider('z', bx1, bz1, bz2, [], PART_TH);
  wall(
    bunkerWallBatch,
    'x',
    bz2,
    bx1,
    bx2,
    [[dxa, dxb, 0, 2.28]],
    FL + 0.065,
    WB - 0.11,
    PART_TH,
    PW,
    null,
  );
  addBunkerWallCollider('x', bz2, bx1, bx2, [[dxa, dxb, 0, 2.28]], PART_TH);
  addBatente(bz2, dxa, dxb, 2.28);
  bunkerBatch.addBox(
    bx2 - bx1 - 0.2,
    0.02,
    bz2 - bz1 - 0.2,
    K.ice,
    (bx1 + bx2) / 2,
    BASE_Y,
    (bz1 + bz2) / 2,
  );
  bunkerBatch.addBox(0.06, 1.35, 1.9, AZB, bx1 + 0.14, BATH_Y, bz1 + 1.05);
  addToilet(bx1 + 1.25, bz1 + 0.52);
  addSink(bx1 + 0.42, bz1 + 1.15);
  addShower(bx2 - 0.62, bz1 + 0.62);
}

/* Closet no canto nordeste (x2 - 2.9 .. x2 - 0.2, z2 - 2.7 .. z2 - 0.2). */
function addCloset({ x2, z2 }) {
  const cx1 = x2 - 2.9;
  const cx2 = x2 - 0.2;
  const cz1 = z2 - 2.7;
  const cz2 = z2 - 0.2;
  const dza = cz1 + 0.45;
  const dzb = cz1 + 1.65;
  wall(
    bunkerWallBatch,
    'z',
    cx1,
    cz1,
    cz2,
    [[dza, dzb, 0, 2.28]],
    FL + 0.07,
    WB - 0.12,
    0.2,
    PW,
    null,
  );
  addBunkerWallCollider('z', cx1, cz1, cz2, [[dza, dzb, 0, 2.28]], 0.2);
  bunkerBatch.addBox(2.2, 2.2, 0.55, PAL.dark.graphite, cx1 + 1.45, BASE_Y, cz2 - 0.35);
  neonBatch.addBox(2.1, 0.04, 0.04, CY, cx1 + 1.45, BASE_Y + 2.08, cz2 - 0.66);
  bunkerBatch.addBox(0.55, 2.2, 1.6, PAL.dark.navyBlack, cx2 - 0.35, BASE_Y, cz1 + 0.9);
  neonBatch.addBox(0.04, 1.8, 0.04, NEON, cx2 - 0.64, BASE_Y + 0.2, cz1 + 0.9);
  const hangCols = [K.red, K.white, PAL.glass.windowDeep, K.yellow, PAL.neon.cyan];
  hangCols.forEach((col, i) => {
    bunkerBatch.addBox(0.28, 0.65, 0.12, col, cx1 + 0.65 + i * 0.36, BASE_Y + 1.1, cz2 - 0.35);
  });
}

/* Estação dev na parede noroeste (longe da porta z=-29 e da linha de visão até (16,-26)). */
function addDevStation({ x1, z2 }) {
  const dx = x1 + 0.62;
  const dz = z2 - 1.65;
  bunkerBatch.addBox(0.75, 0.05, 2.2, PAL.dark.graphite, dx, FL + 0.76, dz);
  bunkerBatch.addBox(0.06, 0.695, 0.68, K.steelD, dx, BASE_Y, dz - 1.02);
  bunkerBatch.addBox(0.06, 0.695, 0.68, K.steelD, dx, BASE_Y, dz + 1.02);
  [-0.7, 0, 0.7].forEach((off, i) => {
    const yaw = i === 0 ? 0.14 : i === 2 ? -0.14 : 0;
    bunkerBatch.addBox(0.06, 0.52, 0.64, PAL.dark.void, dx - 0.18, FL + 0.96, dz + off, [
      0,
      yaw,
      0,
    ]);
    neonBatch.addBox(0.03, 0.46, 0.58, [CY, NEON, GRN][i], dx - 0.14, FL + 0.99, dz + off, [
      0,
      yaw,
      0,
    ]);
  });
  bunkerBatch.addBox(0.24, 0.46, 0.48, PAL.dark.navyBlack, dx + 0.04, FL + 0.81, dz - 0.88);
  neonBatch.addBox(0.02, 0.36, 0.4, CY, dx + 0.17, FL + 0.86, dz - 0.88);
  bunkerBatch.addBox(0.22, 0.03, 0.52, K.black, dx + 0.16, FL + 0.81, dz);
  /* cadeira gamer */
  bunkerBatch.addBox(0.48, 0.09, 0.48, PAL.dark.deviceBlack, dx + 0.85, FL + 0.48, dz);
  bunkerBatch.addBox(0.08, 0.78, 0.48, PAL.dark.deviceBlack, dx + 1.08, FL + 0.54, dz);
  neonBatch.addBox(0.03, 0.66, 0.06, CY, dx + 1.03, FL + 0.6, dz);
  bunkerBatch.addCylinder(0.05, 0.415, K.steelD, dx + 0.85, BASE_Y, dz, 6);
  bunkerBatch.addCylinder(0.28, 0.04, K.steelD, dx + 0.85, BASE_Y, dz, 8);
  /* rack de servidores com LEDs */
  bunkerBatch.addBox(0.68, 1.95, 0.68, PAL.dark.graphite, dx, BASE_Y, z2 - 0.58);
  const leds = [ledBatchA, ledBatchB, ledBatchC];
  const cols = [CY, GRN, NEON];
  for (let i = 0; i < 9; i++) {
    leds[i % 3].addBox(0.04, 0.04, 0.44, cols[i % 3], dx + 0.35, FL + 0.28 + i * 0.18, z2 - 0.58);
  }
  addCollider(x1 + 0.18, dz - 1.15, dx + 0.45, z2 - 0.2, 'u');
}

/* Cama-casulo redonda com cabeceira em arco, mosquiteiro translúcido e anéis de neon. */
function addCocoonBed({ x1, z1 }) {
  const bx = x1 + 3.1;
  const bz = z1 + 2.1;
  bunkerBatch.addCylinder(1.75, 0.28, PAL.dark.void, bx, BASE_Y, bz, 28);
  bunkerBatch.addCylinder(1.55, 0.26, PAL.light.ivory, bx, FL + 0.345, bz, 28);
  neonBatch.addCylinder(1.8, 0.03, NEON, bx, FL + 0.075, bz, 32);
  bunkerBatch.addCylinder(0.36, 0.16, PAL.flora.violet, bx - 0.52, FL + 0.61, bz - 0.65, 10, 0.36);
  bunkerBatch.addCylinder(0.36, 0.16, PAL.neon.cyan, bx + 0.42, FL + 0.61, bz - 0.72, 10, 0.36);
  bunkerBatch.addCylinder(0.95, 0.06, PAL.dark.slate, bx, FL + 0.61, bz + 0.42, 20, 0.9);
  for (let th = -Math.PI / 2 - 1.05; th <= -Math.PI / 2 + 1.06; th += 0.3) {
    const sx = bx + 1.9 * Math.cos(th);
    const sz = bz + 1.9 * Math.sin(th);
    const ry = Math.atan2(-Math.cos(th), -Math.sin(th));
    bunkerBatch.addBox(0.42, 1.55, 0.1, DARK, sx, BASE_Y, sz, [0, ry, 0]);
    neonBatch.addBox(
      0.04,
      1.35,
      0.04,
      NEON,
      sx - 0.08 * Math.cos(th),
      FL + 0.16,
      sz - 0.08 * Math.sin(th),
      [0, ry, 0],
    );
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const ry = Math.atan2(-Math.cos(a), -Math.sin(a));
    neonBatch.addBox(
      0.44,
      0.04,
      0.08,
      CY,
      bx + 1.82 * Math.cos(a),
      FL + 2.55,
      bz + 1.82 * Math.sin(a),
      [0, ry, 0],
    );
  }
  netBatch.addCylinder(1.78, 2.45, PAL.light.white, bx, FL + 0.08, bz, 28, 0.35);
  bunkerBatch.addCylinder(0.04, 0.36, K.steelD, bx, FL + 2.54, bz, 6);
  neonBatch.addSphere(0.12, PAL.light.warmGlow, bx, FL + 2.66, bz, 1, 1, 1, 1);
  addCollider(bx - 1.75, bz - 1.75, bx + 1.75, bz + 1.75, 'u');
}

/* Lounge leste: mesa holográfica, sofá e fliperama (fora do raio 1.2 m de (16,-26)). */
function addLounge({ x2, z1 }) {
  const lx = x2 - 2.15;
  const lz = z1 + 4.9;
  bunkerBatch.addCylinder(0.7, 0.55, DARK, lx, BASE_Y, lz, 16);
  neonBatch.addCylinder(0.74, 0.04, CY, lx, FL + 0.62, lz, 16);
  neonBatch.addSphere(0.42, CY, lx, FL + 1.4, lz, 1, 1, 1, 1);
  neonBatch.addCylinder(0.82, 0.03, NEON, lx, FL + 0.075, lz, 22);
  bunkerBatch.addBox(0.82, 0.44, 2.1, PAL.fabric.indigo, x2 - 0.6, BASE_Y, lz);
  bunkerBatch.addBox(0.24, 0.78, 2.1, PAL.fabric.indigo, x2 - 0.28, BASE_Y, lz);
  neonBatch.addBox(0.04, 0.04, 2.0, CY, x2 - 0.98, FL + 0.08, lz);
  bunkerBatch.addBox(0.75, 1.75, 0.72, PAL.dark.slate, x2 - 0.56, BASE_Y, lz + 1.75);
  neonBatch.addBox(0.04, 0.46, 0.56, NEON, x2 - 0.95, FL + 1.15, lz + 1.75);
  addCollider(lx - 0.72, lz - 0.72, lx + 0.72, lz + 0.72, 'u');
  addCollider(x2 - 1.02, lz - 1.05, x2 - 0.16, lz + 2.12, 'u');
}

/* Aquário na parede norte, skyline na parede oeste sul, plantas e neons de teto. */
function addDecor({ x1, x2, z1, z2 }) {
  const cx = (x1 + x2) / 2;
  /* aquário embutido na parede norte entre estação dev e closet */
  bunkerBatch.addBox(2.4, 1.35, 0.22, PAL.glass.windowDeep, cx - 0.5, FL + 0.75, z2 - 0.27);
  neonBatch.addBox(2.26, 1.2, 0.04, PAL.neon.blue, cx - 0.5, FL + 0.82, z2 - 0.39);
  const fish = [
    [cx - 1.25, 1.15, PAL.neon.amber],
    [cx - 0.65, 1.5, PAL.neon.magenta],
    [cx - 0.05, 1.05, PAL.neon.yellow],
    [cx + 0.35, 1.38, PAL.neon.mint],
  ];
  fish.forEach(([fx, fy, col]) => {
    neonBatch.addSphere(0.1, col, fx, FL + fy, z2 - 0.42, 1.5, 0.9, 0.5);
  });
  /* skyline cyberpunk na parede oeste ao sul da porta */
  bunkerBatch.addBox(0.08, 2.2, 3.2, PAL.dark.void, x1 + 0.2, FL + 0.35, z1 + 1.9);
  const skyCols = [CY, NEON, PAL.neon.yellow, PAL.neon.violet];
  for (let i = 0; i < 10; i++) {
    const h = 0.5 + (((i * 37) % 13) / 13) * 1.5;
    neonBatch.addBox(0.06, h, 0.24, skyCols[i % 4], x1 + 0.25, FL + 0.42, z1 + 0.5 + i * 0.3);
  }
  /* plantas em cantos livres */
  [
    [x1 + 0.55, z1 + 0.55, 1.0],
    [x2 - 3.3, z2 - 0.55, 0.95],
  ].forEach(([px, pz, s]) => {
    bunkerBatch.addCylinder(0.2 * s, 0.32 * s, PAL.clay.terracotta, px, BASE_Y, pz, 8);
    bunkerBatch.addSphere(0.36 * s, PAL.flora.leafGreen, px, FL + 0.58 * s + 0.16, pz, 1, 1.2, 1);
  });
  /* neons de teto abaixo da laje (FL + WB) */
  neonBatch.addBox(x2 - x1 - 0.8, 0.05, 0.05, NEON, cx, FL + WB - 0.16, z1 + 3.6);
  neonBatch.addBox(x2 - x1 - 0.8, 0.05, 0.05, CY, cx, FL + WB - 0.16, z2 - 3.3);
}

export function buildMasterSuite() {
  const rect = BUNKER_PLAN.salas.find((s) => s.id === 'mestre');
  if (!rect) return;
  addBathroom(rect);
  addCloset(rect);
  addDevStation(rect);
  addCocoonBed(rect);
  addLounge(rect);
  addDecor(rect);
}
