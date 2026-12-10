/* Galpão técnico 15 × 10 m com laje-jardim, pátio de veículos (plan/site.json x 3..18, z 4,5..14,5) e casa Pelton. */
import * as THREE from 'three';
import { C } from '../core/color.js';
import { GX, cylG } from '../core/geometries.js';
import { Batch } from '../core/Batch.js';
import { GALPAO } from '../config/dimensions.js';
import { K, TERRA, PAL } from '../config/palette.js';
import { surface, addCollider } from './scene.js';
import { createLote3Instance, hasLote3Glb } from './lote3Loader.js';

/* ================= GALPÃO TÉCNICO COM LAJE-JARDIM E PÁTIO ================= */
export const yardBatch = new Batch(),
  beacons = [];

function localToWorldXZ(x0, z0, ry, lx, lz) {
  return [x0 + lx * Math.cos(ry) + lz * Math.sin(ry), z0 - lx * Math.sin(ry) + lz * Math.cos(ry)];
}
function track(b, x, len, h, w) {
  b.addBox(w, h, len, K.black, x, 0.0, 0);
  b.addGeometry(cylG(1, 12), K.black, x, h / 2, len / 2, [h / 2, w, h / 2], [0, 0, Math.PI / 2]);
  b.addGeometry(cylG(1, 12), K.black, x, h / 2, -len / 2, [h / 2, w, h / 2], [0, 0, Math.PI / 2]);
  for (let k = 0; k < 4; k++)
    b.addGeometry(
      cylG(1, 8),
      K.steelD,
      x,
      h * 0.42,
      -len / 2 + (len * (k + 0.5)) / 4,
      [h * 0.28, w * 1.04, h * 0.28],
      [0, 0, Math.PI / 2],
    );
}
function stripedCone(b, x, z) {
  b.addCone(0.32, 0.85, K.orange, x, 0.2, z, 8);
  b.addCylinder(0.25, 0.14, K.white, x, 0.48, z, 8, 0.21);
  b.addBox(0.75, 0.06, 0.75, K.black, x, 0.205, z);
}
function pallet(b, x, z, n, ry) {
  b.setOrigin(x, 0.2, z, ry || 0);
  for (let l = 0; l < n; l++) {
    b.addBox(1.2, 0.14, 1.0, K.woodL, 0, l * 0.42, 0);
    for (let f = 0; f < 3; f++)
      b.addBox(1.2, 0.1, 0.18, K.woodD, 0, l * 0.42 + 0.14, -0.38 + f * 0.38);
    for (let c = 0; c < 3; c++)
      b.addBox(0.12, 0.14, 1.0, K.woodD, -0.5 + c * 0.5, l * 0.42 + 0.24, 0);
  }
  b.setOrigin(0, 0, 0, 0);
}
function toolbox(b, x, z, ry, lv) {
  b.setOrigin(x, 0.2, z, ry || 0);
  for (let l = 0; l < (lv || 2); l++) {
    b.addBox(1.0, 0.5, 0.55, K.red, 0, l * 0.5, 0);
    b.addBox(0.55, 0.06, 0.07, K.steel, 0, l * 0.5 + 0.4, 0.3);
    b.addBox(1.02, 0.04, 0.57, PAL.fabric.brickRed, 0, l * 0.5 + 0.24, 0);
  }
  b.setOrigin(0, 0, 0, 0);
}
function beacon(x, y, z, col) {
  yardBatch.addCylinder(0.2, 0.12, K.black, x, y, z, 8);
  beacons.push({ x: x, y: y + 0.12, z: z, col: col });
}

/* laje de concreto 15 × 10 m (x 3..18, z 4,5..14,5) e galpão técnico com laje-jardim */
const GW = GALPAO.x2 - GALPAO.x1; /* 15 */
const GD = GALPAO.z2 - GALPAO.z1; /* 10 */
const GX_C = (GALPAO.x1 + GALPAO.x2) / 2; /* 10.5 */
const GZ_C = (GALPAO.z1 + GALPAO.z2) / 2; /* 9.5 */
yardBatch.addBox(GW, 0.2, GD, K.conc, GX_C, 0, GZ_C);
yardBatch.addBox(GW + 0.1, 0.08, 0.28, K.concD, GX_C, 0.205, GALPAO.z1 + 0.16);
for (let ys = 0; ys < 7; ys++)
  yardBatch.addBox(1.3, 0.03, 0.2, K.yellow, 4.1 + ys * 2.1, 0.205, 5.1);
yardBatch.addBox(0.18, 0.03, 4.2, K.white, 8.8, 0.205, 7.2);
yardBatch.addBox(0.18, 0.03, 4.2, K.white, 13.8, 0.205, 7.2);

/* estrutura do galpão aberto (metade norte z 9,1..14,4 · pé-direito 3,8 m) com laje-jardim no topo */
const SHED_Z = 11.75;
const SHED_H = 3.8;
yardBatch.addBox(14.4, SHED_H, 0.34, K.stone, GX_C, 0.2, 14.3); /* parede norte */
yardBatch.addBox(0.34, SHED_H, 5.2, K.stone, 3.35, 0.2, SHED_Z); /* lateral leste */
[3.35, 7.2, 10.5, 13.8, 17.5].forEach(function (px) {
  yardBatch.addBox(0.32, SHED_H, 0.32, K.steelD, px, 0.2, 9.2);
});
yardBatch.addBox(14.6, 0.36, 5.4, K.concD, GX_C, SHED_H + 0.2, SHED_Z); /* laje de cobertura */
/* platibanda e horta/pomar em vasos na laje-jardim */
const ROOF_Y = SHED_H + 0.56;
yardBatch.addBox(14.6, 0.55, 0.18, K.conc, GX_C, ROOF_Y, 14.35);
yardBatch.addBox(14.6, 0.55, 0.18, K.conc, GX_C, ROOF_Y, 9.15);
yardBatch.addBox(0.18, 0.55, 5.0, K.conc, 3.3, ROOF_Y, SHED_Z);
yardBatch.addBox(0.18, 0.55, 5.0, K.conc, 17.7, ROOF_Y, SHED_Z);
for (let gb = 0; gb < 3; gb++) {
  const bx = 5.4 + gb * 3.8;
  yardBatch.addBox(3.1, 0.42, 3.6, K.soilD, bx, ROOF_Y + 0.01, SHED_Z);
  for (let gp = 0; gp < 4; gp++) {
    yardBatch.addSphere(
      1,
      [PAL.flora.leafGreen, K.green, K.tuft][(gb + gp) % 3],
      bx - 0.8 + (gp % 2) * 1.6,
      ROOF_Y + 0.65,
      SHED_Z - 0.9 + ((gp / 2) | 0) * 1.8,
      0.55,
      0.42,
      0.55,
    );
  }
}
/* vasos com frutíferas anãs na extremidade oeste da laje-jardim */
[10.4, 13.0].forEach(function (vz) {
  yardBatch.addCylinder(0.5, 0.55, TERRA, 16.0, ROOF_Y + 0.01, vz, 8, 0.38);
  yardBatch.addCylinder(0.08, 0.9, K.woodD, 16.0, ROOF_Y + 0.56, vz, 5);
  yardBatch.addSphere(0.75, PAL.flora.leafGreen, 16.0, ROOF_Y + 1.5, vz, 1, 0.9, 1);
  yardBatch.addSphere(0.16, K.orange, 16.35, ROOF_Y + 1.4, vz + 0.25, 1, 1, 1);
});
/* colisões das paredes do galpão */
addCollider(3.2, 14.1, 17.8, 14.5);
addCollider(3.2, 9.1, 3.6, 14.5);

/* refletores frontais do pátio */
[
  [3.5, 4.9],
  [17.4, 4.9],
].forEach(function (p) {
  yardBatch.addCylinder(0.12, 5.6, K.steelD, p[0], 0.2, p[1], 6);
  yardBatch.addBox(0.8, 0.2, 0.5, K.steel, p[0], 5.6, p[1]);
  yardBatch.addBox(0.6, 0.06, 0.3, PAL.light.warmGlow, p[0], 5.54, p[1]);
});

/* minicarregadeira (skid steer) — sob o galpão */
(function (b, X, Z, RY) {
  b.setOrigin(X, 0.2, Z, RY);
  track(b, -0.95, 2.5, 0.85, 0.5);
  track(b, 0.95, 2.5, 0.85, 0.5);
  b.addBox(1.5, 0.9, 2.2, K.yellow, 0, 0.55, -0.1);
  b.addBox(1.6, 0.2, 2.3, K.black, 0, 0.45, -0.1);
  b.addBox(1.2, 0.5, 0.9, K.black, 0, 1.45, -0.8);
  b.addBox(1.3, 0.08, 1.3, K.yellow, 0, 2.72, 0.1);
  [
    [-0.62, -0.58],
    [0.62, -0.58],
    [-0.62, 0.62],
    [0.62, 0.62],
  ].forEach(function (p) {
    b.addBox(0.1, 1.3, 0.1, K.yellow, p[0], 1.45, p[1]);
  });
  b.addBox(1.1, 1.0, 1.1, K.glass, 0, 1.45, 0.0);
  b.addBox(1.4, 0.1, 0.1, K.black, 0, 1.1, 0.62);
  b.addBeam([-0.82, 1.0, -0.7], [-0.82, 0.9, 1.9], 0.1, K.yellow, 6);
  b.addBeam([0.82, 1.0, -0.7], [0.82, 0.9, 1.9], 0.1, K.yellow, 6);
  b.addBox(1.9, 0.5, 0.7, K.black, 0, 0.45, 2.15);
  b.addBox(1.9, 0.7, 0.1, K.black, 0, 0.9, 2.45);
  b.addBox(1.9, 0.14, 0.5, K.steel, 0, 0.3, 2.4);
  b.addBeam([-0.6, 1.2, -0.9], [-0.5, 0.6, 1.2], 0.07, K.steelD, 5);
  b.setOrigin(0, 0, 0, 0);
  const p = localToWorldXZ(X, Z, RY, 0.6, -0.1);
  beacon(p[0], 3.0, p[1], K.orange);
})(yardBatch, 7.6, 11.4, Math.PI);

/* miniescavadeira com lâmina niveladora — baia oeste do pátio */
(function (b, X, Z, RY) {
  b.setOrigin(X, 0.2, Z, RY);
  track(b, -1.0, 3.0, 0.78, 0.6);
  track(b, 1.0, 3.0, 0.78, 0.6);
  b.addBox(2.1, 0.4, 2.3, K.black, 0, 0.7, 0);
  b.addBox(2.1, 0.18, 0.5, K.orange, 0, 0.3, 1.85);
  b.addBeam([-0.95, 0.6, 0.8], [-0.95, 0.5, 1.8], 0.08, K.steelD, 5);
  b.addBeam([0.95, 0.6, 0.8], [0.95, 0.5, 1.8], 0.08, K.steelD, 5);
  b.setOrigin(X, 0.2, Z, RY - 0.55);
  b.addGeometry(cylG(1, 16), K.black, 0, 1.15, 0, [1.25, 0.12, 1.25]);
  b.addBox(1.9, 0.95, 2.2, K.orange, 0, 1.2, -0.3);
  b.addBox(1.7, 0.75, 0.85, K.black, 0, 2.15, -1.05);
  b.addBox(0.95, 1.4, 0.95, K.glass, -0.48, 2.15, 0.35);
  b.addBox(1.15, 0.1, 1.15, K.orange, -0.48, 3.55, 0.35);
  b.addBox(0.1, 1.4, 0.1, K.orange, -0.9, 2.15, 0.8);
  b.addBox(1.15, 0.68, 0.48, K.black, 0, 1.4, -1.4);
  b.addBeam([0.48, 1.65, 0.45], [0.48, 3.2, 2.2], 0.17, K.orange, 6);
  b.addBeam([0.48, 3.2, 2.2], [0.48, 1.9, 3.5], 0.13, K.orange, 6);
  b.addBeam([0.48, 1.85, 0.1], [0.48, 3.0, 1.45], 0.07, K.steel, 5);
  b.addGeometry(GX.box, K.black, 0.48, 1.45, 3.75, [0.58, 0.85, 0.58], [0.6, 0, 0]);
  b.addGeometry(GX.box, K.steel, 0.48, 1.15, 4.05, [0.6, 0.15, 0.32], [0.6, 0, 0]);
  b.setOrigin(0, 0, 0, 0);
  const p = localToWorldXZ(X, Z, RY - 0.55, -0.48, 0.35);
  beacon(p[0], 3.85, p[1], K.orange);
})(yardBatch, 14.4, 7.6, Math.PI + 0.55);

/* carrinhos utilitários elétricos de ferramentas */
function cart(b, X, Z, RY, col) {
  b.setOrigin(X, 0.2, Z, RY);
  b.addBox(1.9, 0.14, 1.0, col, 0, 0.36, 0);
  b.addBox(0.14, 0.7, 1.0, K.black, -0.95, 0.4, 0);
  b.addBox(1.9, 0.5, 0.12, K.black, 0, 0.5, -0.5);
  [
    [-0.7, -0.5],
    [0.7, -0.5],
    [-0.7, 0.5],
    [0.7, 0.5],
  ].forEach(function (w) {
    b.addGeometry(cylG(1, 10), K.black, w[0], 0.24, w[1], [0.24, 0.16, 0.24], [Math.PI / 2, 0, 0]);
  });
  b.addBox(0.8, 0.5, 0.55, K.red, 0.3, 0.5, 0.05);
  b.addBox(0.8, 0.04, 0.57, K.steel, 0.3, 1.0, 0.05);
  b.addBox(0.5, 0.3, 0.4, K.blue, -0.4, 0.5, 0.1);
  b.addBox(0.04, 0.9, 0.04, K.black, -1.0, 0.5, -0.4);
  b.addBox(0.04, 0.9, 0.04, K.black, -1.0, 0.5, 0.4);
  b.addBox(0.06, 0.06, 0.9, K.black, -1.0, 1.4, 0);
  b.setOrigin(0, 0, 0, 0);
}
cart(yardBatch, 11.4, 11.8, 0.2, K.orange);
cart(yardBatch, 11.2, 7.6, -0.35, K.yellow);
cart(yardBatch, 15.6, 12.0, 0.1, K.orange);

/* van Asia Towner e moto de 175 cc */
(function (b, X, Z, RY) {
  b.setOrigin(X, 0.2, Z, RY);
  b.addBox(1.9, 1.5, 3.1, K.white, 0, 0.5, -0.6);
  b.addBox(1.85, 1.0, 1.3, K.white, 0, 0.5, 1.6);
  b.addBox(1.7, 0.6, 0.1, K.glass, 0, 1.35, 2.25);
  b.addBox(1.95, 0.12, 4.6, K.blue, 0, 0.7, 0.2);
  b.addBox(1.6, 0.5, 0.1, K.glass, 0, 1.4, 0.95);
  b.addBox(0.1, 0.5, 1.0, K.glass, 0.93, 1.2, 1.6);
  b.addBox(0.1, 0.5, 1.0, K.glass, -0.93, 1.2, 1.6);
  [
    [-0.95, 1.5],
    [0.95, 1.5],
    [-0.95, -1.2],
    [0.95, -1.2],
  ].forEach(function (w) {
    b.addGeometry(cylG(1, 12), K.black, w[0], 0.4, w[1], [0.4, 0.26, 0.4], [0, 0, Math.PI / 2]);
    b.addGeometry(cylG(1, 8), K.steel, w[0], 0.4, w[1], [0.2, 0.28, 0.2], [0, 0, Math.PI / 2]);
  });
  b.addBox(1.5, 0.2, 0.1, K.black, 0, 0.5, 2.3);
  b.setOrigin(0, 0, 0, 0);
})(yardBatch, 6.0, 7.2, Math.PI + 0.12);
(function (b, X, Z, RY) {
  b.setOrigin(X, 0.2, Z, RY);
  b.addGeometry(cylG(1, 12), K.black, 0, 0.45, 0.8, [0.45, 0.16, 0.45], [0, 0, Math.PI / 2]);
  b.addGeometry(cylG(1, 12), K.black, 0, 0.45, -0.8, [0.45, 0.16, 0.45], [0, 0, Math.PI / 2]);
  b.addBox(0.3, 0.5, 1.2, K.red, 0, 0.55, 0);
  b.addBox(0.34, 0.14, 0.9, K.black, 0, 1.0, -0.2);
  b.addBox(0.7, 0.08, 0.08, K.steel, 0, 1.35, 0.55);
  b.addBox(0.16, 0.3, 0.2, K.white, 0, 1.1, 0.8);
  b.setOrigin(0, 0, 0, 0);
})(yardBatch, 9.6, 6.2, 1.1);

/* paletes, caixas de ferramenta, cones e tambores no pátio */
pallet(yardBatch, 4.6, 12.8, 3, 0.1);
pallet(yardBatch, 4.6, 10.6, 2, -0.15);
pallet(yardBatch, 16.4, 10.2, 2, 0.3);
for (let tb = 0; tb < 3; tb++)
  toolbox(yardBatch, 5.2 + tb * 1.1, 13.4, 0.04 * tb, tb === 1 ? 3 : 2);
toolbox(yardBatch, 13.6, 13.2, 0.2, 2);
[
  [4.0, 5.8],
  [8.4, 5.6],
  [12.6, 5.6],
  [16.8, 5.8],
  [10.4, 9.4],
  [16.4, 8.6],
].forEach(function (c) {
  stripedCone(yardBatch, c[0], c[1]);
});
[
  [16.8, 12.6],
  [16.8, 13.5],
  [15.8, 13.3],
].forEach(function (p) {
  yardBatch.addCylinder(0.42, 1.0, [K.blue, K.red][((p[1] * 2) | 0) & 1], p[0], 0.2, p[1], 10);
  yardBatch.addCylinder(0.43, 0.1, K.black, p[0], 0.8, p[1], 10);
});
yardBatch.addBox(1.4, 2.2, 0.16, K.white, 17.5, 0.2, 11.4);
yardBatch.addBox(1.3, 0.5, 0.18, K.yellow, 17.5, 1.7, 11.4);

yardBatch.build(surface);

/* casa de força da micro-hidro Pelton (margem do córrego junto ao engenho: x 41,2, z 6,0) */
let peltonGroup = (function () {
  const pb = new Batch();
  pb.addBox(2.8, 2.3, 2.6, K.stone, 41.2, 0, 6.0);
  pb.addBox(3.2, 0.26, 3.0, K.roofD, 41.2, 2.3, 6.0);
  pb.addCylinder(0.6, 1.2, K.copper, 39.6, 0, 6.0, 10);
  pb.addCylinder(0.16, 1.2, K.steelD, 39.6, 1.2, 6.0, 8);
  pb.addBeam([43.5, 2.4, 3.6], [42.0, 1.4, 5.1], 0.26, K.steelD, 8);
  pb.addBox(0.9, 0.7, 0.9, K.steel, 43.2, 2.1, 3.4);
  const g = new THREE.Group();
  g.name = 'pelton_powerhouse_procedural';
  pb.build(g);
  surface.add(g);
  return g;
})();

export function upgradeYardToGlb() {
  if (hasLote3Glb('pelton_powerhouse') && peltonGroup.name !== 'lote3_pelton_powerhouse') {
    const nextPelton = createLote3Instance('pelton_powerhouse', { x: 41.2, y: 0, z: 6.0 });
    if (nextPelton) {
      surface.remove(peltonGroup);
      surface.add(nextPelton);
      peltonGroup = nextPelton;
    }
  }
}

beacons.forEach(function (bc) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 8, 6),
    new THREE.MeshBasicMaterial({ color: C(K.orange) }),
  );
  m.position.set(bc.x, bc.y + 0.22, bc.z);
  surface.add(m);
  bc.mesh = m;
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.06, 0.12),
    new THREE.MeshBasicMaterial({ color: C(PAL.light.warmGlow) }),
  );
  bar.position.copy(m.position);
  surface.add(bar);
  bc.bar = bar;
});
