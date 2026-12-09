/* Bunker · Salas Técnicas (Etapa B4): suporte de vida, baterias OPzS, água e datacenter. */
import { K, PAL } from '../../../config/palette.js';
import { BUNKER_PLAN } from '../../../data/bunker-plan.js';
import { addCollider } from '../../scene.js';
import {
  bunkerBatch,
  glowBatch,
  neonBatch,
  ledBatchA,
  ledBatchB,
  ledBatchC,
  FL,
  WB,
  CY,
  NEON,
  GRN,
} from '../shell.js';

const BASE_Y = FL + 0.065;
const CEIL_STRIP_Y = FL + WB - 0.19;
const CEIL_DUCT_Y = FL + WB - 0.36;

function getRoom(id) {
  return BUNKER_PLAN.salas.find((s) => s.id === id);
}

/* ---------- 1. SUPORTE DE VIDA (zeólita 13X + cal sodada + HVAC/QBRN + O2 + painel) ---------- */

function addCo2Scrubber(rect) {
  const sx = rect.x1 + 1.6;
  const sz = rect.z1 + 2.0;
  /* skid base + 4 leitos (2 sílica gel + 2 zeólita 13X) */
  bunkerBatch.addBox(2.4, 0.1, 2.8, K.steelD, sx, BASE_Y, sz);
  const beds = [
    [sx - 0.6, sz - 0.7, K.steel, K.orange],
    [sx + 0.6, sz - 0.7, K.steel, K.orange],
    [sx - 0.6, sz + 0.7, PAL.metal.blueSteel, CY],
    [sx + 0.6, sz + 0.7, PAL.metal.blueSteel, CY],
  ];
  beds.forEach(([bx, bz, col, ringCol]) => {
    bunkerBatch.addCylinder(0.32, 1.95, col, bx, BASE_Y + 0.105, bz, 14);
    bunkerBatch.addCylinder(0.35, 0.12, ringCol, bx, BASE_Y + 0.75, bz, 14);
    bunkerBatch.addCylinder(0.35, 0.12, K.steelD, bx, BASE_Y + 1.48, bz, 14);
    bunkerBatch.addCylinder(0.24, 0.08, K.steelD, bx, BASE_Y + 2.06, bz, 12);
    bunkerBatch.addBeam([bx, BASE_Y + 2.14, bz], [bx, BASE_Y + 2.34, bz], 0.07, K.copper, 8);
  });
  bunkerBatch.addBeam(
    [sx - 0.65, BASE_Y + 2.34, sz - 0.7],
    [sx + 0.65, BASE_Y + 2.34, sz - 0.7],
    0.08,
    K.steel,
    8,
  );
  bunkerBatch.addBeam(
    [sx - 0.65, BASE_Y + 2.34, sz + 0.7],
    [sx + 0.65, BASE_Y + 2.34, sz + 0.7],
    0.08,
    K.steel,
    8,
  );
  bunkerBatch.addBeam(
    [sx, BASE_Y + 2.34, sz - 0.7],
    [sx, BASE_Y + 2.34, sz + 0.7],
    0.09,
    K.steel,
    8,
  );
  bunkerBatch.addBeam([sx, BASE_Y + 2.34, sz], [sx, CEIL_DUCT_Y, sz], 0.1, K.steelD, 8);
  /* soprador hermético ao norte do skid */
  bunkerBatch.addBox(0.75, 0.65, 0.7, K.steelD, sx, BASE_Y, sz + 1.95);
  bunkerBatch.addCylinder(0.22, 0.36, K.blue, sx, BASE_Y + 0.655, sz + 1.95, 10);
  addCollider(sx - 1.24, sz - 1.44, sx + 1.24, sz + 2.34, 'u');
}

function addSodaLimeRack(rect) {
  const rx = rect.x1 + 0.85;
  const rz = rect.z1 + 6.1;
  [
    [-0.5, -1.24],
    [0.5, -1.24],
    [-0.5, 0],
    [0.5, 0],
    [-0.5, 1.24],
    [0.5, 1.24],
  ].forEach(([ox, oz]) => {
    bunkerBatch.addBox(0.07, 1.92, 0.07, K.steelD, rx + ox, BASE_Y, rz + oz);
  });
  for (let s = 0; s < 3; s++) {
    const sy = BASE_Y + 0.12 + s * 0.6;
    bunkerBatch.addBox(0.9, 0.04, 2.38, K.steel, rx, sy, rz);
    for (let i = 0; i < 4; i++) {
      const dz = rz - 0.9 + i * 0.6;
      [-0.22, 0.22].forEach((ox) => {
        bunkerBatch.addCylinder(0.16, 0.44, K.white, rx + ox, sy + 0.045, dz, 10);
        bunkerBatch.addCylinder(0.19, 0.08, K.yellow, rx + ox, sy + 0.22, dz, 10);
      });
    }
  }
  addCollider(rx - 0.56, rz - 1.3, rx + 0.56, rz + 1.3, 'u');
}

function addHvacQbrn(rect) {
  const { x1, z1 } = rect;
  const uz = z1 + 2.0;
  /* 3 estágios espaçados: pré-filtro G4/MERV13, HEPA H14 e carvão ativado/soprador */
  bunkerBatch.addBox(1.2, 1.85, 1.6, K.steel, x1 + 6.9, BASE_Y, uz);
  bunkerBatch.addBox(1.4, 1.95, 1.65, K.white, x1 + 8.3, BASE_Y, uz);
  bunkerBatch.addBox(0.9, 1.35, 0.04, K.yellow, x1 + 8.3, BASE_Y + 0.3, uz + 0.855);
  neonBatch.addBox(0.24, 0.16, 0.03, GRN, x1 + 8.3, BASE_Y + 1.45, uz + 0.91);
  bunkerBatch.addBox(1.65, 1.9, 1.6, K.steelD, x1 + 9.95, BASE_Y, uz);
  bunkerBatch.addCylinder(0.32, 0.55, K.blue, x1 + 10.1, BASE_Y + 1.905, uz, 12);
  /* dutos principais até o teto e corredor da galeria */
  bunkerBatch.addBeam(
    [x1 + 6.9, BASE_Y + 1.85, uz],
    [x1 + 6.9, CEIL_DUCT_Y, uz],
    0.18,
    K.steel,
    12,
  );
  bunkerBatch.addBeam([x1 + 6.85, CEIL_DUCT_Y, uz], [x1 + 10.2, CEIL_DUCT_Y, uz], 0.2, K.steel, 12);
  bunkerBatch.addBeam(
    [x1 + 10.1, CEIL_DUCT_Y, uz],
    [x1 + 10.1, CEIL_DUCT_Y, z1 + 6.0],
    0.2,
    K.steel,
    12,
  );
  bunkerBatch.addBeam(
    [x1 + 10.1, CEIL_DUCT_Y, z1 + 6.0],
    [rect.x2 - 0.35, CEIL_DUCT_Y, z1 + 6.0],
    0.2,
    K.steel,
    12,
  );
  addCollider(x1 + 6.25, uz - 0.88, x1 + 10.82, uz + 0.88, 'u');
}

function addO2AndGasPanel(rect) {
  const { x1, z2 } = rect;
  /* banco de 13 cilindros O2 (buffer 30 dias) + concentrador no canto noroeste */
  bunkerBatch.addBox(2.05, 0.08, 1.3, K.steelD, x1 + 1.25, BASE_Y, z2 - 1.25);
  for (let r = 0; r < 2; r++) {
    const count = r === 0 ? 7 : 6;
    for (let i = 0; i < count; i++) {
      const cx = x1 + 0.42 + i * 0.27 + r * 0.13;
      const cz = z2 - 1.56 + r * 0.58;
      bunkerBatch.addCylinder(0.11, 1.42, K.blue, cx, BASE_Y + 0.085, cz, 10);
      bunkerBatch.addCylinder(0.14, 0.12, K.steel, cx, BASE_Y + 1.28, cz, 10);
    }
  }
  bunkerBatch.addBeam(
    [x1 + 0.38, BASE_Y + 1.58, z2 - 1.25],
    [x1 + 2.1, BASE_Y + 1.58, z2 - 1.25],
    0.04,
    K.copper,
    8,
  );
  bunkerBatch.addBox(1.4, 1.55, 0.85, K.steel, x1 + 1.15, BASE_Y, z2 - 2.95);
  bunkerBatch.addBox(0.55, 0.65, 0.04, PAL.glass.iceBlue, x1 + 1.15, BASE_Y + 0.7, z2 - 2.485);
  addCollider(x1 + 0.2, z2 - 3.42, x1 + 2.32, z2 - 0.55, 'u');

  /* painel de gases O2/CO2/H2/CO no setor nordeste */
  const px = x1 + 8.6;
  const pz = z2 - 1.05;
  bunkerBatch.addBox(3.4, 2.15, 0.72, PAL.dark.graphite, px, BASE_Y, pz);
  [CY, GRN, PAL.neon.amber, CY].forEach((col, i) => {
    const sx = px - 1.14 + i * 0.76;
    neonBatch.addBox(0.56, 0.42, 0.03, col, sx, BASE_Y + 1.38, pz - 0.395);
    [ledBatchA, ledBatchB, ledBatchC][i % 3].addBox(
      0.48,
      0.06,
      0.03,
      col,
      sx,
      BASE_Y + 0.98,
      pz - 0.395,
    );
  });
  bunkerBatch.addBox(2.5, 0.84, 0.54, K.steelD, px, BASE_Y, pz - 1.25);
  bunkerBatch.addBeam(
    [px - 1.1, BASE_Y + 0.92, pz - 1.25],
    [px + 1.1, BASE_Y + 0.92, pz - 1.25],
    0.04,
    K.copper,
    8,
  );
  addCollider(px - 1.74, pz - 1.56, px + 1.74, pz + 0.4, 'u');
}

function buildLifeSupportRoom() {
  const rect = getRoom('suporte');
  if (!rect) return;
  addCo2Scrubber(rect);
  addSodaLimeRack(rect);
  addHvacQbrn(rect);
  addO2AndGasPanel(rect);
  glowBatch.addBox(0.06, 0.05, 7.6, PAL.light.white, rect.x1 + 4.3, CEIL_STRIP_Y, rect.z1 + 6.0);
  glowBatch.addBox(7.2, 0.05, 0.06, PAL.light.white, rect.x1 + 7.2, CEIL_STRIP_Y, rect.z1 + 6.0);
}

/* ---------- 2. BATERIAS OPzS (4 fileiras + exaustores Ex N+1 + inversores/BMS) ---------- */

function addOpzsRackRow(xA, xB, rz) {
  const cx = (xA + xB) / 2;
  const len = xB - xA;
  /* bacia de contenção ácida + estrutura metálica */
  bunkerBatch.addBox(len + 0.24, 0.08, 0.88, K.steelD, cx, BASE_Y, rz);
  const cols = 6;
  for (let c = 0; c < cols; c++) {
    const px = xA + 0.1 + (c * (len - 0.2)) / (cols - 1);
    [-0.36, 0.36].forEach((oz) => {
      bunkerBatch.addBox(0.08, 1.98, 0.08, K.steelD, px, BASE_Y + 0.085, rz + oz);
    });
  }
  const cells = 10;
  for (let t = 0; t < 2; t++) {
    const sy = BASE_Y + 0.16 + t * 0.96;
    bunkerBatch.addBox(len - 0.14, 0.05, 0.62, K.steel, cx, sy, rz);
    for (let i = 0; i < cells; i++) {
      const vx = xA + 0.38 + (i * (len - 0.76)) / (cells - 1);
      bunkerBatch.addBox(0.4, 0.6, 0.48, PAL.glass.paleBlue, vx, sy + 0.055, rz);
      bunkerBatch.addBox(0.36, 0.06, 0.44, K.black, vx, sy + 0.655, rz);
      bunkerBatch.addCylinder(0.04, 0.07, K.white, vx, sy + 0.72, rz, 8);
    }
    bunkerBatch.addBeam(
      [xA + 0.25, sy + 0.76, rz - 0.12],
      [xB - 0.25, sy + 0.76, rz - 0.12],
      0.025,
      K.copper,
      6,
    );
    bunkerBatch.addBeam(
      [xA + 0.25, sy + 0.76, rz + 0.12],
      [xB - 0.25, sy + 0.76, rz + 0.12],
      0.025,
      K.copper,
      6,
    );
  }
  addCollider(xA - 0.16, rz - 0.48, xB + 0.16, rz + 0.48, 'u');
}

function addBatteryExhaustAndSafety(rect) {
  const { x1, x2, z1, z2 } = rect;
  const ductZ = [z1 + 2.2, z2 - 2.0];
  ductZ.forEach((dz) => {
    bunkerBatch.addBeam(
      [x1 + 0.8, CEIL_DUCT_Y, dz],
      [x1 + 7.2, CEIL_DUCT_Y, dz],
      0.16,
      K.steel,
      12,
    );
    for (let k = 0; k < 4; k++) {
      const bx = x1 + 1.5 + k * 1.6;
      bunkerBatch.addBeam([bx, CEIL_DUCT_Y, dz], [bx + 0.22, CEIL_DUCT_Y, dz], 0.19, K.yellow, 12);
    }
  });
  /* plenum coletor oeste + 2 exaustores Ex N+1 (2x200 m3/h) */
  bunkerBatch.addBeam(
    [x1 + 0.8, CEIL_DUCT_Y, z1 + 2.1],
    [x1 + 0.8, CEIL_DUCT_Y, z2 - 1.9],
    0.18,
    K.steelD,
    12,
  );
  [z1 + 3.8, z2 - 3.6].forEach((fz) => {
    bunkerBatch.addCylinder(0.28, 0.44, K.steelD, x1 + 0.8, CEIL_DUCT_Y - 0.24, fz, 12);
    bunkerBatch.addCylinder(0.31, 0.12, K.yellow, x1 + 0.8, CEIL_DUCT_Y - 0.06, fz, 12);
    neonBatch.addBox(0.1, 0.1, 0.03, PAL.neon.amber, x1 + 0.8, CEIL_DUCT_Y - 0.05, fz + 0.345);
  });
  bunkerBatch.addBeam(
    [x1 + 0.8, CEIL_DUCT_Y + 0.18, z1 + 6.0],
    [x1 + 0.8, FL + WB - 0.04, z1 + 6.0],
    0.2,
    K.steel,
    12,
  );
  /* sensores H2 no teto + entrada de ar baixa + lava-olhos */
  [z1 + 2.2, z1 + 6.0, z2 - 2.0].forEach((sz, idx) => {
    bunkerBatch.addBox(0.22, 0.14, 0.22, K.yellow, x1 + 4.4, CEIL_STRIP_Y - 0.12, sz);
    ledBatchB.addBox(0.14, 0.06, 0.03, PAL.neon.amber, x1 + 4.4, CEIL_STRIP_Y - 0.08, sz + 0.145);
    if (idx === 0) {
      bunkerBatch.addBox(0.1, 0.52, 1.1, K.steelD, x2 - 0.36, BASE_Y + 0.15, z1 + 3.2);
    }
  });
  bunkerBatch.addBox(0.65, 1.5, 0.52, K.green, x2 - 0.95, BASE_Y, z1 + 4.2);
  bunkerBatch.addBox(0.45, 0.08, 0.4, K.white, x2 - 0.95, BASE_Y + 0.95, z1 + 4.2);
  addCollider(x2 - 1.32, z1 + 3.9, x2 - 0.58, z1 + 4.5, 'u');
}

function addBatteryInvertersAndDryShelf(rect) {
  const { x1, x2, z1, z2 } = rect;
  /* 3 gabinetes de inversores/BMS no quadrante nordeste */
  [x1 + 8.0, x1 + 9.25, x1 + 10.5].forEach((ix, idx) => {
    const iz = z2 - 1.1;
    bunkerBatch.addBox(0.95, 2.15, 0.72, PAL.dark.graphite, ix, BASE_Y, iz);
    neonBatch.addBox(0.42, 0.32, 0.03, idx === 1 ? GRN : CY, ix, BASE_Y + 1.45, iz - 0.395);
    [ledBatchA, ledBatchB, ledBatchC][idx % 3].addBox(
      0.55,
      0.06,
      0.03,
      CY,
      ix,
      BASE_Y + 1.1,
      iz - 0.395,
    );
  });
  bunkerBatch.addBeam(
    [x1 + 6.4, BASE_Y + 2.22, z2 - 1.1],
    [x1 + 10.6, BASE_Y + 2.22, z2 - 1.1],
    0.05,
    K.copper,
    8,
  );
  addCollider(x1 + 7.48, z2 - 1.5, x1 + 11.02, z2 - 0.7, 'u');

  /* prateleira seca reserva (células secas + bombonas de eletrólito) no sudeste */
  const dx = x2 - 2.6;
  const dz = z1 + 1.1;
  [-1.55, 0, 1.55].forEach((ox) => {
    [-0.38, 0.38].forEach((oz) => {
      bunkerBatch.addBox(0.08, 2.02, 0.08, K.steelD, dx + ox, BASE_Y, dz + oz);
    });
  });
  for (let s = 0; s < 3; s++) {
    const sy = BASE_Y + 0.14 + s * 0.62;
    bunkerBatch.addBox(2.96, 0.05, 0.64, K.woodL, dx, sy, dz);
    for (let i = 0; i < 6; i++) {
      const col = s === 2 ? K.blue : PAL.light.tileGrey;
      bunkerBatch.addBox(0.32, 0.4, 0.42, col, dx - 1.2 + i * 0.48, sy + 0.055, dz);
    }
  }
  addCollider(dx - 1.64, dz - 0.44, dx + 1.64, dz + 0.44, 'u');
}

function buildBatteryRoom() {
  const rect = getRoom('baterias');
  if (!rect) return;
  const { x1, z1, z2 } = rect;
  /* 4 fileiras OPzS mantendo corredor central z = -35.2..-32.3 livre a partir da porta (7, -33.75) */
  [z1 + 1.1, z1 + 3.3, z2 - 2.6, z2 - 0.8].forEach((rz) => {
    addOpzsRackRow(x1 + 0.85, x1 + 6.45, rz);
  });
  addBatteryExhaustAndSafety(rect);
  addBatteryInvertersAndDryShelf(rect);
  glowBatch.addBox(8.6, 0.05, 0.06, PAL.light.white, x1 + 6.0, CEIL_STRIP_Y, z1 + 6.75);
}

/* ---------- 3. ÁGUA (4 cisternas 8m3 térmico + 90d potável + ETA + UV + bombas N+1) ---------- */

function addWaterTank(tx, tz, rad, h, bandCol) {
  bunkerBatch.addCylinder(rad + 0.06, 0.08, K.steelD, tx, BASE_Y, tz, 16);
  bunkerBatch.addCylinder(rad, h, K.steel, tx, BASE_Y + 0.085, tz, 18);
  bunkerBatch.addCylinder(rad + 0.03, 0.12, bandCol, tx, BASE_Y + 0.65, tz, 18);
  bunkerBatch.addCylinder(rad + 0.03, 0.12, bandCol, tx, BASE_Y + 1.62, tz, 18);
  bunkerBatch.addCylinder(0.28, 0.1, K.steelD, tx, BASE_Y + 0.09 + h, tz, 12);
  bunkerBatch.addBeam([tx, BASE_Y + 0.14 + h, tz], [tx, CEIL_DUCT_Y, tz], 0.07, bandCol, 8);
  bunkerBatch.addBox(0.12, 1.25, 0.04, PAL.glass.iceBlue, tx, BASE_Y + 0.62, tz - rad - 0.03);
  neonBatch.addBox(0.06, 1.05, 0.03, CY, tx, BASE_Y + 0.72, tz - rad - 0.075);
  addCollider(tx - rad - 0.08, tz - rad - 0.08, tx + rad + 0.08, tz + rad + 0.08, 'u');
}

function addWaterTanksGroup(rect) {
  const { x1, x2, z2 } = rect;
  const westX = x1 + 1.8;
  const eastX = x2 - 2.0;
  const zBack = z2 - 1.9;
  const zFront = z2 - 4.8;
  addWaterTank(westX, zBack, 0.94, 2.24, K.blue);
  addWaterTank(westX, zFront, 0.94, 2.24, K.blue);
  addWaterTank(eastX, zBack, 0.92, 2.24, K.copper);
  addWaterTank(eastX, zFront, 0.92, 2.24, K.copper);
  /* barriletes aéreos interligando cisternas à estação de tratamento */
  bunkerBatch.addBeam(
    [westX, CEIL_DUCT_Y, zBack],
    [westX, CEIL_DUCT_Y, zFront - 2.8],
    0.08,
    K.blue,
    8,
  );
  bunkerBatch.addBeam(
    [eastX, CEIL_DUCT_Y, zBack],
    [eastX, CEIL_DUCT_Y, zFront - 2.8],
    0.08,
    K.copper,
    8,
  );
  bunkerBatch.addBeam(
    [westX, CEIL_DUCT_Y, zFront - 1.2],
    [eastX, CEIL_DUCT_Y, zFront - 1.2],
    0.07,
    K.blue,
    8,
  );
}

function addTreatmentSkid(rect) {
  const { x1, z1 } = rect;
  /* filtros de areia e carvão ativado */
  [z1 + 5.0, z1 + 3.85].forEach((fz) => {
    bunkerBatch.addCylinder(0.34, 1.65, K.blue, x1 + 1.1, BASE_Y, fz, 14);
    bunkerBatch.addCylinder(0.37, 0.1, K.steelD, x1 + 1.1, BASE_Y + 0.95, fz, 14);
    bunkerBatch.addCylinder(0.18, 0.16, K.black, x1 + 1.1, BASE_Y + 1.655, fz, 10);
  });
  /* skid osmose reversa (3 vasos membrana horizontais) */
  const ox = x1 + 2.55;
  const oz = z1 + 4.4;
  bunkerBatch.addBox(1.1, 1.25, 1.85, K.steelD, ox, BASE_Y, oz);
  for (let i = 0; i < 3; i++) {
    const py = BASE_Y + 0.34 + i * 0.34;
    bunkerBatch.addBeam([ox - 0.3, py, oz - 0.78], [ox - 0.3, py, oz + 0.78], 0.11, K.white, 10);
    bunkerBatch.addBeam([ox + 0.25, py, oz - 0.78], [ox + 0.25, py, oz + 0.78], 0.11, K.white, 10);
  }
  /* desinfecção UV com tubos neon violeta */
  const ux = x1 + 1.85;
  const uz = z1 + 2.05;
  bunkerBatch.addBox(2.1, 0.92, 0.95, K.steelD, ux, BASE_Y, uz);
  [-0.22, 0.22].forEach((oz) => {
    bunkerBatch.addBeam(
      [ux - 0.85, BASE_Y + 1.12, uz + oz],
      [ux + 0.85, BASE_Y + 1.12, uz + oz],
      0.14,
      K.steel,
      12,
    );
    neonBatch.addBeam(
      [ux - 0.55, BASE_Y + 1.12, uz + oz],
      [ux + 0.55, BASE_Y + 1.12, uz + oz],
      0.17,
      PAL.neon.violet,
      12,
    );
  });
  addCollider(x1 + 0.6, z1 + 1.45, x1 + 3.18, z1 + 5.45, 'u');
}

function addPumpsAndDrainage(rect) {
  const { x2, z1 } = rect;
  /* bombas N+1 + coletor cobre/azul */
  const px = x2 - 1.75;
  const pz = z1 + 4.35;
  bunkerBatch.addBox(1.65, 0.14, 2.05, K.steelD, px, BASE_Y, pz);
  [-0.55, 0.55].forEach((oz) => {
    bunkerBatch.addCylinder(0.22, 0.42, K.blue, px - 0.25, BASE_Y + 0.145, pz + oz, 12);
    bunkerBatch.addCylinder(0.26, 0.36, K.steel, px + 0.28, BASE_Y + 0.145, pz + oz, 12);
    bunkerBatch.addBeam(
      [px + 0.28, BASE_Y + 0.52, pz + oz],
      [px + 0.28, BASE_Y + 1.15, pz + oz],
      0.06,
      K.copper,
      8,
    );
  });
  bunkerBatch.addBeam(
    [px + 0.28, BASE_Y + 1.15, pz - 0.8],
    [px + 0.28, BASE_Y + 1.15, pz + 0.8],
    0.075,
    K.copper,
    8,
  );
  /* painel hidráulico + drenagem */
  bunkerBatch.addBox(0.68, 1.92, 1.25, PAL.dark.graphite, x2 - 0.95, BASE_Y, z1 + 2.05);
  neonBatch.addBox(0.03, 0.42, 0.55, CY, x2 - 1.325, BASE_Y + 1.25, z1 + 2.05);
  ledBatchA.addBox(0.03, 0.08, 0.85, GRN, x2 - 1.325, BASE_Y + 0.92, z1 + 2.05);
  addCollider(px - 0.88, z1 + 1.35, x2 - 0.55, pz + 1.08, 'u');
  /* grelha de drenagem no piso (sem collider para não travar passagem) */
  const gx = x2 - 2.85;
  const gz = z1 + 2.05;
  bunkerBatch.addBox(0.84, 0.02, 1.15, K.steelD, gx, BASE_Y, gz);
  for (let i = 0; i < 5; i++) {
    bunkerBatch.addBox(0.74, 0.015, 0.05, K.steel, gx, BASE_Y + 0.025, gz - 0.4 + i * 0.2);
  }
}

function buildWaterRoom() {
  const rect = getRoom('agua');
  if (!rect) return;
  addWaterTanksGroup(rect);
  addTreatmentSkid(rect);
  addPumpsAndDrainage(rect);
  const cx = (rect.x1 + rect.x2) / 2;
  glowBatch.addBox(0.06, 0.05, 9.6, PAL.light.white, cx, CEIL_STRIP_Y, rect.z1 + 6.4);
}

/* ---------- 4. DATACENTER (6 tanques imersão óleo + storage 4,2 PB + trocador + Aura OS) ---------- */

function addImmersionTank(tx, tz, idx, aisleSide) {
  bunkerBatch.addBox(1.96, 0.14, 1.38, K.steelD, tx, BASE_Y, tz);
  bunkerBatch.addBox(1.9, 0.86, 1.32, K.steel, tx, BASE_Y + 0.145, tz);
  bunkerBatch.addBox(1.74, 0.06, 1.16, PAL.glass.iceBlue, tx, BASE_Y + 1.01, tz);
  glowBatch.addBox(1.58, 0.03, 1.0, idx % 2 === 0 ? CY : GRN, tx, BASE_Y + 1.075, tz);
  const lx = tx + aisleSide * 0.995;
  [ledBatchA, ledBatchB, ledBatchC][idx % 3].addBox(
    0.04,
    0.08,
    0.96,
    idx % 2 === 0 ? CY : GRN,
    lx,
    BASE_Y + 0.65,
    tz,
  );
  addCollider(tx - 1.0, tz - 0.71, tx + 1.0, tz + 0.71, 'u');
}

function addStorageAndExchanger(rect) {
  const { x1, x2, z1, z2 } = rect;
  /* 5 racks de storage offline (4,2 PB) junto à parede norte */
  const leds = [ledBatchA, ledBatchB, ledBatchC];
  const cols = [CY, GRN, PAL.flora.violet, PAL.neon.amber];
  for (let i = 0; i < 5; i++) {
    const rx = x1 + 1.5 + i * 1.35;
    const rz = z2 - 0.95;
    bunkerBatch.addBox(0.95, 2.25, 0.86, PAL.dark.graphite, rx, BASE_Y, rz);
    for (let j = 0; j < 8; j++) {
      for (let k = 0; k < 3; k++) {
        leds[(i + j + k) % 3].addBox(
          0.14,
          0.06,
          0.03,
          cols[(i * 3 + j + k) % 4],
          rx - 0.26 + k * 0.26,
          BASE_Y + 0.25 + j * 0.22,
          rz - 0.465,
        );
      }
    }
  }
  addCollider(x1 + 0.98, z2 - 1.44, x1 + 7.42, z2 - 0.48, 'u');

  /* trocador térmico + bombas de óleo no canto sudoeste */
  const hx = x1 + 1.65;
  const hz = z1 + 1.35;
  bunkerBatch.addBox(2.05, 0.12, 1.15, K.steelD, hx, BASE_Y, hz);
  for (let p = 0; p < 5; p++) {
    const col = p % 2 === 0 ? K.steel : K.copper;
    bunkerBatch.addBox(
      0.1,
      1.15 - (p % 2) * 0.08,
      0.86,
      col,
      hx - 0.65 + p * 0.2,
      BASE_Y + 0.125,
      hz,
    );
  }
  bunkerBatch.addCylinder(0.24, 0.46, K.blue, hx + 0.55, BASE_Y + 0.125, hz - 0.22, 12);
  bunkerBatch.addCylinder(0.24, 0.46, K.blue, hx + 0.55, BASE_Y + 0.125, hz + 0.24, 12);
  addCollider(hx - 1.06, hz - 0.62, hx + 1.06, hz + 0.62, 'u');

  /* coletores de resfriamento ao longo das duas fileiras de tanques */
  bunkerBatch.addBeam(
    [x1 + 0.65, BASE_Y + 0.4, z1 + 1.4],
    [x1 + 0.65, BASE_Y + 0.4, z1 + 8.1],
    0.07,
    K.blue,
    8,
  );
  bunkerBatch.addBeam(
    [x2 - 0.65, BASE_Y + 0.4, z1 + 2.8],
    [x2 - 0.65, BASE_Y + 0.4, z1 + 8.1],
    0.07,
    K.copper,
    8,
  );
}

function addAuraConsole(rect) {
  const { x2, z1 } = rect;
  const cx = x2 - 1.55;
  const cz = z1 + 1.1;
  bunkerBatch.addBox(1.8, 0.06, 0.72, PAL.dark.navyBlack, cx, BASE_Y + 0.74, cz);
  [-0.82, 0.82].forEach((ox) => {
    bunkerBatch.addBox(0.08, 0.735, 0.64, K.steelD, cx + ox, BASE_Y, cz);
  });
  [-0.45, 0.45].forEach((ox, i) => {
    const yaw = i === 0 ? 0.14 : -0.14;
    bunkerBatch.addCylinder(0.04, 0.08, K.steelD, cx + ox, BASE_Y + 0.805, cz - 0.18, 8);
    bunkerBatch.addBox(0.72, 0.48, 0.06, PAL.dark.void, cx + ox, BASE_Y + 0.89, cz - 0.18, [
      0,
      yaw,
      0,
    ]);
    neonBatch.addBox(
      0.64,
      0.4,
      0.03,
      i === 0 ? CY : GRN,
      cx + ox + Math.sin(yaw) * 0.065,
      BASE_Y + 0.93,
      cz - 0.18 + Math.cos(yaw) * 0.065,
      [0, yaw, 0],
    );
  });
  bunkerBatch.addCylinder(0.24, 0.04, K.steelD, cx, BASE_Y, cz + 0.72, 10);
  bunkerBatch.addCylinder(0.05, 0.44, K.steelD, cx, BASE_Y + 0.045, cz + 0.72, 8);
  bunkerBatch.addBox(0.46, 0.08, 0.46, PAL.dark.deviceBlack, cx, BASE_Y + 0.49, cz + 0.72);
  addCollider(cx - 0.94, cz - 0.42, cx + 0.94, cz + 0.98, 'u');
}

function buildDatacenterRoom() {
  const rect = getRoom('datacenter');
  if (!rect) return;
  const { x1, x2, z1 } = rect;
  /* 6 tanques de imersão (2x3) mantendo corredor central livre em x = -0.75 (porta) */
  [z1 + 3.3, z1 + 5.5, z1 + 7.7].forEach((tz, r) => {
    addImmersionTank(x1 + 2.0, tz, r * 2, 1);
    addImmersionTank(x2 - 2.0, tz, r * 2 + 1, -1);
  });
  addStorageAndExchanger(rect);
  addAuraConsole(rect);
  neonBatch.addBox(0.05, 0.05, 7.8, CY, x1 + 2.0, CEIL_STRIP_Y, z1 + 5.5);
  neonBatch.addBox(0.05, 0.05, 7.8, GRN, x2 - 2.0, CEIL_STRIP_Y, z1 + 5.5);
  neonBatch.addBox(3.8, 0.05, 0.05, NEON, (x1 + x2) / 2, CEIL_STRIP_Y, rect.z2 - 1.5);
}

export function buildTechnicalRooms() {
  buildLifeSupportRoom();
  buildBatteryRoom();
  buildWaterRoom();
  buildDatacenterRoom();
}
