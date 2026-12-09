/* Bunker · Iluminação natural (Etapa B4): 8 tubos solares com heliostat e fibra óptica nos corredores. */
import { K, PAL } from '../../../config/palette.js';
import { SOLAR_TUBES, FIBER_RUNS } from '../../../data/bunker-solar.js';
import { bunkerBatch, hatchBatch, glowBatch, FL, WB } from '../shell.js';

const CEIL_Y = FL + WB;

function addHeliostatMirror(x, z, r, tilt, yaw) {
  const mw = r * 1.45;
  const md = r * 1.25;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  hatchBatch.addCylinder(0.035, 0.36, K.steelD, x, 0.31, z - r - 0.08, 6);
  hatchBatch.setOrigin(x, 0.64, z, yaw);
  hatchBatch.addBox(mw * 0.72, 0.036, md * 0.72, K.steel, 0, -0.038 * cosT - 0.018, -0.038 * sinT, [
    tilt,
    0,
    0,
  ]);
  hatchBatch.addBox(mw, 0.025, md, K.ice, 0, -0.0125, 0, [tilt, 0, 0]);
  hatchBatch.setOrigin(0, 0, 0, 0);
}

function addSolarTube(tube) {
  const { x, z, radius, heliostatTilt, heliostatYaw } = tube;
  /* Superfície (hatchBatch): inicia em y = 0.015 acima da cobertura (capBatch termina em y = 0.0) */
  hatchBatch.addCylinder(radius + 0.16, 0.08, K.steelD, x, 0.015, z, 14);
  hatchBatch.addCylinder(radius + 0.1, 0.08, K.steel, x, 0.1, z, 14);
  hatchBatch.addCylinder(radius + 0.04, 0.1, K.steelD, x, 0.185, z, 14);
  hatchBatch.addSphere(radius * 0.85, PAL.glass.iceBlue, x, 0.44, z, 1, 0.52, 1, 1);
  addHeliostatMirror(x, z, radius, heliostatTilt, heliostatYaw);

  /* Duto vertical refletivo atravessando os 7 m de terra + laje, sem tocar y = 0.0 nem y = -7.0 */
  const ductBottom = CEIL_Y + 0.04;
  const ductHeight = -0.02 - ductBottom;
  bunkerBatch.addCylinder(radius, ductHeight, K.steel, x, ductBottom, z, 14);

  /* Colarinho interno no teto (y = -7.09 .. -7.02) e difusor luminoso abaixo (y = -7.12 .. -7.095) */
  bunkerBatch.addCylinder(radius + 0.08, 0.07, K.steelD, x, CEIL_Y - 0.09, z, 14);
  glowBatch.addCylinder(radius * 1.15, 0.025, PAL.light.warmGlow, x, CEIL_Y - 0.12, z, 14);
}

function addFiberConcentrator(conc) {
  const { x, z, radius, conduitRadius } = conc;
  hatchBatch.addCylinder(radius + 0.08, 0.08, K.steelD, x, 0.015, z, 14);
  hatchBatch.addCylinder(radius, 0.14, K.steel, x, 0.1, z, 14);
  hatchBatch.addCylinder(radius - 0.06, 0.04, K.steelD, x, 0.245, z, 14);
  hatchBatch.addSphere(radius - 0.1, PAL.glass.iceBlue, x, 0.42, z, 1, 0.48, 1, 1);
  hatchBatch.addCylinder(0.03, 0.28, K.steelD, x, 0.29, z - radius - 0.06, 6);
  hatchBatch.setOrigin(x, 0.59, z, 0.15);
  hatchBatch.addBox(0.32, 0.03, 0.28, K.steel, 0, -0.052, -0.014, [0.35, 0, 0]);
  hatchBatch.addBox(0.42, 0.022, 0.36, K.ice, 0, -0.011, 0, [0.35, 0, 0]);
  hatchBatch.setOrigin(0, 0, 0, 0);

  /* Conduíte vertical fino descendo até a canaleta central sem encostar em y = 0.0 ou y = -7.0 */
  const conduitBottom = CEIL_Y - 0.035;
  const conduitHeight = -0.02 - conduitBottom;
  bunkerBatch.addCylinder(conduitRadius, conduitHeight, K.steel, x, conduitBottom, z, 8);
}

function addFiberCorridors() {
  const { axisX, channelWidth, diffuserRadius, concentrator, segments, diffusers } = FIBER_RUNS;
  const zMin = Math.min(...segments.map((s) => s.z1));
  const zMax = Math.max(...segments.map((s) => s.z2));
  const len = zMax - zMin;
  const midZ = (zMin + zMax) / 2;

  /* Canaleta central entre os dois dutos existentes (x = 8.80 e 9.70) */
  bunkerBatch.addBox(channelWidth, 0.04, len, K.steelD, axisX, CEIL_Y - 0.08, midZ);

  /* Difusores de luz solar por fibra a cada 4.0 m */
  diffusers.forEach((d) => {
    const color = d.warm ? PAL.light.warmGlow : PAL.light.ivory;
    glowBatch.addCylinder(diffuserRadius, 0.03, color, d.x, CEIL_Y - 0.125, d.z, 12);
  });

  addFiberConcentrator(concentrator);
}

export function buildSolarLighting() {
  SOLAR_TUBES.forEach(addSolarTube);
  addFiberCorridors();
}
