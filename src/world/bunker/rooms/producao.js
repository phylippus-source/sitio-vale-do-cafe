/* Bunker · Produção (Etapa B4): hidroponia 3 níveis, laboratórios ISO 7, sala limpa ISO 5 e oficina. */
import { K, PAL } from '../../../config/palette.js';
import { BUNKER_PLAN } from '../../../data/bunker-plan.js';
import { addCollider } from '../../scene.js';
import { bunkerBatch, glowBatch, neonBatch, FL, WB, CY, GRN } from '../shell.js';

const BASE_Y = FL + 0.065;
const CEIL_Y = FL + WB - 0.24;

function getRoom(id) {
  return BUNKER_PLAN.salas.find((s) => s.id === id);
}

/* ==================== 1. HIDROPONIA (3 níveis visíveis + reservatório oeste) ==================== */

function addHydroLevel(cx, cz, lenZ, ly, idx) {
  const floraCols = [PAL.flora.leafGreen, PAL.flora.cropGreenA, PAL.flora.sage, PAL.flora.lime];
  bunkerBatch.addBox(0.7, 0.1, lenZ - 0.14, K.steel, cx, ly, cz);
  bunkerBatch.addBox(0.62, 0.03, lenZ - 0.22, PAL.dark.slate, cx, ly + 0.105, cz);
  const count = Math.max(4, Math.floor((lenZ - 0.36) / 0.36));
  const zStart = cz - ((count - 1) * 0.36) / 2;
  for (let i = 0; i < count; i++) {
    const px = cx + (i % 2 === 0 ? -0.15 : 0.15);
    const pz = zStart + i * 0.36;
    const col = floraCols[(i + idx) % floraCols.length];
    bunkerBatch.addSphere(0.155, col, px, ly + 0.26, pz, 1.05, 0.85, 1.05);
  }
  const ledCol = idx % 2 === 0 ? PAL.neon.magenta : PAL.neon.violet;
  bunkerBatch.addBox(0.34, 0.03, lenZ - 0.24, K.steelD, cx, ly + 0.585, cz);
  neonBatch.addBox(0.24, 0.025, lenZ - 0.3, ledCol, cx, ly + 0.555, cz);
}

function addHydroRack(cx, cz, lenZ) {
  const halfZ = lenZ / 2 - 0.03;
  [-halfZ, 0, halfZ].forEach((oz) => {
    bunkerBatch.addBox(0.06, 2.46, 0.06, K.steel, cx - 0.41, BASE_Y, cz + oz);
    bunkerBatch.addBox(0.06, 2.46, 0.06, K.steel, cx + 0.41, BASE_Y, cz + oz);
  });
  bunkerBatch.addBox(0.72, 0.04, lenZ - 0.14, K.steel, cx, BASE_Y + 2.42, cz);
  [BASE_Y + 0.42, BASE_Y + 1.12, BASE_Y + 1.82].forEach((ly, idx) => {
    addHydroLevel(cx, cz, lenZ, ly, idx);
  });
  addCollider(cx - 0.46, cz - lenZ / 2 - 0.02, cx + 0.46, cz + lenZ / 2 + 0.02, 'u');
}

function addHydroReservoir({ x1 }) {
  const tx = x1 + 0.85;
  [-3.8, -2.2].forEach((tz) => {
    bunkerBatch.addCylinder(0.58, 0.06, K.steelD, tx, BASE_Y, tz, 12);
    bunkerBatch.addCylinder(0.52, 1.6, PAL.water.trough, tx, BASE_Y + 0.065, tz, 14);
    bunkerBatch.addCylinder(0.555, 0.08, K.steel, tx, BASE_Y + 0.85, tz, 14);
    bunkerBatch.addCylinder(0.46, 0.08, K.steelD, tx, BASE_Y + 1.67, tz, 12);
    neonBatch.addBox(0.03, 1.1, 0.04, CY, tx + 0.55, BASE_Y + 0.32, tz);
  });
  addCollider(tx - 0.6, -4.45, tx + 0.6, -1.55, 'u');

  const bx = x1 + 0.8;
  bunkerBatch.addBox(0.68, 0.82, 2.3, K.steelD, bx, BASE_Y, 1.4);
  bunkerBatch.addBox(0.74, 0.05, 2.38, K.steel, bx, BASE_Y + 0.825, 1.4);
  const doserCols = [PAL.neon.amber, PAL.flora.lime, PAL.neon.magenta];
  [0.65, 1.4, 2.15].forEach((dz, i) => {
    bunkerBatch.addCylinder(0.14, 0.42, doserCols[i], bx - 0.06, BASE_Y + 0.88, dz, 10);
    bunkerBatch.addCylinder(0.105, 0.05, K.steelD, bx - 0.06, BASE_Y + 1.305, dz, 10);
  });
  bunkerBatch.addBox(0.12, 0.42, 0.56, PAL.dark.deviceBlack, bx + 0.22, BASE_Y + 0.88, 1.4);
  neonBatch.addBox(0.03, 0.34, 0.48, GRN, bx + 0.305, BASE_Y + 0.92, 1.4);
  bunkerBatch.addBeam(
    [tx + 0.7, BASE_Y + 0.22, -4.0],
    [tx + 0.7, BASE_Y + 0.22, 2.3],
    0.04,
    K.steel,
    8,
  );
  addCollider(bx - 0.4, 0.2, bx + 0.42, 2.6, 'u');
}

function buildHydroponicsRoom() {
  const rect = getRoom('hidroponia');
  if (!rect) return;
  addHydroReservoir(rect);
  /* 4 racks ao sul e 2 a nordeste: mantem corredor em L livre entre porta galeria (x=7, z=-1) e agua (x=-0.25, z=3.5) */
  [-1.65, 0.55, 2.75, 4.95].forEach((cx) => addHydroRack(cx, -3.7, 2.8));
  [2.25, 4.75].forEach((cx) => addHydroRack(cx, 1.7, 2.7));
  glowBatch.addBox(6.4, 0.04, 0.06, PAL.light.white, 1.65, CEIL_Y, -3.7);
  glowBatch.addBox(3.6, 0.04, 0.06, PAL.light.white, 3.5, CEIL_Y, 1.7);
}

/* ==================== 2. LABORATÓRIOS ISO 7 ==================== */

function addLabBench(x, zCenter, lenZ) {
  bunkerBatch.addBox(0.78, 0.84, lenZ, K.white, x, BASE_Y, zCenter);
  bunkerBatch.addBox(0.84, 0.05, lenZ + 0.08, PAL.metal.blueSteel, x, BASE_Y + 0.845, zCenter);
  addCollider(x - 0.44, zCenter - lenZ / 2 - 0.06, x + 0.44, zCenter + lenZ / 2 + 0.06, 'u');
}

function addLabWestEquip(rect) {
  const bx = rect.x1 + 0.72;
  const topY = BASE_Y + 0.9;
  addLabBench(bx, -41.15, 4.6);
  /* UHPLC-MS/MS: torre UHPLC + espectrometro de massas + monitor */
  bunkerBatch.addBox(0.54, 0.18, 0.56, K.white, bx, topY, -42.1);
  bunkerBatch.addBox(0.5, 0.18, 0.52, PAL.light.tileGrey, bx, topY + 0.185, -42.1);
  bunkerBatch.addBox(0.54, 0.18, 0.56, K.white, bx, topY + 0.37, -42.1);
  bunkerBatch.addCylinder(0.07, 0.22, PAL.glass.iceBlue, bx - 0.1, topY + 0.555, -42.22, 8);
  bunkerBatch.addCylinder(0.07, 0.22, PAL.glass.iceBlue, bx + 0.1, topY + 0.555, -41.98, 8);
  bunkerBatch.addBox(0.66, 0.6, 0.96, K.white, bx, topY, -40.8);
  bunkerBatch.addBox(0.03, 0.42, 0.86, PAL.dark.slate, bx + 0.355, topY + 0.09, -40.8);
  neonBatch.addBox(0.03, 0.04, 0.68, CY, bx + 0.385, topY + 0.44, -40.8);
  bunkerBatch.addBox(0.06, 0.38, 0.54, PAL.dark.deviceBlack, bx + 0.08, topY + 0.08, -39.5);
  neonBatch.addBox(0.03, 0.3, 0.46, GRN, bx + 0.135, topY + 0.12, -39.5);

  addLabBench(bx, -35.85, 4.4);
  /* qPCR + rotavapor */
  bunkerBatch.addBox(0.52, 0.32, 0.54, K.white, bx, topY, -37.1);
  bunkerBatch.addBox(0.44, 0.12, 0.46, PAL.dark.deviceBlack, bx, topY + 0.325, -37.1);
  neonBatch.addBox(0.03, 0.18, 0.28, CY, bx + 0.285, topY + 0.08, -37.1);
  bunkerBatch.addCylinder(0.18, 0.18, K.steel, bx + 0.1, topY, -35.2, 10);
  bunkerBatch.addBox(0.08, 0.72, 0.08, K.steelD, bx - 0.2, topY, -34.75);
  bunkerBatch.addBeam(
    [bx - 0.16, topY + 0.66, -34.75],
    [bx + 0.12, topY + 0.34, -35.15],
    0.085,
    PAL.glass.iceBlue,
    10,
  );
  bunkerBatch.addSphere(0.13, PAL.glass.showerGlass, bx + 0.14, topY + 0.28, -35.2, 1, 1, 1);
  bunkerBatch.addSphere(0.12, PAL.glass.iceBlue, bx - 0.18, topY + 0.32, -34.35, 1, 1, 1);
}

function addBiosafetyAndFridge(rect) {
  const bx = rect.x1 + 0.75;
  /* Cabine de seguranca biologica Classe II B2 */
  bunkerBatch.addBox(0.84, 0.78, 1.56, K.steelD, bx, BASE_Y, -31.8);
  bunkerBatch.addBox(0.88, 1.28, 1.62, K.white, bx, BASE_Y + 0.785, -31.8);
  bunkerBatch.addBox(
    0.04,
    0.62,
    1.48,
    PAL.glass.showerGlass,
    bx + 0.465,
    BASE_Y + 0.94,
    -31.8,
    [0, 0, 0.12],
  );
  neonBatch.addBox(0.04, 0.04, 1.36, PAL.light.white, bx + 0.46, BASE_Y + 1.62, -31.8);
  bunkerBatch.addBox(0.68, 0.32, 1.4, K.steel, bx - 0.04, BASE_Y + 2.07, -31.8);
  bunkerBatch.addCylinder(0.15, 0.32, K.steelD, bx - 0.04, BASE_Y + 2.395, -31.8, 10);
  addCollider(bx - 0.46, -32.65, bx + 0.48, -30.95, 'u');

  /* Geladeira de reagentes */
  bunkerBatch.addBox(0.78, 2.02, 1.04, K.white, bx, BASE_Y, -28.8);
  bunkerBatch.addBox(0.72, 0.18, 0.96, K.steelD, bx, BASE_Y + 2.025, -28.8);
  bunkerBatch.addBox(0.04, 1.48, 0.9, PAL.glass.iceBlue, bx + 0.415, BASE_Y + 0.36, -28.8);
  bunkerBatch.addBox(0.03, 0.45, 0.04, K.steel, bx + 0.45, BASE_Y + 1.0, -28.45);
  neonBatch.addBox(0.03, 0.08, 0.18, GRN, bx + 0.42, BASE_Y + 1.9, -28.8);
  addCollider(bx - 0.44, -29.36, bx + 0.46, -28.24, 'u');
}

function addLabEastEquip(rect) {
  const bx = rect.x2 - 0.72;
  /* 2 biorreatores cilindricos 10 L sobre skid inox */
  bunkerBatch.addBox(0.86, 0.24, 3.2, K.steelD, bx, BASE_Y, -41.7);
  bunkerBatch.addBox(0.92, 0.04, 3.26, K.steel, bx, BASE_Y + 0.245, -41.7);
  [-42.5, -40.9].forEach((bz) => {
    bunkerBatch.addCylinder(0.26, 0.14, K.steel, bx, BASE_Y + 0.29, bz, 12);
    bunkerBatch.addCylinder(0.22, 0.68, PAL.glass.iceBlue, bx, BASE_Y + 0.435, bz, 14);
    bunkerBatch.addCylinder(0.26, 0.07, K.steel, bx, BASE_Y + 1.12, bz, 12);
    bunkerBatch.addCylinder(0.09, 0.28, K.steelD, bx, BASE_Y + 1.195, bz, 8);
    bunkerBatch.addBox(0.36, 0.84, 0.4, K.white, bx, BASE_Y + 0.29, bz + 0.48);
    neonBatch.addBox(0.03, 0.22, 0.28, CY, bx - 0.205, BASE_Y + 0.76, bz + 0.48);
  });
  addCollider(bx - 0.48, -43.35, bx + 0.48, -40.05, 'u');

  /* Bancada leste preparo + centrifuga + autoclave */
  addLabBench(bx, -36.4, 5.8);
  const topY = BASE_Y + 0.9;
  bunkerBatch.addBox(0.56, 0.04, 0.8, K.steel, bx, topY, -38.4);
  bunkerBatch.addCylinder(0.025, 0.26, K.steel, bx + 0.2, topY + 0.045, -38.4, 6);
  bunkerBatch.addBox(0.54, 0.34, 0.58, K.white, bx, topY, -36.4);
  bunkerBatch.addBox(0.46, 0.08, 0.5, K.steelD, bx, topY + 0.345, -36.4);
  bunkerBatch.addBox(0.48, 0.28, 0.46, K.white, bx, topY, -34.5);
  neonBatch.addBox(0.03, 0.14, 0.24, CY, bx - 0.265, topY + 0.1, -34.5);

  bunkerBatch.addBox(0.76, 1.38, 0.82, K.steel, bx, BASE_Y, -32.1);
  bunkerBatch.addCylinder(0.24, 0.06, K.steelD, bx - 0.41, BASE_Y + 0.72, -32.1, 12, null, [
    0,
    0,
    Math.PI / 2,
  ]);
  neonBatch.addBox(0.03, 0.08, 0.16, PAL.neon.amber, bx - 0.405, BASE_Y + 1.2, -32.1);
  addCollider(bx - 0.44, -32.55, bx + 0.44, -31.65, 'u');

  addLabBench(bx, -29.3, 3.8);
  bunkerBatch.addBox(0.06, 0.38, 0.54, PAL.dark.deviceBlack, bx - 0.08, topY + 0.08, -28.6);
  neonBatch.addBox(0.03, 0.3, 0.46, CY, bx - 0.135, topY + 0.12, -28.6);
}

function buildLabsRoom() {
  const rect = getRoom('labs');
  if (!rect) return;
  addLabWestEquip(rect);
  addBiosafetyAndFridge(rect);
  addLabEastEquip(rect);
  glowBatch.addBox(0.08, 0.04, 14.5, PAL.light.white, (rect.x1 + rect.x2) / 2, CEIL_Y, -35.2);
}

/* ==================== 3. SALA LIMPA ISO 5 ==================== */

function addMasklessLitho(rect) {
  const lx = rect.x1 + 0.82;
  const lz = -23.8;
  [
    [-0.36, -1.25],
    [0.36, -1.25],
    [-0.36, 1.25],
    [0.36, 1.25],
  ].forEach(([ox, oz]) => {
    bunkerBatch.addCylinder(0.11, 0.72, K.steelD, lx + ox, BASE_Y, lz + oz, 10);
  });
  bunkerBatch.addBox(0.96, 0.14, 3.1, PAL.dark.deviceBlack, lx, BASE_Y + 0.725, lz);
  bunkerBatch.addBox(0.9, 0.03, 3.02, K.steel, lx, BASE_Y + 0.87, lz);
  bunkerBatch.addBox(0.72, 0.68, 1.25, K.white, lx, BASE_Y + 0.905, lz - 0.2);
  bunkerBatch.addBox(0.03, 0.42, 0.88, PAL.glass.showerGlass, lx + 0.385, BASE_Y + 1.04, lz - 0.2);
  neonBatch.addBox(0.38, 0.04, 0.56, PAL.neon.violet, lx + 0.06, BASE_Y + 0.91, lz - 0.2);
  bunkerBatch.addCylinder(0.12, 0.45, K.steelD, lx, BASE_Y + 1.59, lz - 0.2, 12);
  neonBatch.addCylinder(0.08, 0.04, PAL.neon.violet, lx, BASE_Y + 2.045, lz - 0.2, 10);
  bunkerBatch.addBox(0.06, 0.36, 0.52, PAL.dark.deviceBlack, lx + 0.12, BASE_Y + 0.94, lz + 1.05);
  neonBatch.addBox(0.03, 0.28, 0.44, CY, lx + 0.175, BASE_Y + 0.98, lz + 1.05);
  addCollider(lx - 0.52, lz - 1.58, lx + 0.52, lz + 1.58, 'u');
}

function addCleanGowning(rect) {
  const gx = rect.x1 + 0.64;
  const gz = -16.1;
  bunkerBatch.addBox(0.64, 2.1, 1.65, K.steel, gx, BASE_Y, gz);
  bunkerBatch.addBox(0.03, 1.9, 0.72, K.white, gx + 0.34, BASE_Y + 0.1, gz - 0.4);
  bunkerBatch.addBox(0.03, 1.9, 0.72, K.white, gx + 0.34, BASE_Y + 0.1, gz + 0.4);
  bunkerBatch.addBox(0.03, 0.7, 0.18, PAL.glass.iceBlue, gx + 0.375, BASE_Y + 1.15, gz - 0.4);
  bunkerBatch.addBox(0.03, 0.7, 0.18, PAL.glass.iceBlue, gx + 0.375, BASE_Y + 1.15, gz + 0.4);
  bunkerBatch.addBox(0.46, 0.42, 1.35, K.white, gx + 0.72, BASE_Y, gz);
  bunkerBatch.addBox(0.5, 0.04, 1.4, K.steel, gx + 0.72, BASE_Y + 0.425, gz);
  addCollider(gx - 0.36, gz - 0.88, gx + 1.0, gz + 0.88, 'u');
}

function addTubeFurnaceAndRie(rect) {
  const fx = rect.x2 - 0.72;
  const fz = -24.4;
  /* Forno tubular 1200 C */
  bunkerBatch.addBox(0.92, 0.84, 2.2, K.steel, fx, BASE_Y, fz);
  bunkerBatch.addBox(0.62, 0.62, 1.45, K.steelD, fx, BASE_Y + 0.845, fz);
  bunkerBatch.addBeam(
    [fx, BASE_Y + 1.16, fz - 1.02],
    [fx, BASE_Y + 1.16, fz + 1.02],
    0.09,
    PAL.glass.iceBlue,
    12,
  );
  neonBatch.addBox(0.04, 0.14, 0.72, PAL.neon.amber, fx - 0.335, BASE_Y + 1.1, fz);
  neonBatch.addCylinder(0.11, 0.04, PAL.neon.amber, fx, BASE_Y + 1.16, fz - 1.04, 10, null, [
    Math.PI / 2,
    0,
    0,
  ]);
  neonBatch.addCylinder(0.11, 0.04, PAL.neon.amber, fx, BASE_Y + 1.16, fz + 1.04, 10, null, [
    Math.PI / 2,
    0,
    0,
  ]);
  bunkerBatch.addBox(0.76, 0.22, 1.56, K.steelD, fx, BASE_Y + 2.24, fz);
  bunkerBatch.addCylinder(0.13, 0.28, K.steel, fx, BASE_Y + 2.465, fz, 10);
  addCollider(fx - 0.5, fz - 1.15, fx + 0.5, fz + 1.15, 'u');

  /* Bancada spin-coater e metrologia */
  bunkerBatch.addBox(0.82, 0.86, 2.0, K.white, fx, BASE_Y, -21.3);
  bunkerBatch.addBox(0.88, 0.05, 2.08, K.steel, fx, BASE_Y + 0.865, -21.3);
  bunkerBatch.addCylinder(0.18, 0.18, K.steelD, fx, BASE_Y + 0.92, -21.8, 12);
  bunkerBatch.addBox(0.42, 0.48, 0.42, K.white, fx, BASE_Y + 0.92, -20.8);
  neonBatch.addBox(0.03, 0.2, 0.28, CY, fx - 0.235, BASE_Y + 1.08, -20.8);
  addCollider(fx - 0.48, -22.36, fx + 0.48, -20.24, 'u');

  /* Camara RIE */
  const rz = -16.3;
  bunkerBatch.addBox(0.96, 0.92, 1.85, K.white, fx, BASE_Y, rz);
  bunkerBatch.addCylinder(0.38, 0.62, K.steel, fx, BASE_Y + 0.925, rz - 0.35, 14);
  bunkerBatch.addBox(0.42, 0.34, 0.42, K.steelD, fx, BASE_Y + 1.55, rz - 0.35);
  neonBatch.addBox(0.04, 0.22, 0.26, PAL.neon.violet, fx - 0.39, BASE_Y + 1.12, rz - 0.35);
  bunkerBatch.addBox(0.56, 0.44, 0.56, K.steelD, fx, BASE_Y + 0.925, rz + 0.45);
  neonBatch.addBox(0.03, 0.24, 0.32, CY, fx - 0.31, BASE_Y + 1.06, rz + 0.45);
  addCollider(fx - 0.52, rz - 0.96, fx + 0.52, rz + 0.96, 'u');
}

function buildCleanRoom() {
  const rect = getRoom('limpa');
  if (!rect) return;
  addMasklessLitho(rect);
  addCleanGowning(rect);
  addTubeFurnaceAndRie(rect);
  const cx = (rect.x1 + rect.x2) / 2;
  [-24.5, -21.8, -19.0, -16.2].forEach((hz) => {
    bunkerBatch.addBox(1.8, 0.06, 1.4, K.steel, cx, CEIL_Y + 0.02, hz);
    glowBatch.addBox(1.66, 0.025, 1.26, PAL.light.white, cx, CEIL_Y - 0.01, hz);
  });
}

/* ==================== 4. OFICINA MAKER ==================== */

function addCncAndLathe(rect) {
  /* Router CNC / fresadora na metade sul-oeste */
  const cx = rect.x1 + 1.9;
  const cz = rect.z1 + 1.85;
  bunkerBatch.addBox(2.3, 0.72, 1.85, K.steelD, cx, BASE_Y, cz);
  bunkerBatch.addBox(2.36, 0.08, 1.9, K.steel, cx, BASE_Y + 0.725, cz);
  bunkerBatch.addBox(2.0, 0.04, 1.56, K.woodL, cx, BASE_Y + 0.81, cz);
  [-0.86, 0.86].forEach((oz) => {
    bunkerBatch.addBox(0.14, 0.92, 0.24, K.orange, cx + 0.15, BASE_Y + 0.81, cz + oz);
  });
  bunkerBatch.addBox(0.2, 0.22, 1.98, K.orange, cx + 0.15, BASE_Y + 1.56, cz);
  bunkerBatch.addBox(0.04, 0.05, 1.92, K.steel, cx + 0.02, BASE_Y + 1.66, cz);
  bunkerBatch.addBox(0.22, 0.42, 0.26, K.steelD, cx - 0.04, BASE_Y + 1.38, cz);
  bunkerBatch.addCylinder(0.075, 0.36, K.steel, cx - 0.04, BASE_Y + 1.02, cz, 10);
  bunkerBatch.addBox(0.48, 1.35, 0.56, K.steelD, cx - 1.22, BASE_Y, cz + 0.6);
  neonBatch.addBox(0.32, 0.24, 0.03, CY, cx - 1.22, BASE_Y + 0.98, cz + 0.905);
  addCollider(cx - 1.48, cz - 0.98, cx + 1.2, cz + 0.98, 'u');

  /* Torno mecanico ao sul-centro */
  const lx = rect.x1 + 4.85;
  const lz = rect.z1 + 1.35;
  bunkerBatch.addBox(0.42, 0.72, 0.68, K.steelD, lx - 0.7, BASE_Y, lz);
  bunkerBatch.addBox(0.42, 0.72, 0.68, K.steelD, lx + 0.7, BASE_Y, lz);
  bunkerBatch.addBox(2.02, 0.07, 0.78, K.steel, lx, BASE_Y + 0.725, lz);
  bunkerBatch.addBox(1.9, 0.18, 0.36, K.steel, lx, BASE_Y + 0.8, lz);
  bunkerBatch.addBox(0.52, 0.48, 0.46, K.steelD, lx - 0.7, BASE_Y + 0.985, lz);
  bunkerBatch.addBox(0.14, 0.44, 0.42, K.orange, lx - 1.04, BASE_Y + 0.99, lz);
  bunkerBatch.addBeam(
    [lx - 0.42, BASE_Y + 1.22, lz],
    [lx - 0.26, BASE_Y + 1.22, lz],
    0.14,
    K.black,
    12,
  );
  bunkerBatch.addBox(0.34, 0.22, 0.42, K.steelD, lx + 0.1, BASE_Y + 0.985, lz);
  bunkerBatch.addBox(0.32, 0.3, 0.28, K.steelD, lx + 0.74, BASE_Y + 0.985, lz);
  addCollider(lx - 1.14, lz - 0.44, lx + 1.04, lz + 0.44, 'u');
}

function addWeldingBench(rect) {
  const wx = rect.x2 - 1.5;
  const wz = rect.z1 + 1.35;
  bunkerBatch.addBox(1.84, 0.8, 0.86, K.steelD, wx, BASE_Y, wz);
  bunkerBatch.addBox(1.96, 0.06, 0.94, K.steel, wx, BASE_Y + 0.805, wz);
  bunkerBatch.addBox(0.26, 0.2, 0.32, K.blue, wx - 0.58, BASE_Y + 0.87, wz + 0.34);
  bunkerBatch.addBox(0.22, 0.08, 0.12, K.steelD, wx - 0.58, BASE_Y + 1.075, wz + 0.34);
  bunkerBatch.addBox(0.48, 0.72, 0.64, K.red, wx + 0.65, BASE_Y, wz + 1.2);
  neonBatch.addBox(0.24, 0.08, 0.03, PAL.neon.amber, wx + 0.65, BASE_Y + 0.56, wz + 1.545);
  bunkerBatch.addCylinder(0.12, 1.35, PAL.flora.fernGreen, wx + 0.65, BASE_Y, wz + 0.68, 10);
  addCollider(wx - 1.0, wz - 0.5, wx + 1.02, wz + 1.58, 'u');
}

function addElectronicsBench(rect) {
  const ex = rect.x1 + 2.1;
  const ez = rect.z2 - 1.05;
  bunkerBatch.addBox(2.84, 0.78, 0.76, K.steelD, ex, BASE_Y, ez);
  bunkerBatch.addBox(2.96, 0.05, 0.86, K.woodL, ex, BASE_Y + 0.785, ez);
  bunkerBatch.addBox(1.2, 0.015, 0.54, PAL.dark.slate, ex, BASE_Y + 0.84, ez - 0.06);
  [-1.3, 0, 1.3].forEach((ox) => {
    bunkerBatch.addBox(0.05, 0.4, 0.28, K.steelD, ex + ox, BASE_Y + 0.84, ez + 0.24);
  });
  bunkerBatch.addBox(2.8, 0.04, 0.34, K.steel, ex, BASE_Y + 1.24, ez + 0.24);
  /* osciloscopio e fonte com telas verdes */
  bunkerBatch.addBox(0.4, 0.24, 0.22, K.white, ex - 0.75, BASE_Y + 1.285, ez + 0.22);
  neonBatch.addBox(0.22, 0.15, 0.03, GRN, ex - 0.75, BASE_Y + 1.33, ez + 0.09);
  bunkerBatch.addBox(0.32, 0.2, 0.24, K.steel, ex + 0.05, BASE_Y + 1.285, ez + 0.22);
  neonBatch.addBox(0.2, 0.08, 0.03, GRN, ex + 0.05, BASE_Y + 1.35, ez + 0.08);
  bunkerBatch.addBox(0.22, 0.14, 0.24, K.blue, ex + 0.75, BASE_Y + 0.84, ez + 0.05);
  bunkerBatch.addCylinder(0.2, 0.05, PAL.dark.deviceBlack, ex, BASE_Y + 0.52, ez - 0.9, 10);
  bunkerBatch.addCylinder(0.04, 0.515, K.steelD, ex, BASE_Y, ez - 0.9, 6);
  addCollider(ex - 1.5, ez - 0.48, ex + 1.5, ez + 0.48, 'u');
}

function addCoreXYPrinter(px, pz, partCol) {
  const py = BASE_Y + 0.86;
  bunkerBatch.addBox(0.56, 0.14, 0.56, PAL.dark.deviceBlack, px, py, pz);
  [
    [-0.25, -0.25],
    [0.25, -0.25],
    [-0.25, 0.25],
    [0.25, 0.25],
  ].forEach(([ox, oz]) => {
    bunkerBatch.addBox(0.04, 0.54, 0.04, K.steel, px + ox, py + 0.145, pz + oz);
  });
  bunkerBatch.addBox(0.56, 0.05, 0.56, PAL.dark.deviceBlack, px, py + 0.69, pz);
  bunkerBatch.addBox(0.44, 0.5, 0.03, PAL.dark.slate, px, py + 0.15, pz + 0.21);
  bunkerBatch.addBox(0.46, 0.03, 0.04, K.steel, px, py + 0.52, pz);
  bunkerBatch.addBox(0.32, 0.03, 0.32, K.steelD, px, py + 0.24, pz);
  bunkerBatch.addBox(0.12, 0.14, 0.12, partCol, px, py + 0.275, pz);
  neonBatch.addBox(0.44, 0.025, 0.03, CY, px, py + 0.65, pz - 0.27);
  neonBatch.addBox(0.16, 0.08, 0.03, CY, px, py + 0.03, pz - 0.305);
}

function addPrintersAndRack(rect) {
  const bx = rect.x1 + 5.7;
  const bz = rect.z2 - 1.05;
  bunkerBatch.addBox(2.96, 0.8, 0.82, K.steelD, bx, BASE_Y, bz);
  bunkerBatch.addBox(3.06, 0.05, 0.9, K.woodL, bx, BASE_Y + 0.805, bz);
  const partCols = [K.orange, CY, PAL.flora.lime];
  [-0.95, 0, 0.95].forEach((ox, i) => addCoreXYPrinter(bx + ox, bz, partCols[i]));
  addCollider(bx - 1.56, bz - 0.48, bx + 1.56, bz + 0.48, 'u');

  /* Estante de chapas e filamentos a nordeste */
  const rx = rect.x2 - 0.85;
  const rz = rect.z2 - 1.9;
  [-1.02, 0, 1.02].forEach((oz) => {
    bunkerBatch.addBox(0.72, 2.15, 0.06, K.steelD, rx, BASE_Y, rz + oz);
  });
  [K.woodL, PAL.glass.iceBlue, K.steel, K.woodD].forEach((col, i) => {
    bunkerBatch.addBox(0.03, 0.96, 0.92, col, rx - 0.2 + i * 0.13, BASE_Y + 0.04, rz - 0.5);
  });
  bunkerBatch.addBox(0.64, 0.04, 1.98, K.steel, rx, BASE_Y + 1.18, rz);
  bunkerBatch.addBox(0.64, 0.04, 1.98, K.steel, rx, BASE_Y + 1.68, rz);
  const spoolCols = [K.orange, CY, K.yellow, PAL.neon.magenta, PAL.flora.lime, K.red];
  for (let i = 0; i < 6; i++) {
    const sz = rz - 0.78 + i * 0.31;
    bunkerBatch.addCylinder(0.11, 0.07, spoolCols[i], rx, BASE_Y + 1.225, sz, 10);
    bunkerBatch.addCylinder(0.11, 0.07, spoolCols[(i + 2) % 6], rx, BASE_Y + 1.725, sz, 10);
  }
  addCollider(rx - 0.4, rz - 1.08, rx + 0.4, rz + 1.08, 'u');
}

function buildWorkshopRoom() {
  const rect = getRoom('oficina');
  if (!rect) return;
  addCncAndLathe(rect);
  addWeldingBench(rect);
  addElectronicsBench(rect);
  addPrintersAndRack(rect);
  const cx = (rect.x1 + rect.x2) / 2;
  glowBatch.addBox(7.2, 0.04, 0.08, PAL.light.white, cx, CEIL_Y, rect.z1 + 2.0);
  glowBatch.addBox(7.2, 0.04, 0.08, PAL.light.white, cx, CEIL_Y, rect.z2 - 2.0);
}

export function buildProductionRooms() {
  buildHydroponicsRoom();
  buildLabsRoom();
  buildCleanRoom();
  buildWorkshopRoom();
}
