/* Bunker · Quartos (Etapa B2): irmã, sobrinha e convidado com banheiros privativos e mobília. */
import { K, PAL, AZB, TERRA } from '../../../config/palette.js';
import { BUNKER_PLAN } from '../../../data/bunker-plan.js';
import {
  bunkerBatch,
  bunkerWallBatch,
  glowBatch,
  FL,
  WB,
  PW,
  addBunkerWallCollider,
} from '../shell.js';
import { wall } from '../../casa/base.js';

const BATH_TH = 0.16;
const BATH_DOOR_H = 2.2;
const BATH_DOOR_W = 0.85;
const SUB_FLOOR_Y = FL + 0.065;
const BATH_ITEM_Y = FL + 0.09;

function getRoom(id) {
  return BUNKER_PLAN.salas.find((s) => s.id === id);
}

function addToilet(x, z, ry) {
  bunkerBatch.setOrigin(x, 0, z, ry || 0);
  bunkerBatch.addBox(0.42, 0.38, 0.56, K.white, 0, BATH_ITEM_Y, 0);
  bunkerBatch.addBox(0.4, 0.5, 0.18, K.white, 0, BATH_ITEM_Y, -0.35);
  bunkerBatch.addBox(0.44, 0.04, 0.46, K.steel, 0, BATH_ITEM_Y + 0.39, 0.02);
  bunkerBatch.setOrigin(0, 0, 0, 0);
}

function addSink(x, z, ry) {
  bunkerBatch.setOrigin(x, 0, z, ry || 0);
  bunkerBatch.addCylinder(0.09, 0.68, K.white, 0, BATH_ITEM_Y, 0, 6);
  bunkerBatch.addBox(0.6, 0.13, 0.44, K.white, 0, BATH_ITEM_Y + 0.69, 0);
  bunkerBatch.addCylinder(0.03, 0.26, K.steel, 0, BATH_ITEM_Y + 0.83, -0.15, 5);
  bunkerBatch.addBox(0.62, 0.64, 0.04, PAL.glass.iceBlue, 0, BATH_ITEM_Y + 1.24, -0.2);
  bunkerBatch.setOrigin(0, 0, 0, 0);
}

function addShower(x, z, sz) {
  bunkerBatch.addBox(0.96, 0.04, 0.96, K.ice, x, BATH_ITEM_Y, z);
  bunkerBatch.addCylinder(0.028, 1.85, K.steel, x - 0.42, BATH_ITEM_Y + 0.05, z + sz * 0.42, 5);
  bunkerBatch.addBox(0.26, 0.04, 0.26, K.steel, x - 0.32, BATH_ITEM_Y + 1.88, z + sz * 0.38);
  bunkerBatch.addBox(0.04, 1.85, 0.96, PAL.glass.showerGlass, x + 0.48, BATH_ITEM_Y + 0.05, z);
}

function addBathDoorFrame(axis, fixed, center, width) {
  const jamb = 0.06;
  const depth = BATH_TH + 0.03;
  const jambH = BATH_DOOR_H - jamb - 0.065;
  const half = width / 2;
  if (axis === 'x') {
    bunkerBatch.addBox(jamb, jambH, depth, K.woodD, center - half + 0.04, SUB_FLOOR_Y, fixed);
    bunkerBatch.addBox(jamb, jambH, depth, K.woodD, center + half - 0.04, SUB_FLOOR_Y, fixed);
    bunkerBatch.addBox(
      width,
      jamb,
      BATH_TH + 0.04,
      K.woodD,
      center,
      FL + BATH_DOOR_H - jamb,
      fixed,
    );
  }
}

function addBathroom(cfg) {
  const { xStart, xEnd, z1, zBath, doorCenter, accentColor } = cfg;
  const dA = doorCenter - BATH_DOOR_W / 2;
  const dB = doorCenter + BATH_DOOR_W / 2;
  const gaps = [[dA, dB, 0, BATH_DOOR_H]];

  wall(bunkerWallBatch, 'x', zBath, xStart, xEnd, gaps, SUB_FLOOR_Y, WB - 0.11, BATH_TH, PW, null);
  addBunkerWallCollider('x', zBath, xStart, xEnd, gaps, BATH_TH);
  addBathDoorFrame('x', zBath, doorCenter, BATH_DOOR_W);

  const subW = xEnd - xStart - 0.1;
  const subD = zBath - 0.12 - (z1 + 0.2);
  const subCx = (xStart + xEnd) / 2;
  const subCz = (z1 + 0.2 + zBath - 0.12) / 2;
  bunkerBatch.addBox(subW, 0.02, subD, K.ice, subCx, SUB_FLOOR_Y, subCz);

  bunkerBatch.addBox(subW - 0.1, 1.25, 0.04, accentColor, subCx, BATH_ITEM_Y, z1 + 0.23);
  addShower(xStart + 0.56, zBath - 0.66, -1);
  addToilet(xStart + 1.48, z1 + 0.58, 0);
  addSink(xStart + 2.25, z1 + 0.48, 0);
}

function addDoubleBed(x, z, ry, blanketColor) {
  bunkerBatch.setOrigin(x, 0, z, ry || 0);
  bunkerBatch.addBox(1.6, 0.36, 1.96, K.woodD, 0, SUB_FLOOR_Y, 0);
  bunkerBatch.addBox(1.52, 0.24, 1.88, PAL.light.ivory, 0, SUB_FLOOR_Y + 0.37, 0);
  bunkerBatch.addBox(1.52, 0.1, 1.2, blanketColor, 0, SUB_FLOOR_Y + 0.62, 0.32);
  bunkerBatch.addBox(0.62, 0.14, 0.42, K.white, -0.38, SUB_FLOOR_Y + 0.62, -0.66);
  bunkerBatch.addBox(0.62, 0.14, 0.42, K.white, 0.38, SUB_FLOOR_Y + 0.62, -0.66);
  bunkerBatch.addBox(1.68, 1.15, 0.12, K.woodD, 0, SUB_FLOOR_Y, -1.04);
  bunkerBatch.setOrigin(0, 0, 0, 0);
}

function addBunkTier(yBase, blanketColor) {
  bunkerBatch.addBox(0.98, 0.08, 1.9, K.woodD, 0, yBase, 0);
  bunkerBatch.addBox(0.92, 0.18, 1.84, PAL.light.ivory, 0, yBase + 0.09, 0);
  bunkerBatch.addBox(0.92, 0.08, 1.18, blanketColor, 0, yBase + 0.28, 0.28);
  bunkerBatch.addBox(0.66, 0.12, 0.38, K.white, 0, yBase + 0.28, -0.64);
}

function addBunkBed(x, z, ry, blanketColor) {
  bunkerBatch.setOrigin(x, 0, z, ry || 0);
  const posts = [
    [-0.47, -0.92],
    [0.47, -0.92],
    [-0.47, 0.92],
    [0.47, 0.92],
  ];
  posts.forEach(([px, pz]) => {
    bunkerBatch.addBox(0.08, 1.86, 0.08, K.woodD, px, SUB_FLOOR_Y, pz);
  });
  addBunkTier(SUB_FLOOR_Y + 0.2, blanketColor);
  addBunkTier(SUB_FLOOR_Y + 1.18, blanketColor);

  /* guarda-corpo do nível superior */
  bunkerBatch.addBox(0.03, 0.05, 1.74, K.woodL, -0.47, SUB_FLOOR_Y + 1.56, 0);
  bunkerBatch.addBox(0.03, 0.05, 1.74, K.woodL, -0.47, SUB_FLOOR_Y + 1.74, 0);
  bunkerBatch.addBox(0.03, 0.05, 1.12, K.woodL, 0.47, SUB_FLOOR_Y + 1.62, -0.3);
  bunkerBatch.addBox(0.84, 0.05, 0.03, K.woodL, 0, SUB_FLOOR_Y + 1.62, 0.92);

  /* escada lateral */
  bunkerBatch.addBox(0.03, 1.5, 0.05, K.woodL, 0.57, SUB_FLOOR_Y, 0.42);
  bunkerBatch.addBox(0.03, 1.5, 0.05, K.woodL, 0.57, SUB_FLOOR_Y, 0.8);
  for (let i = 0; i < 4; i++) {
    bunkerBatch.addBox(0.03, 0.04, 0.34, K.wood, 0.57, SUB_FLOOR_Y + 0.3 + i * 0.32, 0.61);
  }
  bunkerBatch.setOrigin(0, 0, 0, 0);
}

function addWardrobe(x, z, ry, handleColor) {
  bunkerBatch.setOrigin(x, 0, z, ry || 0);
  bunkerBatch.addBox(1.26, 2.12, 0.52, K.woodD, 0, SUB_FLOOR_Y, 0);
  bunkerBatch.addBox(0.58, 1.98, 0.03, PAL.wood.oak, -0.31, SUB_FLOOR_Y + 0.07, 0.27);
  bunkerBatch.addBox(0.58, 1.98, 0.03, PAL.wood.oak, 0.31, SUB_FLOOR_Y + 0.07, 0.27);
  bunkerBatch.addBox(
    0.03,
    0.24,
    0.03,
    handleColor || PAL.clay.gold,
    -0.06,
    SUB_FLOOR_Y + 0.95,
    0.3,
  );
  bunkerBatch.addBox(0.03, 0.24, 0.03, handleColor || PAL.clay.gold, 0.06, SUB_FLOOR_Y + 0.95, 0.3);
  bunkerBatch.setOrigin(0, 0, 0, 0);
}

function addNightstand(x, z, ry, lampColor) {
  bunkerBatch.setOrigin(x, 0, z, ry || 0);
  glowBatch.setOrigin(x, 0, z, ry || 0);
  bunkerBatch.addBox(0.44, 0.46, 0.42, K.woodL, 0, SUB_FLOOR_Y, 0);
  bunkerBatch.addBox(0.36, 0.14, 0.03, K.woodD, 0, SUB_FLOOR_Y + 0.26, 0.22);
  bunkerBatch.addCylinder(0.07, 0.04, K.steelD, 0, SUB_FLOOR_Y + 0.47, 0, 8);
  bunkerBatch.addCylinder(0.02, 0.16, K.steel, 0, SUB_FLOOR_Y + 0.51, 0, 6);
  glowBatch.addCylinder(0.11, 0.14, lampColor || PAL.neon.amber, 0, SUB_FLOOR_Y + 0.67, 0, 8, 0.07);
  bunkerBatch.setOrigin(0, 0, 0, 0);
  glowBatch.setOrigin(0, 0, 0, 0);
}

function addDeskSet(x, z, ry, chairColor) {
  bunkerBatch.setOrigin(x, 0, z, ry || 0);
  bunkerBatch.addBox(1.12, 0.05, 0.52, K.woodL, 0, SUB_FLOOR_Y + 0.68, 0);
  bunkerBatch.addBox(0.05, 0.67, 0.48, K.woodD, -0.51, SUB_FLOOR_Y, 0);
  bunkerBatch.addBox(0.05, 0.67, 0.48, K.woodD, 0.51, SUB_FLOOR_Y, 0);
  bunkerBatch.addBox(0.48, 0.32, 0.04, K.black, 0, SUB_FLOOR_Y + 0.82, -0.14);
  bunkerBatch.addBox(0.14, 0.08, 0.12, K.steelD, 0, SUB_FLOOR_Y + 0.74, -0.14);
  bunkerBatch.addBox(0.44, 0.06, 0.44, chairColor, 0, SUB_FLOOR_Y + 0.42, 0.46);
  bunkerBatch.addBox(0.44, 0.46, 0.06, chairColor, 0, SUB_FLOOR_Y + 0.49, 0.65);
  bunkerBatch.addCylinder(0.04, 0.41, K.steelD, 0, SUB_FLOOR_Y, 0.46, 6);
  bunkerBatch.setOrigin(0, 0, 0, 0);
}

function addRug(x, z, w, d, color) {
  bunkerBatch.addBox(w, 0.015, d, color, x, SUB_FLOOR_Y, z);
}

function addPlant(x, z) {
  bunkerBatch.addCylinder(0.16, 0.28, TERRA, x, SUB_FLOOR_Y, z, 8);
  bunkerBatch.addSphere(0.28, PAL.flora.leafGreen, x, SUB_FLOOR_Y + 0.48, z, 1, 1.2, 1, 0);
}

function buildSisterRoom(rect) {
  addBathroom({
    xStart: rect.x1 + 0.2,
    xEnd: rect.x2 - 0.05,
    z1: rect.z1,
    zBath: rect.z1 + 2.1,
    doorCenter: rect.x1 + 0.85,
    accentColor: AZB,
  });
  addDoubleBed(rect.x1 + 2.15, rect.z1 + 3.25, 0, PAL.flora.salmon);
  addNightstand(rect.x2 - 0.3, rect.z1 + 2.6, 0, PAL.neon.amber);
  addWardrobe(rect.x2 - 0.32, rect.z2 - 0.9, -Math.PI / 2, PAL.clay.gold);
  addDeskSet(rect.x1 + 0.48, rect.z2 - 1.15, Math.PI / 2, PAL.flora.purple);
  addRug(rect.x1 + 1.05, rect.z1 + 3.4, 1.0, 1.6, PAL.flora.purple);
  addPlant(rect.x1 + 0.45, rect.z2 - 0.38);
}

function buildNieceRoom(rect) {
  addBathroom({
    xStart: rect.x1 + 0.2,
    xEnd: rect.x2 - 0.2,
    z1: rect.z1,
    zBath: rect.z1 + 1.95,
    doorCenter: rect.x1 + 2.45,
    accentColor: PAL.flora.lilac,
  });
  addDoubleBed(rect.x1 + 1.04, rect.z2 - 1.2, Math.PI, PAL.flora.violet);
  addNightstand(rect.x1 + 2.08, rect.z2 - 0.44, Math.PI, PAL.neon.magenta);
  addWardrobe(rect.x1 + 0.48, rect.z1 + 2.65, Math.PI / 2, PAL.neon.magenta);
  addDeskSet(rect.x2 - 0.45, rect.z2 - 0.95, -Math.PI / 2, PAL.flora.lilac);
  addRug(rect.x1 + 1.95, rect.z1 + 2.85, 1.4, 1.1, PAL.flora.violet);
}

function buildGuestRoom(rect) {
  addBathroom({
    xStart: rect.x1 + 0.2,
    xEnd: rect.x2 - 0.2,
    z1: rect.z1,
    zBath: rect.z1 + 1.95,
    doorCenter: rect.x1 + 2.45,
    accentColor: AZB,
  });
  addBunkBed(rect.x1 + 0.72, rect.z2 - 1.22, Math.PI, PAL.flora.cornflower);
  addNightstand(rect.x1 + 1.62, rect.z2 - 0.44, Math.PI, PAL.neon.cyan);
  addWardrobe(rect.x1 + 0.48, rect.z1 + 2.75, Math.PI / 2, PAL.clay.gold);
  addDeskSet(rect.x2 - 0.45, rect.z2 - 0.95, -Math.PI / 2, PAL.glass.windowDeep);
  addRug(rect.x1 + 1.95, rect.z1 + 2.85, 1.4, 1.1, PAL.fabric.royalBlue);
}

export function buildBedrooms() {
  const irma = getRoom('irma');
  const sobrinha = getRoom('sobrinha');
  const convidado = getRoom('convidado');
  if (irma) buildSisterRoom(irma);
  if (sobrinha) buildNieceRoom(sobrinha);
  if (convidado) buildGuestRoom(convidado);
}
