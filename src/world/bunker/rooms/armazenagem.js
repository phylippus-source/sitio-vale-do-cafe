/* Bunker · Armazenagem (Etapa B3): despensa 90 dias + armazém de grãos e adega/queijaria. */
import { K, PAL, MARB, IRON } from '../../../config/palette.js';
import { BUNKER_PLAN } from '../../../data/bunker-plan.js';
import { addCollider } from '../../scene.js';
import { bunkerBatch, neonBatch, FL, WB } from '../shell.js';

const BASE_Y = FL + 0.065;
const CEIL_Y = FL + WB - 0.14;

function getRoom(id) {
  return BUNKER_PLAN.salas.find((s) => s.id === id);
}

function addPantryItem(x, y, z, idx) {
  const kind = idx % 5;
  if (kind === 0 || kind === 3) {
    const col = [
      PAL.flora.coral,
      PAL.flora.marigold,
      PAL.flora.sage,
      PAL.light.wheat,
      PAL.flora.purple,
      PAL.clay.copperBrown,
    ][idx % 6];
    bunkerBatch.addCylinder(0.11, 0.28, col, x, y, z, 6);
  } else if (kind === 1) {
    bunkerBatch.addCylinder(0.085, 0.2, K.steel, x, y, z, 6);
  } else if (kind === 2) {
    bunkerBatch.addBox(0.32, 0.22, 0.28, PAL.clay.sandGold, x, y, z);
  } else {
    const col = [K.woodL, PAL.clay.mustard, PAL.clay.terracotta][idx % 3];
    bunkerBatch.addBox(0.28, 0.26, 0.28, col, x, y, z);
  }
}

function addShelfSpan(x, zA, zB) {
  const len = zB - zA;
  const bays = Math.max(1, Math.round(len / 1.5));
  const midZ = (zA + zB) / 2;
  const items = Math.floor((len - 0.2) / 0.48);
  for (let s = 0; s < 3; s++) {
    const sy = BASE_Y + 0.5 + s * 0.65;
    bunkerBatch.addBox(0.48, 0.05, len - 0.1, K.woodL, x, sy, midZ);
    for (let i = 0; i < items; i++) {
      addPantryItem(x, sy + 0.055, zA + 0.28 + i * 0.48, i + s * 3);
    }
  }
  for (let b = 0; b <= bays; b++) {
    bunkerBatch.addBox(0.54, 2.24, 0.08, K.woodD, x, BASE_Y, zA + (b * len) / bays);
  }
  addCollider(x - 0.28, zA - 0.05, x + 0.28, zB + 0.05, 'u');
}

function addGrainSilos(rect) {
  for (let i = 0; i < 4; i++) {
    const sx = rect.x1 + 0.68 + i * 0.88;
    const sz = rect.z2 - 0.68;
    bunkerBatch.addCylinder(0.36, 1.48, K.steel, sx, BASE_Y, sz, 12);
    bunkerBatch.addCylinder(0.39, 0.18, PAL.clay.gold, sx, BASE_Y + 0.85, sz, 12);
    bunkerBatch.addCylinder(0.32, 0.08, K.steelD, sx, BASE_Y + 1.485, sz, 12);
    addCollider(sx - 0.38, sz - 0.38, sx + 0.38, sz + 0.38, 'u');
  }
}

function buildPantryRoom() {
  const rect = getRoom('despensa');
  const { x1, x2, z1, z2 } = rect;
  /* 4 trechos de estantes pesadas respeitando porta oeste (z 9.15..10.35) */
  addShelfSpan(x1 + 0.56, z1 + 1.9, z1 + 5.2);
  addShelfSpan(x1 + 0.56, z1 + 7.3, z2 - 1.7);
  addShelfSpan(x2 - 0.48, z1 + 2.7, z1 + 6.5);
  addShelfSpan(x2 - 0.48, z1 + 6.9, z2 - 1.7);
  /* armazém de grãos (4 silos herméticos ao norte, Decisão #3) */
  addGrainSilos(rect);
  /* freezer horizontal grande + bancada de pesagem ao sul */
  bunkerBatch.addBox(0.72, 0.88, 1.56, K.white, x2 - 0.6, BASE_Y, z1 + 1.3);
  bunkerBatch.addBox(0.7, 0.04, 1.52, PAL.light.tileGrey, x2 - 0.6, BASE_Y + 0.885, z1 + 1.3);
  addCollider(x2 - 0.98, z1 + 0.5, x2 - 0.22, z1 + 2.1, 'u');
  bunkerBatch.addBox(0.68, 0.84, 1.15, PAL.light.linen, x1 + 0.66, BASE_Y, z1 + 0.95);
  bunkerBatch.addBox(0.72, 0.05, 1.2, MARB, x1 + 0.66, BASE_Y + 0.84, z1 + 0.95);
  addCollider(x1 + 0.3, z1 + 0.35, x1 + 1.02, z1 + 1.58, 'u');
  neonBatch.addBox(0.05, 0.05, 9.5, PAL.light.warmGlow, (x1 + x2) / 2, CEIL_Y, (z1 + z2) / 2);
}

function addWineRack(x, z) {
  bunkerBatch.addBox(0.56, 2.0, 2.0, K.woodD, x, BASE_Y, z);
  for (let r = 0; r < 4; r++) {
    const ry = BASE_Y + 0.28 + r * 0.44;
    bunkerBatch.addBox(0.03, 0.04, 1.9, K.woodL, x + 0.3, ry, z);
    for (let c = 0; c < 6; c++) {
      const col = (r + c) % 2 === 0 ? PAL.paint.shutterGreen : PAL.fabric.wine;
      bunkerBatch.addBox(0.05, 0.14, 0.14, col, x + 0.315, ry + 0.12, z - 0.75 + c * 0.3);
    }
  }
  addCollider(x - 0.3, z - 1.02, x + 0.34, z + 1.02, 'u');
}

function addOakBarrel(x, z) {
  bunkerBatch.addBox(0.72, 0.24, 0.76, K.woodD, x, BASE_Y, z);
  bunkerBatch.addCylinder(0.41, 0.94, K.wood, x, BASE_Y + 0.245, z, 10, 0.38);
  bunkerBatch.addCylinder(0.425, 0.05, IRON, x, BASE_Y + 0.42, z, 10);
  bunkerBatch.addCylinder(0.425, 0.05, IRON, x, BASE_Y + 0.98, z, 10);
  addCollider(x - 0.44, z - 0.44, x + 0.44, z + 0.44, 'u');
}

function addCheeseRack(x, z) {
  for (let s = 0; s < 3; s++) {
    const sy = BASE_Y + 0.48 + s * 0.62;
    bunkerBatch.addBox(0.48, 0.05, 1.9, K.woodL, x, sy, z);
    for (let q = 0; q < 3; q++) {
      const col = [PAL.clay.gold, PAL.light.butter, PAL.clay.mustard][(s + q) % 3];
      bunkerBatch.addCylinder(0.22, 0.14, col, x, sy + 0.055, z - 0.62 + q * 0.62, 10);
    }
  }
  [-0.95, 0, 0.95].forEach((oz) => {
    bunkerBatch.addBox(0.54, 2.15, 0.07, K.woodD, x, BASE_Y, z + oz);
  });
  addCollider(x - 0.28, z - 1.0, x + 0.28, z + 1.0, 'u');
}

function buildCellarAndCheeseRoom() {
  const rect = getRoom('adega');
  const { x1, x2, z1 } = rect;
  /* ala oeste (adega): 3 racks de vinho + 4 barris + mesa degustação */
  [z1 + 2.2, z1 + 4.8, z1 + 7.4].forEach((rz) => addWineRack(x1 + 0.65, rz));
  [z1 + 2.4, z1 + 3.7, z1 + 5.0, z1 + 6.3].forEach((bz) => addOakBarrel(x1 + 2.95, bz));
  const tx = x1 + 2.95;
  const tz = z1 + 8.35;
  bunkerBatch.addCylinder(0.38, 0.04, K.woodD, tx, BASE_Y, tz, 10);
  bunkerBatch.addCylinder(0.09, 0.72, K.woodD, tx, BASE_Y + 0.04, tz, 8);
  bunkerBatch.addCylinder(0.64, 0.06, K.woodL, tx, BASE_Y + 0.76, tz, 12);
  [tz - 0.9, tz + 0.9].forEach((sz) => {
    bunkerBatch.addCylinder(0.06, 0.56, K.woodD, tx, BASE_Y, sz, 8);
    bunkerBatch.addCylinder(0.19, 0.05, PAL.clay.sandGold, tx, BASE_Y + 0.56, sz, 10);
  });
  addCollider(tx - 0.66, tz - 0.66, tx + 0.66, tz + 0.66, 'u');
  /* ala leste & sul-oeste (queijaria), mantendo corredor x 22.0..24.0 livre */
  [z1 + 2.8, z1 + 5.3, z1 + 7.8].forEach((qz) => addCheeseRack(x2 - 0.52, qz));
  bunkerBatch.addBox(2.2, 0.86, 0.74, K.steel, x1 + 2.7, BASE_Y, z1 + 0.7);
  bunkerBatch.addBox(2.26, 0.05, 0.78, K.steelD, x1 + 2.7, BASE_Y + 0.86, z1 + 0.7);
  bunkerBatch.addCylinder(0.24, 0.16, PAL.light.butter, x1 + 2.2, BASE_Y + 0.915, z1 + 0.7, 10);
  bunkerBatch.addBox(0.54, 0.58, 0.44, K.white, x1 + 3.25, BASE_Y + 0.915, z1 + 0.7);
  addCollider(x1 + 1.58, z1 + 0.3, x1 + 3.85, z1 + 1.12, 'u');
  neonBatch.addBox(0.05, 0.05, 7.6, PAL.neon.amber, x1 + 2.1, CEIL_Y, z1 + 5.6);
  neonBatch.addBox(0.05, 0.05, 7.6, PAL.neon.amber, x2 - 2.0, CEIL_Y, z1 + 5.6);
}

export function buildStorageRooms() {
  buildPantryRoom();
  buildCellarAndCheeseRoom();
}
