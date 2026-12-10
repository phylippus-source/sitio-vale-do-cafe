/* Roda d'água overshot (dinâmica) na face oeste do Engenho, com bicame elevado de 5 m, canal de fuga e lâminas d'água animadas. */
import * as THREE from 'three';
import { GX, cylG } from '../core/geometries.js';
import { Batch } from '../core/Batch.js';
import { BARN_ORIGIN, BARN } from '../config/dimensions.js';
import { K } from '../config/palette.js';
import { gradTex } from '../core/materials.js';
import { surface } from './scene.js';
import { createLote3Instance, hasLote3Glb } from './lote3Loader.js';

/* ================= RODA D'ÁGUA OVERSHOT + BICAME DE 5 M ================= */
export const WHEEL_POS = {
  x: BARN_ORIGIN.x + BARN.hx + 2.5 /* 40,5: face oeste do engenho (x 38) com recuo C2 */,
  y: 2.0,
  z: BARN_ORIGIN.z + 3.2 /* 12,7: alinhada ao eixo de transmissão */,
};
const wheelG = new THREE.Group();
wheelG.position.set(WHEEL_POS.x, WHEEL_POS.y, WHEEL_POS.z);
wheelG.rotation.y = Math.PI / 2; /* eixo paralelo ao eixo X, entrando no engenho */
surface.add(wheelG);

export const wheelSpin = new THREE.Group();
wheelG.add(wheelSpin);

let rotorGroup = (function () {
  const b = new Batch();
  const WR = 2.5;
  const WW = 2.6;
  const dark = K.soilD;
  [-WW / 2, WW / 2].forEach(function (z) {
    b.addGeometry(GX.tor, dark, 0, 0, z, [WR, WR, 3.0]);
    b.addGeometry(GX.tor, dark, 0, 0, z, [WR - 0.45, WR - 0.45, 3.0]);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      b.addBeam([0, 0, z], [Math.cos(a) * WR, Math.sin(a) * WR, z], 0.11, K.woodD, 5);
    }
  });
  b.addGeometry(cylG(1, 10), K.steelD, 0, 0, 0, [0.32, WW + 1.2, 0.32], [Math.PI / 2, 0, 0]);
  b.addGeometry(cylG(1, 10), K.copper, 0, 0, 0, [0.5, 0.48, 0.5], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 16; i++) {
    const a2 = (i / 16) * Math.PI * 2;
    b.addGeometry(
      GX.box,
      [K.wood, K.woodD][i % 2],
      Math.cos(a2) * (WR - 0.1),
      Math.sin(a2) * (WR - 0.1),
      0,
      [0.65, 0.12, WW],
      [0, 0, a2],
    );
  }
  const g = new THREE.Group();
  g.name = 'waterwheel_rotor_procedural';
  b.build(g);
  wheelSpin.add(g);
  return g;
})();

/* cavaletes, bicame elevado de 5 m (córrego x 45,5 → roda x 40,5), canal de fuga e eixo */
let baseGroup = (function () {
  const b = new Batch();
  const wx = WHEEL_POS.x;
  const wz = WHEEL_POS.z;
  [wx - 1.5, wx + 1.5].forEach(function (x) {
    b.addBox(0.45, 2.4, 0.45, K.woodD, x, -0.4, wz);
    b.addBox(0.8, 0.4, 0.8, K.stone, x, -0.4, wz);
    b.addBeam([x, -0.2, wz - 1.8], [x, 2.1, wz - 0.2], 0.13, K.woodD, 5);
    b.addBeam([x, -0.2, wz + 1.8], [x, 2.1, wz + 0.2], 0.13, K.woodD, 5);
    b.addBox(0.46, 0.38, 0.46, K.copper, x, 1.9, wz);
  });
  b.addBox(5.6, 0.24, 1.4, K.wood, 43.0, 4.75, wz - 1.1);
  b.addBox(5.6, 0.5, 0.16, K.woodD, 43.0, 4.75, wz - 1.75);
  b.addBox(5.6, 0.5, 0.16, K.woodD, 43.0, 4.75, wz - 0.45);
  b.addBox(5.4, 0.06, 1.1, K.water, 43.0, 5.0, wz - 1.1);
  b.addBox(1.5, 0.24, 7.6, K.wood, 45.2, 4.82, wz - 4.9);
  b.addBox(0.16, 0.5, 7.6, K.woodD, 44.5, 4.82, wz - 4.9);
  b.addBox(0.16, 0.5, 7.6, K.woodD, 45.9, 4.82, wz - 4.9);
  b.addBox(1.2, 0.06, 7.4, K.water, 45.2, 5.07, wz - 4.9);
  [41.5, 43.8, 45.2].forEach(function (px) {
    b.addBox(0.28, 4.8, 0.28, K.woodD, px, 0, wz - 1.65);
    b.addBox(0.28, 4.8, 0.28, K.woodD, px, 0, wz - 0.55);
  });
  [wz - 7.8, wz - 4.5].forEach(function (pz) {
    b.addBox(0.28, 4.8, 0.28, K.woodD, 44.5, 0, pz);
    b.addBox(0.28, 4.8, 0.28, K.woodD, 45.9, 0, pz);
  });
  b.addBox(4.0, 0.2, 2.2, K.stone, 41.2, -0.35, wz);
  b.addBox(4.0, 0.3, 0.22, K.stoneD, 41.2, -0.2, wz - 1.0);
  b.addBox(4.0, 0.3, 0.22, K.stoneD, 41.2, -0.2, wz + 1.0);
  b.addBox(3.8, 0.08, 1.6, K.water, 41.2, -0.14, wz);
  b.addBeam([BARN_ORIGIN.x + BARN.hx - 0.2, 2.0, wz], [wx - 0.2, 2.0, wz], 0.26, K.steelD, 8);
  const g = new THREE.Group();
  g.name = 'waterwheel_base_procedural';
  b.build(g);
  surface.add(g);
  return g;
})();

/* ================= ÁGUA ANIMADA NOS CANAIS OCOS DE waterwheel_base.glb ================= */
const streamMat = new THREE.MeshToonMaterial({
  color: K.water,
  gradientMap: gradTex,
  transparent: true,
  opacity: 0.78,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -1,
});
const pulseMat = new THREE.MeshBasicMaterial({
  color: K.white,
  transparent: true,
  opacity: 0.35,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2,
});

export const wheelWaterGroup = new THREE.Group();
wheelWaterGroup.name = 'waterwheel_water_streams';
wheelWaterGroup.visible = false;
surface.add(wheelWaterGroup);

export const wheelWaterPulses = [];

(function buildWaterStreams() {
  function addSheet(w, h, d, x, y, z, rz) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), streamMat);
    m.position.set(x, y, z);
    if (rz) m.rotation.z = rz;
    wheelWaterGroup.add(m);
    return m;
  }
  function addPulses(axis, start, end, fixedA, fixedB, count, sizeW, sizeH, sizeD) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sizeW, sizeH, sizeD), pulseMat);
      wheelWaterGroup.add(m);
      wheelWaterPulses.push({
        m: m,
        axis: axis,
        start: start,
        end: end,
        fixedA: fixedA,
        fixedB: fixedB,
        phase: i / count,
      });
    }
  }

  /* 1. Calha de captação: x = 45.2, y = 4.93, z = 4.5..13.3 */
  addSheet(0.95, 0.05, 8.8, 45.2, 4.93, 8.9);
  addPulses('z', 4.7, 13.1, 45.2, 4.965, 6, 0.55, 0.025, 0.7);

  /* 2. Bicame elevado: x = 40.35..44.5, y = 4.93, z = 12.7 */
  addSheet(4.15, 0.05, 0.9, 42.425, 4.93, 12.7);
  addPulses('x', 44.3, 40.5, 4.965, 12.7, 4, 0.55, 0.025, 0.52);

  /* 3. Queda livre na bica overshot: x ≈ 39.85, y = 2.6..4.75, z = 12.7 */
  addSheet(0.14, 2.18, 0.85, 39.85, 3.675, 12.7, 0.16);
  addPulses('y', 4.7, 2.65, 39.85, 12.7, 3, 0.18, 0.35, 0.58);

  /* 4. Canal de fuga: x = 38.5..43.3, y = -0.24, z = 12.7 */
  addSheet(4.8, 0.06, 1.35, 40.9, -0.24, 12.7);
  addPulses('x', 38.7, 43.1, -0.205, 12.7, 5, 0.65, 0.025, 0.85);
})();

export function upgradeWaterwheelToGlb() {
  if (hasLote3Glb('waterwheel_rotor') && rotorGroup.name !== 'lote3_waterwheel_rotor') {
    const nextRotor = createLote3Instance('waterwheel_rotor');
    if (nextRotor) {
      wheelSpin.remove(rotorGroup);
      wheelSpin.add(nextRotor);
      rotorGroup = nextRotor;
    }
  }
  if (hasLote3Glb('waterwheel_base') && baseGroup.name !== 'lote3_waterwheel_base') {
    const nextBase = createLote3Instance('waterwheel_base', { x: 42.2, y: 0, z: 9.3 });
    if (nextBase) {
      surface.remove(baseGroup);
      surface.add(nextBase);
      baseGroup = nextBase;
      wheelWaterGroup.visible = true;
    }
  }
}
