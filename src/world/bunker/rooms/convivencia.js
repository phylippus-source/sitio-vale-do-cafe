/* Bunker · Convivência (Etapa B3): estar, jantar, cozinha com fogão de indução, cinema e enfermaria. */
import { K, PAL, MARB } from '../../../config/palette.js';
import { BUNKER_PLAN } from '../../../data/bunker-plan.js';
import { addCollider } from '../../scene.js';
import { bunkerBatch, glowBatch, neonBatch, FL, WB, CY, NEON, GRN } from '../shell.js';

const BASE_Y = FL + 0.065;
const OVER_RUG = FL + 0.085;
const CEIL_Y = FL + WB - 0.14;

function getRoom(id) {
  return BUNKER_PLAN.salas.find((s) => s.id === id);
}

function addPlant(x, z, s = 1) {
  bunkerBatch.addCylinder(0.2 * s, 0.34 * s, PAL.clay.terracotta, x, BASE_Y, z, 8, 0.24 * s);
  bunkerBatch.addSphere(0.36 * s, PAL.flora.leafGreen, x, BASE_Y + 0.56 * s, z, 1, 1.15, 1);
}

function addChair(x, z, ry) {
  bunkerBatch.setOrigin(x, 0, z, ry || 0);
  [
    [-0.17, -0.17],
    [0.17, -0.17],
    [-0.17, 0.17],
    [0.17, 0.17],
  ].forEach(([lx, lz]) => {
    bunkerBatch.addBox(0.05, 0.435, 0.05, K.woodD, lx, BASE_Y, lz);
  });
  bunkerBatch.addBox(0.44, 0.06, 0.44, K.woodL, 0, BASE_Y + 0.44, 0);
  bunkerBatch.addBox(0.4, 0.46, 0.06, K.woodL, 0, BASE_Y + 0.51, -0.2);
  bunkerBatch.setOrigin(0, 0, 0, 0);
}

function addDiningSet(rect) {
  const tx = rect.x1 + 10.1;
  const tz = rect.z1 + 4.1;
  bunkerBatch.addBox(3.8, 0.08, 1.36, K.woodD, tx, BASE_Y + 0.7, tz);
  [
    [-1.65, -0.48],
    [1.65, -0.48],
    [-1.65, 0.48],
    [1.65, 0.48],
  ].forEach(([lx, lz]) => {
    bunkerBatch.addBox(0.12, 0.695, 0.12, K.woodD, tx + lx, BASE_Y, tz + lz);
  });
  for (let i = 0; i < 4; i++) {
    const cx = tx - 1.35 + i * 0.9;
    addChair(cx, tz - 1.05, 0);
    addChair(cx, tz + 1.05, Math.PI);
  }
  addChair(tx - 2.35, tz, Math.PI / 2);
  addChair(tx + 2.35, tz, -Math.PI / 2);
  addCollider(tx - 1.9, tz - 0.7, tx + 1.9, tz + 0.7, 'u');
}

function addKitchen(rect) {
  const { x1, x2, z2 } = rect;
  const kz = z2 - 0.58;
  /* bancada norte + tampo mármore */
  bunkerBatch.addBox(7.8, 0.88, 0.68, PAL.light.linen, x1 + 10.6, BASE_Y, kz);
  bunkerBatch.addBox(7.9, 0.06, 0.74, MARB, x1 + 10.6, BASE_Y + 0.88, kz - 0.02);
  /* pia inox com torneira */
  bunkerBatch.addBox(0.92, 0.05, 0.52, K.steel, x1 + 8.3, BASE_Y + 0.94, kz - 0.02);
  bunkerBatch.addCylinder(0.03, 0.28, K.steel, x1 + 8.3, BASE_Y + 0.99, kz + 0.16, 6);
  /* fogão de indução (4 zonas luminosas) + coifa + duto */
  const sx = x1 + 11.3;
  bunkerBatch.addBox(0.96, 0.04, 0.58, PAL.dark.deviceBlack, sx, BASE_Y + 0.94, kz - 0.02);
  [
    [-0.22, -0.13],
    [0.22, -0.13],
    [-0.22, 0.13],
    [0.22, 0.13],
  ].forEach(([ox, oz]) => {
    neonBatch.addCylinder(0.1, 0.012, PAL.neon.amber, sx + ox, BASE_Y + 0.985, kz - 0.02 + oz, 10);
  });
  bunkerBatch.addBox(1.2, 0.16, 0.68, K.steelD, sx, FL + 2.15, kz - 0.02);
  bunkerBatch.addBox(0.36, 0.64, 0.36, K.steelD, sx, FL + 2.31, kz - 0.02);
  /* geladeira dupla no canto nordeste */
  const fx = x2 - 1.0;
  bunkerBatch.addBox(1.04, 1.98, 0.82, K.steel, fx, BASE_Y, z2 - 0.72);
  bunkerBatch.addBox(0.05, 1.1, 0.04, K.steelD, fx - 0.06, BASE_Y + 0.6, z2 - 1.16);
  bunkerBatch.addBox(0.05, 1.1, 0.04, K.steelD, fx + 0.06, BASE_Y + 0.6, z2 - 1.16);
  /* ilha central + 4 banquetas */
  const ix = x1 + 10.3;
  const iz = z2 - 2.95;
  bunkerBatch.addBox(3.2, 0.9, 1.0, PAL.light.linen, ix, BASE_Y, iz);
  bunkerBatch.addBox(3.32, 0.06, 1.1, MARB, ix, BASE_Y + 0.9, iz);
  for (let i = 0; i < 4; i++) {
    const bx = ix - 1.2 + i * 0.8;
    bunkerBatch.addCylinder(0.06, 0.56, K.woodD, bx, BASE_Y, iz - 1.0, 8);
    bunkerBatch.addCylinder(0.2, 0.05, PAL.clay.sandGold, bx, BASE_Y + 0.56, iz - 1.0, 10);
  }
  addCollider(x1 + 6.65, kz - 0.4, x2 - 0.45, kz + 0.4, 'u');
  addCollider(ix - 1.66, iz - 0.56, ix + 1.66, iz + 0.56, 'u');
}

function addLivingLounge(rect) {
  const { x1, z1, z2 } = rect;
  /* tapete e sofá em L voltado para a TV na parede oeste */
  bunkerBatch.addBox(2.6, 0.015, 5.0, PAL.fabric.rust, x1 + 2.05, BASE_Y, z1 + 6.1);
  bunkerBatch.addBox(0.94, 0.42, 3.6, PAL.fabric.royalBlue, x1 + 2.73, OVER_RUG, z1 + 6.1);
  bunkerBatch.addBox(0.24, 0.78, 3.52, PAL.fabric.royalBlue, x1 + 3.34, OVER_RUG, z1 + 6.1);
  bunkerBatch.addBox(1.4, 0.42, 0.94, PAL.fabric.royalBlue, x1 + 1.54, OVER_RUG, z1 + 7.42);
  bunkerBatch.addBox(1.32, 0.78, 0.24, PAL.fabric.royalBlue, x1 + 1.54, OVER_RUG, z1 + 8.04);
  /* mesa de centro com pernas */
  bunkerBatch.addBox(0.76, 0.34, 1.16, K.woodD, x1 + 1.55, OVER_RUG, z1 + 5.7);
  bunkerBatch.addBox(0.84, 0.05, 1.26, K.woodL, x1 + 1.55, OVER_RUG + 0.34, z1 + 5.7);
  /* rack e TV na parede oeste */
  bunkerBatch.addBox(0.44, 0.42, 3.0, K.woodD, x1 + 0.48, BASE_Y, z1 + 6.1);
  bunkerBatch.addBox(0.08, 1.46, 2.86, PAL.dark.void, x1 + 0.34, FL + 0.92, z1 + 6.1);
  neonBatch.addBox(0.04, 1.34, 2.74, PAL.neon.blue, x1 + 0.41, FL + 0.98, z1 + 6.1);
  /* bar ao sul do lounge + banquetas */
  bunkerBatch.addBox(2.0, 0.95, 0.56, PAL.dark.slate, x1 + 1.6, BASE_Y, z1 + 1.15);
  bunkerBatch.addBox(2.08, 0.05, 0.62, MARB, x1 + 1.6, BASE_Y + 0.95, z1 + 1.15);
  neonBatch.addBox(1.8, 0.04, 0.03, PAL.neon.amber, x1 + 1.6, BASE_Y + 0.78, z1 + 1.45);
  [1.1, 2.1].forEach((ox) => {
    bunkerBatch.addCylinder(0.06, 0.56, K.woodD, x1 + ox, BASE_Y, z1 + 1.95, 8);
    bunkerBatch.addCylinder(0.19, 0.05, PAL.clay.sandGold, x1 + ox, BASE_Y + 0.56, z1 + 1.95, 10);
  });
  addPlant(x1 + 0.7, z1 + 0.9, 1.25);
  addPlant(x1 + 0.7, z2 - 1.05, 1.25);
  addCollider(x1 + 2.24, z1 + 4.25, x1 + 3.48, z1 + 8.18, 'u');
  addCollider(x1 + 0.58, z1 + 0.85, x1 + 2.62, z1 + 1.48, 'u');
}

function buildLivingArea() {
  const rect = getRoom('estar');
  addLivingLounge(rect);
  addKitchen(rect);
  addDiningSet(rect);
  neonBatch.addBox(5.5, 0.05, 0.05, PAL.light.warmGlow, rect.x1 + 12.2, CEIL_Y, rect.z1 + 5.0);
  neonBatch.addBox(5.5, 0.05, 0.05, PAL.light.warmGlow, rect.x1 + 12.2, CEIL_Y, rect.z2 - 2.6);
}

function addCinemaArmchair(x, y0, z) {
  bunkerBatch.addBox(0.86, 0.46, 0.84, PAL.fabric.burgundy, x, y0, z);
  bunkerBatch.addBox(0.8, 0.72, 0.2, PAL.fabric.burgundy, x, y0 + 0.08, z + 0.54);
  bunkerBatch.addBox(0.12, 0.58, 0.74, PAL.fabric.burgundy, x - 0.5, y0, z + 0.04);
  bunkerBatch.addBox(0.12, 0.58, 0.74, PAL.fabric.burgundy, x + 0.5, y0, z + 0.04);
}

function addCinemaGames(rect) {
  const { x1, x2, z2 } = rect;
  const px = x1 + 4.5;
  const pz = z2 - 1.65;
  /* mesa de sinuca + luminária neon */
  bunkerBatch.addBox(2.4, 0.76, 1.3, K.woodD, px, BASE_Y, pz);
  bunkerBatch.addBox(2.16, 0.04, 1.06, PAL.paint.shutterGreen, px, BASE_Y + 0.76, pz);
  bunkerBatch.addSphere(0.04, PAL.light.white, px - 0.5, BASE_Y + 0.84, pz, 1, 1, 1);
  bunkerBatch.addSphere(0.04, PAL.flora.tomatoRed, px + 0.35, BASE_Y + 0.84, pz + 0.12, 1, 1, 1);
  bunkerBatch.addSphere(0.04, PAL.neon.yellow, px + 0.44, BASE_Y + 0.84, pz - 0.08, 1, 1, 1);
  neonBatch.addBox(2.1, 0.04, 0.04, NEON, px, FL + 2.35, pz);
  /* 2 gabinetes de fliperama na parede leste */
  [z2 - 2.6, z2 - 1.3].forEach((az, i) => {
    bunkerBatch.addBox(0.76, 1.78, 0.84, PAL.dark.slate, x2 - 0.75, BASE_Y, az);
    neonBatch.addBox(0.04, 0.52, 0.64, i === 0 ? NEON : CY, x2 - 1.16, BASE_Y + 1.08, az);
  });
  addCollider(px - 1.22, pz - 0.68, px + 1.22, pz + 0.68, 'u');
  addCollider(x2 - 1.18, z2 - 3.05, x2 - 0.35, z2 - 0.85, 'u');
}

function buildCinemaRoom() {
  const rect = getRoom('cinema');
  const { x1, z1 } = rect;
  const cx = (rect.x1 + rect.x2) / 2;
  /* telão e caixas de som na parede sul */
  bunkerBatch.addBox(5.4, 2.4, 0.14, PAL.dark.void, cx, FL + 0.5, z1 + 0.24);
  neonBatch.addBox(5.1, 2.16, 0.04, PAL.neon.blue, cx, FL + 0.62, z1 + 0.35);
  [cx - 3.35, cx + 3.35].forEach((sx) => {
    bunkerBatch.addBox(0.44, 1.6, 0.44, PAL.dark.deviceBlack, sx, BASE_Y, z1 + 0.45);
    neonBatch.addBox(0.32, 0.04, 0.03, CY, sx, BASE_Y + 1.42, z1 + 0.695);
  });
  /* 2 fileiras de 4 poltronas com tablado traseiro */
  const tierZ = z1 + 5.1;
  bunkerBatch.addBox(6.2, 0.28, 1.6, PAL.dark.slate, cx, BASE_Y, tierZ);
  for (let i = 0; i < 4; i++) {
    const sx = x1 + 2.25 + i * 1.5;
    addCinemaArmchair(sx, BASE_Y, z1 + 3.0);
    addCinemaArmchair(sx, BASE_Y + 0.29, tierZ + 0.05);
  }
  addCollider(cx - 3.12, z1 + 2.5, cx + 3.12, tierZ + 0.82, 'u');
  addCinemaGames(rect);
  neonBatch.addBox(6.0, 0.05, 0.05, CY, cx, CEIL_Y, z1 + 6.4);
}

function addHospitalBed(x, z) {
  bunkerBatch.addBox(1.96, 0.44, 0.86, K.steel, x, BASE_Y, z);
  bunkerBatch.addBox(1.86, 0.16, 0.8, K.white, x, BASE_Y + 0.44, z);
  bunkerBatch.addBox(0.36, 0.1, 0.64, PAL.glass.iceBlue, x - 0.7, BASE_Y + 0.605, z);
  addCollider(x - 1.0, z - 0.45, x + 1.0, z + 0.45, 'u');
}

function buildInfirmaryRoom() {
  const rect = getRoom('enfermaria');
  const { x1, z1, z2 } = rect;
  addHospitalBed(x1 + 1.55, z1 + 0.9);
  addHospitalBed(x1 + 1.55, z2 - 0.9);
  /* biombo separador + suporte de soro + monitor de sinais vitais */
  const midZ = (z1 + z2) / 2;
  bunkerBatch.addBox(1.6, 0.06, 0.14, K.steel, x1 + 1.55, BASE_Y, midZ);
  bunkerBatch.addBox(1.54, 1.5, 0.04, PAL.glass.paleBlue, x1 + 1.55, BASE_Y + 0.06, midZ);
  bunkerBatch.addCylinder(0.03, 1.75, K.steel, x1 + 0.75, BASE_Y, midZ - 0.25, 6);
  bunkerBatch.addBox(0.38, 0.68, 0.38, PAL.dark.slate, x1 + 2.75, BASE_Y, z1 + 0.65);
  bunkerBatch.addBox(0.28, 0.34, 0.24, PAL.dark.deviceBlack, x1 + 2.75, BASE_Y + 0.69, z1 + 0.65);
  neonBatch.addBox(0.22, 0.24, 0.03, GRN, x1 + 2.75, BASE_Y + 0.74, z1 + 0.79);
  /* bancada clínica e armário com cruz vermelha (peças disjuntas sem sobreposição) */
  const bx = x1 + 4.65;
  bunkerBatch.addBox(1.6, 0.86, 0.48, K.white, bx, BASE_Y, z2 - 0.5);
  bunkerBatch.addBox(1.66, 0.04, 0.52, K.steel, bx, BASE_Y + 0.86, z2 - 0.5);
  bunkerBatch.addBox(1.2, 0.85, 0.3, K.white, bx, FL + 1.5, z2 - 0.42);
  bunkerBatch.addBox(1.12, 0.77, 0.03, PAL.glass.showerGlass, bx, FL + 1.54, z2 - 0.59);
  bunkerBatch.addBox(0.1, 0.34, 0.02, K.red, bx, FL + 1.75, z2 - 0.62);
  bunkerBatch.addBox(0.12, 0.1, 0.02, K.red, bx - 0.12, FL + 1.87, z2 - 0.62);
  bunkerBatch.addBox(0.12, 0.1, 0.02, K.red, bx + 0.12, FL + 1.87, z2 - 0.62);
  /* carrinho de emergência ao sul */
  bunkerBatch.addBox(0.86, 0.82, 0.5, K.red, bx, BASE_Y, z1 + 0.58);
  bunkerBatch.addBox(0.9, 0.04, 0.54, K.white, bx, BASE_Y + 0.82, z1 + 0.58);
  addCollider(bx - 0.85, z2 - 0.78, bx + 0.85, z2 - 0.22, 'u');
  addCollider(bx - 0.46, z1 + 0.3, bx + 0.46, z1 + 0.86, 'u');
  glowBatch.addBox(3.6, 0.05, 0.08, PAL.light.white, x1 + 3.6, CEIL_Y, midZ);
}

export function buildLivingAndCinema() {
  buildLivingArea();
  buildCinemaRoom();
  buildInfirmaryRoom();
}
