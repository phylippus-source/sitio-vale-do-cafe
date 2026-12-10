/* Roda d'água overshot (dinâmica) na face oeste do Engenho, com bicame elevado de 5 m e canal de fuga. */
import * as THREE from 'three';
import { GX, cylG } from '../core/geometries.js';
import { Batch } from '../core/Batch.js';
import { BARN_ORIGIN, BARN } from '../config/dimensions.js';
import { K, PAL } from '../config/palette.js';
import { surface } from './scene.js';

/* ================= RODA D'ÁGUA OVERSHOT + BICAME DE 5 M ================= */
export const WHEEL_POS = {
  x: BARN_ORIGIN.x + BARN.hx + 2.5 /* 40,5: face oeste do engenho (x 38) com recuo C2 */,
  y: 2.0,
  z: BARN_ORIGIN.z + 3.2 /* 12,7: alinhada ao eixo de transmissão */,
};
const wheelG = new THREE.Group();
wheelG.position.set(WHEEL_POS.x, WHEEL_POS.y, WHEEL_POS.z);
surface.add(wheelG);
export const wheelSpin = new THREE.Group();
wheelG.add(wheelSpin);
(function () {
  const b = new Batch();
  const WR = 2.5;
  const WW = 2.6;
  const dark = PAL.wood.ebony;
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
  b.build(wheelSpin);
  wheelG.rotation.y = Math.PI / 2; /* eixo paralelo ao eixo X, entrando no engenho */
})();

/* cavaletes, bicame elevado de 5 m (córrego x 45,5 → roda x 40,5), canal de fuga e eixo */
(function () {
  const b = new Batch();
  const wx = WHEEL_POS.x;
  const wz = WHEEL_POS.z;
  /* cavaletes laterais da roda */
  [wx - 1.5, wx + 1.5].forEach(function (x) {
    b.addBox(0.45, 2.4, 0.45, K.woodD, x, -0.4, wz);
    b.addBox(0.8, 0.4, 0.8, K.stone, x, -0.4, wz);
    b.addBeam([x, -0.2, wz - 1.8], [x, 2.1, wz - 0.2], 0.13, K.woodD, 5);
    b.addBeam([x, -0.2, wz + 1.8], [x, 2.1, wz + 0.2], 0.13, K.woodD, 5);
    b.addBox(0.46, 0.38, 0.46, K.copper, x, 1.9, wz);
  });
  /* bicame elevado de 5 m vindo da tomada no córrego (x 45,5 → x 40,5) */
  b.addBox(5.6, 0.24, 1.4, K.wood, 43.0, 4.75, wz - 1.1);
  b.addBox(5.6, 0.5, 0.16, K.woodD, 43.0, 4.75, wz - 1.75);
  b.addBox(5.6, 0.5, 0.16, K.woodD, 43.0, 4.75, wz - 0.45);
  b.addBox(5.4, 0.06, 1.1, K.water, 43.0, 5.0, wz - 1.1);
  /* calha de captação paralela ao córrego (z 4..11,6) alimentando o bicame */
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
  /* canal de fuga em pedra devolvendo a água ao córrego (x 39,2..43,2) */
  b.addBox(4.0, 0.2, 2.2, K.stone, 41.2, -0.35, wz);
  b.addBox(4.0, 0.3, 0.22, K.stoneD, 41.2, -0.2, wz - 1.0);
  b.addBox(4.0, 0.3, 0.22, K.stoneD, 41.2, -0.2, wz + 1.0);
  b.addBox(3.8, 0.08, 1.6, K.water, 41.2, -0.14, wz);
  /* eixo de aço ligando a roda à parede oeste do engenho (x 38) */
  b.addBeam([BARN_ORIGIN.x + BARN.hx - 0.2, 2.0, wz], [wx - 0.2, 2.0, wz], 0.26, K.steelD, 8);
  b.build(surface);
})();
