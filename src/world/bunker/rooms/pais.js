/* Bunker · Suíte dos pais: banheiro privativo, cama de casal, criados-mudos, guarda-roupa, cômoda e leitura. */
import { K, PAL, AZB, WHT, IRON, MARB, CW, TERRA } from '../../../config/palette.js';
import { BUNKER_PLAN } from '../../../data/bunker-plan.js';
import { wall } from '../../casa/base.js';
import { addCollider } from '../../scene.js';
import {
  bunkerBatch,
  bunkerWallBatch,
  glowBatch,
  FL,
  WB,
  PW,
  addBunkerWallCollider,
} from '../shell.js';

const FLOOR_TOP = FL + 0.065;
const OVER_RUG = FL + 0.085;
const BATH_TOP = FL + 0.085;
const BATH_TH = 0.18;

function addBathroomFixtures(x1, z1) {
  const bx = x1 + 0.72;
  const bz = z1 + 0.72;
  bunkerBatch.addBox(1.0, 0.04, 1.0, K.ice, bx, BATH_TOP, bz);
  bunkerBatch.addBox(0.04, 1.9, 1.0, PAL.glass.showerGlass, bx + 0.5, BATH_TOP + 0.04, bz);
  bunkerBatch.addCylinder(0.025, 1.85, K.steel, bx - 0.42, BATH_TOP + 0.04, bz - 0.35, 6);
  bunkerBatch.addBox(0.24, 0.04, 0.24, K.steel, bx - 0.3, BATH_TOP + 1.86, bz - 0.35);
  bunkerBatch.addBox(0.04, 1.45, 1.75, AZB, x1 + 0.22, BATH_TOP + 0.04, z1 + 1.15);

  const tx = x1 + 1.78;
  const tz = z1 + 0.56;
  bunkerBatch.addBox(0.4, 0.38, 0.56, K.white, tx, BATH_TOP, tz);
  bunkerBatch.addBox(0.38, 0.46, 0.18, K.white, tx, BATH_TOP + 0.38, tz - 0.22);
  bunkerBatch.addBox(0.42, 0.04, 0.46, K.steel, tx, BATH_TOP + 0.39, tz + 0.04);

  const sx = x1 + 2.6;
  const sz = z1 + 0.52;
  bunkerBatch.addBox(0.76, 0.72, 0.48, PAL.wood.oak, sx, BATH_TOP, sz);
  bunkerBatch.addBox(0.8, 0.06, 0.52, MARB, sx, BATH_TOP + 0.72, sz);
  bunkerBatch.addBox(0.44, 0.12, 0.36, K.white, sx, BATH_TOP + 0.78, sz + 0.02);
  bunkerBatch.addCylinder(0.025, 0.22, K.steel, sx, BATH_TOP + 0.78, sz - 0.16, 6);
  bunkerBatch.addBox(0.72, 0.75, 0.04, PAL.glass.iceBlue, sx, BATH_TOP + 1.05, z1 + 0.23);
  glowBatch.addBox(0.56, 0.05, 0.05, PAL.light.warmGlow, sx, BATH_TOP + 1.84, z1 + 0.25);
}

function addBathroom(rect) {
  const xMin = rect.x1 + 0.2;
  const zMin = rect.z1 + 0.2;
  const xWall = rect.x1 + 3.2;
  const zWall = rect.z1 + 2.4;
  const doorLo = rect.x1 + 1.95;
  const doorHi = rect.x1 + 2.85;
  const gaps = [[doorLo, doorHi, 0, 2.2]];

  wall(bunkerWallBatch, 'z', xWall, zMin, zWall, [], FL + 0.07, WB - 0.12, BATH_TH, PW, null);
  addBunkerWallCollider('z', xWall, zMin, zWall, [], BATH_TH);

  wall(bunkerWallBatch, 'x', zWall, xMin, xWall, gaps, FL + 0.065, WB - 0.11, BATH_TH, PW, null);
  addBunkerWallCollider('x', zWall, xMin, xWall, gaps, BATH_TH);

  bunkerBatch.addBox(0.06, 2.135, BATH_TH + 0.04, K.woodD, doorLo + 0.04, FLOOR_TOP, zWall);
  bunkerBatch.addBox(0.06, 2.135, BATH_TH + 0.04, K.woodD, doorHi - 0.04, FLOOR_TOP, zWall);
  bunkerBatch.addBox(0.9, 0.06, BATH_TH + 0.05, K.woodD, (doorLo + doorHi) / 2, FL + 2.2, zWall);

  const floorX1 = xMin + 0.05;
  const floorX2 = xWall - 0.14;
  const floorZ1 = zMin + 0.05;
  const floorZ2 = zWall - 0.14;
  bunkerBatch.addBox(
    floorX2 - floorX1,
    0.02,
    floorZ2 - floorZ1,
    MARB,
    (floorX1 + floorX2) / 2,
    FLOOR_TOP,
    (floorZ1 + floorZ2) / 2,
  );

  addBathroomFixtures(rect.x1, rect.z1);
  addCollider(rect.x1 + 0.2, rect.z1 + 0.2, rect.x1 + 1.3, rect.z1 + 1.25, 'u');
  addCollider(rect.x1 + 2.15, rect.z1 + 0.2, rect.x1 + 3.05, rect.z1 + 0.8, 'u');
}

function addNightstand(x, z) {
  bunkerBatch.addBox(0.5, 0.48, 0.5, K.woodL, x, OVER_RUG, z);
  bunkerBatch.addBox(0.54, 0.04, 0.54, PAL.wood.darkWalnut, x, OVER_RUG + 0.48, z);
  bunkerBatch.addCylinder(0.09, 0.04, IRON, x, OVER_RUG + 0.52, z, 8);
  bunkerBatch.addCylinder(0.02, 0.2, K.steel, x, OVER_RUG + 0.56, z, 6);
  glowBatch.addCylinder(0.14, 0.2, PAL.light.warmGlow, x, OVER_RUG + 0.76, z, 8, 0.09);
}

function addBedArea(rect) {
  const bedZ = -1.2;
  const headX = rect.x2 - 0.25;
  const bedX = headX - 1.12;
  const rugX = rect.x2 - 1.75;

  bunkerBatch.addBox(3.1, 0.015, 3.8, PAL.stone.sandstone, rugX, FLOOR_TOP, bedZ);

  bunkerBatch.addBox(0.14, 1.25, 2.9, PAL.wood.darkWalnut, headX, OVER_RUG, bedZ);
  bunkerBatch.addBox(2.05, 0.34, 1.9, K.woodD, bedX, OVER_RUG, bedZ);
  bunkerBatch.addBox(1.96, 0.24, 1.82, PAL.light.ivory, bedX - 0.02, OVER_RUG + 0.34, bedZ);
  bunkerBatch.addBox(1.32, 0.1, 1.86, TERRA, bedX - 0.32, OVER_RUG + 0.58, bedZ);
  bunkerBatch.addBox(0.42, 0.14, 0.72, WHT, headX - 0.34, OVER_RUG + 0.58, bedZ - 0.46);
  bunkerBatch.addBox(0.42, 0.14, 0.72, WHT, headX - 0.34, OVER_RUG + 0.58, bedZ + 0.46);

  addNightstand(headX - 0.32, bedZ - 1.26);
  addNightstand(headX - 0.32, bedZ + 1.26);

  addCollider(bedX - 1.05, bedZ - 1.55, rect.x2 - 0.15, bedZ + 1.55, 'u');
}

function addWardrobeAndDresser(rect) {
  const wx = rect.x2 - 1.75;
  const wz = rect.z2 - 0.52;
  bunkerBatch.addBox(2.7, 0.08, 0.62, PAL.wood.darkWalnut, wx, FLOOR_TOP, wz);
  bunkerBatch.addBox(2.7, 2.22, 0.62, K.woodD, wx, FLOOR_TOP + 0.08, wz);
  for (let i = -1; i <= 1; i++) {
    bunkerBatch.addBox(0.03, 1.9, 0.03, PAL.clay.gold, wx + i * 0.65, FLOOR_TOP + 0.24, wz - 0.32);
  }
  addCollider(wx - 1.38, wz - 0.34, wx + 1.38, rect.z2 - 0.15, 'u');

  const dx = rect.x2 - 1.45;
  const dz = rect.z1 + 0.48;
  bunkerBatch.addBox(1.5, 0.82, 0.52, K.woodD, dx, FLOOR_TOP, dz);
  bunkerBatch.addBox(1.56, 0.05, 0.56, K.woodL, dx, FLOOR_TOP + 0.82, dz);
  bunkerBatch.addBox(1.1, 0.75, 0.04, CW, dx, FLOOR_TOP + 1.15, rect.z1 + 0.18);
  addCollider(dx - 0.8, rect.z1 + 0.15, dx + 0.8, dz + 0.3, 'u');
}

function addReadingCorner(rect) {
  const rx = rect.x1 + 1.25;
  const rz = rect.z2 - 1.2;

  bunkerBatch.addBox(1.85, 0.015, 1.85, PAL.light.cream, rx, FLOOR_TOP, rz);

  const ax = rx - 0.2;
  const az = rz + 0.2;
  bunkerBatch.addBox(0.86, 0.38, 0.82, PAL.fabric.burgundy, ax, OVER_RUG, az);
  bunkerBatch.addBox(0.2, 0.58, 0.82, PAL.fabric.burgundy, ax - 0.34, OVER_RUG + 0.38, az);
  bunkerBatch.addBox(0.62, 0.24, 0.14, PAL.fabric.burgundy, ax + 0.12, OVER_RUG + 0.38, az - 0.34);
  bunkerBatch.addBox(0.62, 0.24, 0.14, PAL.fabric.burgundy, ax + 0.12, OVER_RUG + 0.38, az + 0.34);

  const tx = rx + 0.58;
  const tz = rz + 0.28;
  bunkerBatch.addCylinder(0.24, 0.04, IRON, tx, OVER_RUG, tz, 10);
  bunkerBatch.addCylinder(0.03, 0.48, K.steelD, tx, OVER_RUG + 0.04, tz, 6);
  bunkerBatch.addCylinder(0.28, 0.04, K.woodL, tx, OVER_RUG + 0.52, tz, 10);

  const lx = rx - 0.68;
  const lz = rz - 0.48;
  bunkerBatch.addCylinder(0.18, 0.04, IRON, lx, OVER_RUG, lz, 8);
  bunkerBatch.addCylinder(0.025, 1.48, K.steelD, lx, OVER_RUG + 0.04, lz, 6);
  glowBatch.addCylinder(0.2, 0.26, PAL.light.warmGlow, lx, OVER_RUG + 1.52, lz, 8, 0.14);

  addCollider(ax - 0.46, az - 0.44, ax + 0.46, az + 0.44, 'u');
  addCollider(tx - 0.3, tz - 0.3, tx + 0.3, tz + 0.3, 'u');
}

/** Constrói a suíte dos pais usando o retângulo dinâmico de `BUNKER_PLAN.salas`. */
export function buildParentsSuite() {
  const rect = BUNKER_PLAN.salas.find((s) => s.id === 'pais');
  if (!rect) return;
  addBathroom(rect);
  addBedArea(rect);
  addWardrobeAndDresser(rect);
  addReadingCorner(rect);
}
