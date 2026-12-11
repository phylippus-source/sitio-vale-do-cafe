/* Engenho 1850 (20 × 10 m, plan/site.json x 18..38, z 4,5..14,5): pedra, PV norte, moenda, forja e oficina. */
import * as THREE from 'three';
import { GX, cylG, coneG } from '../core/geometries.js';
import { Batch } from '../core/Batch.js';
import { BARN_ORIGIN, BARN } from '../config/dimensions.js';
import { K, AZB, TERRA, PAL } from '../config/palette.js';
import { surface, addCollider } from './scene.js';
import { createLote3Instance, hasLote3Glb } from './lote3Loader.js';

/* ================= ENGENHO 1850 · 20 × 10 m ================= */
export const barnG = new THREE.Group();
barnG.position.set(BARN_ORIGIN.x, BARN_ORIGIN.y, BARN_ORIGIN.z);
surface.add(barnG);
export const barnWalls = new THREE.Group(),
  barnRoofG = new THREE.Group();
barnG.add(barnWalls);
barnG.add(barnRoofG);

const BH = 4.8;
const BTH = Math.atan2(3.6, 6.1);
const HX = BARN.hx; /* 10 */
const HZ = BARN.hz; /* 5 */
const { x: BX, z: BZ } = BARN_ORIGIN;

/* colisões do perímetro (portão 5 m em lx -3,5..1,5 e porta 1,4 m em lx 5,3..6,7 na face sul para a estrada) */
addCollider(BX - HX, BZ + HZ - 0.8, BX + HX, BZ + HZ); /* parede norte */
addCollider(BX - HX, BZ - HZ, BX - HX + 0.8, BZ + HZ); /* parede leste */
addCollider(BX + HX - 0.8, BZ - HZ, BX + HX, BZ + HZ); /* parede oeste */
addCollider(BX - HX, BZ - HZ, BX - 3.5, BZ - HZ + 0.8);
addCollider(BX + 1.5, BZ - HZ, BX + 5.3, BZ - HZ + 0.8);
addCollider(BX + 6.7, BZ - HZ, BX + HX, BZ - HZ + 0.8);

const barnWallBatch = new Batch();
const barnRoofBatch = new Batch();
const barnInteriorBatch = new Batch();
const barnUnlitBatch = new Batch();
const glassC = PAL.glass.windowDeep;

/* paredes de pedra com 80 cm (20 × 10 m) */
barnWallBatch.addBox(BARN.w, BH, 0.8, K.stone, 0, 0, 4.6); /* fundo norte */
barnWallBatch.addBox(0.8, BH, BARN.d, K.stone, -9.6, 0, 0); /* lateral leste */
barnWallBatch.addBox(0.8, BH, BARN.d, K.stone, 9.6, 0, 0); /* lateral oeste (eixo da roda) */
barnWallBatch.addBox(6.5, BH, 0.8, K.stone, -6.75, 0, -4.6); /* sul esq. */
barnWallBatch.addBox(3.8, BH, 0.8, K.stone, 3.4, 0, -4.6); /* sul meio */
barnWallBatch.addBox(3.3, BH, 0.8, K.stone, 8.35, 0, -4.6); /* sul dir. */
barnWallBatch.addBox(5.0, 0.8, 0.8, K.stone, -1.0, 4.0, -4.6); /* verga do portão 5 m */
barnWallBatch.addBox(1.4, 1.8, 0.8, K.stone, 6.0, 3.0, -4.6); /* verga da porta 1,4 m */
[1, 2, 3, 4].forEach(function (y) {
  barnWallBatch.addBox(BARN.w, 0.09, 0.05, K.stoneD, 0, y, 5.02);
  barnWallBatch.addBox(0.05, 0.09, BARN.d, K.stoneD, -10.02, y, 0);
  barnWallBatch.addBox(0.05, 0.09, BARN.d, K.stoneD, 10.02, y, 0);
  barnWallBatch.addBox(6.5, 0.09, 0.05, K.stoneD, -6.75, y, -5.02);
  barnWallBatch.addBox(3.8, 0.09, 0.05, K.stoneD, 3.4, y, -5.02);
  barnWallBatch.addBox(3.3, 0.09, 0.05, K.stoneD, 8.35, y, -5.02);
});
for (let i = 0; i < 5; i++)
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].forEach(function (c) {
    barnWallBatch.addBox(
      i % 2 ? 1.1 : 0.8,
      0.96,
      i % 2 ? 0.8 : 1.1,
      K.stoneL,
      c[0] * 9.7,
      i * 0.96,
      c[1] * 4.6,
    );
  });
/* janelas e portas (fachada sul voltada à estrada) */
[
  [-6.75, -5.02],
  [8.4, -5.02],
].forEach(function (p) {
  barnWallBatch.addBox(1.8, 1.7, 0.1, K.ocre, p[0], 1.6, p[1]);
  barnWallBatch.addBox(1.5, 1.4, 0.12, glassC, p[0], 1.75, p[1] - 0.02);
  barnWallBatch.addBox(0.08, 1.4, 0.14, K.woodD, p[0], 1.75, p[1] - 0.03);
});
[-6.5, 0, 6.5].forEach(function (x) {
  barnWallBatch.addBox(1.8, 1.7, 0.1, K.ocre, x, 1.8, 5.02);
  barnWallBatch.addBox(1.5, 1.4, 0.12, glassC, x, 1.95, 5.03);
});
[-10.02, 10.02].forEach(function (x) {
  [-2, 2].forEach(function (z) {
    barnWallBatch.addBox(0.1, 1.7, 1.8, K.ocre, x, 1.8, z);
    barnWallBatch.addBox(0.12, 1.4, 1.5, glassC, x, 1.95, z);
  });
});
barnWallBatch.addBox(0.5, 4.0, 1.1, K.woodD, -3.5, 0, -4.6);
barnWallBatch.addBox(0.5, 4.0, 1.1, K.woodD, 1.5, 0, -4.6);
barnWallBatch.addBox(1.3, 2.9, 0.2, K.wood, 6.0, 0, -4.75);
barnWallBatch.addBox(0.12, 2.9, 0.26, K.woodD, 6.0, 0, -4.78);
barnWallBatch.addBox(1.6, 0.14, 0.3, K.woodD, 6.0, 2.9, -4.76);
barnWallBatch.build(barnWalls);

/* telhado de duas águas + 48 painéis solares na vertente norte (+z, insolação hemisfério sul) */
const ridgeY = BH + 3.6;
const sn = Math.sin(BTH);
const cs = Math.cos(BTH);
const slopeLen = Math.hypot(6.1, 3.6) + 0.3;
[1, -1].forEach(function (sg) {
  const tm = slopeLen / 2 - 0.1;
  barnRoofBatch.addGeometry(
    GX.box,
    K.roof,
    0,
    ridgeY - tm * sn,
    sg * tm * cs,
    [21.6, 0.3, slopeLen],
    [sg * BTH, 0, 0],
  );
  for (let t = 0.6; t < slopeLen - 0.3; t += 0.75) {
    barnRoofBatch.addGeometry(
      GX.box,
      K.roofD,
      0,
      ridgeY - t * sn + 0.18 * cs,
      sg * (t * cs + 0.18 * sn),
      [21.6, 0.05, 0.09],
      [sg * BTH, 0, 0],
    );
  }
});
for (let pr = 0; pr < 3; pr++)
  for (let pc = 0; pc < 16; pc++) {
    const t = 1.5 + pr * 1.95;
    const px = -8.85 + pc * 1.18;
    const d = 0.26;
    barnRoofBatch.addGeometry(
      GX.box,
      K.steel,
      px,
      ridgeY - t * sn + d * cs,
      t * cs + d * sn,
      [1.1, 0.08, 1.82],
      [BTH, 0, 0],
    );
    barnRoofBatch.addGeometry(
      GX.box,
      [AZB, PAL.glass.windowDeep][(pr + pc) % 2],
      px,
      ridgeY - t * sn + (d + 0.06) * cs,
      t * cs + (d + 0.06) * sn,
      [1.02, 0.06, 1.7],
      [BTH, 0, 0],
    );
  }
barnRoofBatch.addBox(22.0, 0.3, 0.55, K.roofD, 0, ridgeY - 0.02, 0);
const tri = new THREE.Shape();
tri.moveTo(-5.4, 0);
tri.lineTo(5.4, 0);
tri.lineTo(0, 3.35);
const gg = new THREE.ExtrudeGeometry(tri, { depth: 0.8, bevelEnabled: false });
gg.translate(0, 0, -0.4);
gg.rotateY(Math.PI / 2);
barnRoofBatch.addGeometry(gg, K.stone, -9.6, BH, 0);
barnRoofBatch.addGeometry(gg, K.stone, 9.6, BH, 0);
barnRoofBatch.addBox(1.4, 5.2, 1.4, K.stone, 6.4, BH - 0.2, 2.5);
barnRoofBatch.addBox(1.8, 0.3, 1.8, K.stoneD, 6.4, BH + 5.0, 2.5);
barnRoofBatch.build(barnRoofG);

/* interior (19,2 × 9,2 m): engenho de 1850 à leste, oficina moderna à oeste */
barnInteriorBatch.addBox(19.4, 0.16, 9.2, K.stoneL, 0, 0, 0);
barnInteriorBatch.addBeam([-9.2, 2.0, 3.2], [10.4, 2.0, 3.2], 0.14, K.steel, 8);
[-8.2, -4.1, 0, 4.1, 8.2].forEach(function (x) {
  barnInteriorBatch.addBox(0.5, 0.4, 0.5, K.ocre, x, 1.8, 3.2);
  barnInteriorBatch.addBox(0.36, 1.8, 0.36, K.woodD, x, 0.16, 3.7);
});
[-7.4, -3.6, 1.6, 5.4].forEach(function (x) {
  barnInteriorBatch.addGeometry(
    cylG(1, 16),
    K.woodL,
    x,
    2.0,
    3.2,
    [0.9, 0.34, 0.9],
    [0, 0, Math.PI / 2],
  );
});
[
  [-7.4, -7.6, 1.6],
  [-3.6, -4.4, 1.8],
  [1.6, -1.2, 1.8],
  [5.4, 3.6, 3.2],
].forEach(function (m) {
  barnInteriorBatch.addBeam([m[0], 1.7, 3.2], [m[1], 0.9, m[2]], 0.05, K.black, 4);
});
/* serra de fita */
barnInteriorBatch.addBox(0.5, 3.4, 1.3, K.steelD, -7.8, 0.16, 1.6);
barnInteriorBatch.addGeometry(
  cylG(1, 16),
  K.steel,
  -7.8,
  3.0,
  1.6,
  [0.9, 0.18, 0.9],
  [Math.PI / 2, 0, 0],
);
barnInteriorBatch.addGeometry(
  cylG(1, 16),
  K.steel,
  -7.8,
  0.8,
  1.6,
  [0.9, 0.18, 0.9],
  [Math.PI / 2, 0, 0],
);
barnInteriorBatch.addBox(0.05, 2.2, 0.1, K.black, -7.2, 0.8, 1.6);
barnInteriorBatch.addBox(2.8, 0.16, 2.1, K.woodL, -7.8, 1.1, 0.6);
barnInteriorBatch.addGeometry(
  cylG(1, 8),
  K.woodD,
  -7.8,
  1.55,
  0.6,
  [0.38, 2.2, 0.38],
  [0, 0, Math.PI / 2],
);
/* moenda de pedra de 80 cm */
barnInteriorBatch.addBox(2.1, 0.8, 2.1, K.woodD, -4.0, 0.16, 1.9);
barnInteriorBatch.addCylinder(0.8, 0.3, K.concD, -4.0, 0.96, 1.9, 18);
barnInteriorBatch.addCylinder(0.72, 0.3, K.stone, -4.0, 1.26, 1.9, 18);
barnInteriorBatch.addGeometry(
  coneG(4),
  K.wood,
  -4.0,
  2.1,
  1.9,
  [0.8, 1.0, 0.8],
  [Math.PI, Math.PI / 4, 0],
);
for (let i = 0; i < 4; i++)
  barnInteriorBatch.addBox(0.5, 0.6, 0.4, [K.sand, K.woodL][i % 2], -2.6 + i * 0.55, 0.16, 0.6);
/* engenho de cana de 3 rolos (300 L/h) */
barnInteriorBatch.addBox(2.3, 0.35, 1.8, K.woodD, -1.2, 0.16, 2.0);
[
  [-1.2, 1.4],
  [-0.4, 2.4],
  [-2.0, 2.4],
].forEach(function (p) {
  barnInteriorBatch.addCylinder(0.3, 1.5, K.ocre, p[0], 0.5, p[1], 12);
  barnInteriorBatch.addCylinder(0.42, 0.12, K.steel, p[0], 2.0, p[1], 10);
});
barnInteriorBatch.addBeam([-3.0, 0.5, 0.4], [-0.4, 1.1, 0.9], 0.1, K.grass, 5);
barnInteriorBatch.addBeam([-3.0, 0.7, 0.2], [-0.4, 1.3, 0.7], 0.1, K.grass2, 5);
barnInteriorBatch.addBeam([-3.0, 0.9, 0.6], [-0.4, 1.0, 1.1], 0.1, K.grass3, 5);
/* bomba de pistão duplo */
[-8.4, -7.6].forEach(function (x) {
  barnInteriorBatch.addCylinder(0.36, 1.3, K.red, x, 0.16, -2.5, 10);
  barnInteriorBatch.addCylinder(0.07, 1.1, K.steel, x, 1.4, -2.5, 6);
});
barnInteriorBatch.addBox(1.4, 0.14, 0.14, K.steel, -8.0, 2.5, -2.5);
/* forja de ferreiro com bigorna e fole */
barnInteriorBatch.addBox(2.3, 1.3, 1.8, TERRA, -5.2, 0.16, -2.8);
barnInteriorBatch.addCone(1.1, 1.5, K.steelD, -5.2, 1.46, -2.8, 4);
barnInteriorBatch.addCylinder(0.22, 2.0, K.steelD, -5.2, 2.96, -2.8, 8);
barnUnlitBatch.addBox(1.6, 0.12, 1.0, K.orange, -5.2, 1.48, -2.8);
barnInteriorBatch.addCylinder(0.38, 0.8, K.woodD, -3.3, 0.16, -2.7, 8);
barnInteriorBatch.addBox(0.9, 0.28, 0.4, K.black, -3.3, 0.96, -2.7);
barnInteriorBatch.addBox(0.3, 0.2, 0.3, K.black, -2.8, 1.1, -2.7);
barnInteriorBatch.addBox(1.0, 0.7, 0.9, PAL.wood.oak, -6.6, 0.16, -1.7);
/* elevador oculto (3 × 5 m, 4,5 t) sob o portão sul */
barnInteriorBatch.addBox(3.0, 0.1, 4.8, K.yellow, -1.0, 0.17, -2.1);
for (let i = 0; i < 6; i++)
  barnInteriorBatch.addBox(3.0, 0.03, 0.36, K.black, -1.0, 0.275, -4.1 + i * 0.85);
/* oficina moderna: torno Nardini, fresadora, solda, prensa de 30 t, bancada */
barnInteriorBatch.addBox(2.8, 0.9, 1.0, K.steelD, 3.6, 0.16, 3.2);
barnInteriorBatch.addBox(3.0, 0.5, 0.9, AZB, 3.6, 1.06, 3.2);
barnInteriorBatch.addBox(0.8, 0.9, 0.9, PAL.glass.windowDeep, 2.5, 1.56, 3.2);
barnInteriorBatch.addCylinder(0.3, 0.5, K.steel, 2.2, 1.8, 3.2, 10, 0.3, [0, 0, Math.PI / 2]);
barnInteriorBatch.addBox(0.5, 0.6, 0.5, K.steel, 5.0, 1.56, 3.2);
barnInteriorBatch.addBox(1.2, 0.4, 1.2, K.green, 6.4, 0.16, 3.2);
barnInteriorBatch.addBox(0.5, 2.4, 0.5, K.green, 6.4, 0.56, 3.6);
barnInteriorBatch.addBox(0.9, 0.6, 1.2, K.green, 6.4, 2.8, 3.1);
barnInteriorBatch.addBox(1.5, 0.2, 1.0, K.steel, 6.4, 1.5, 2.9);
barnInteriorBatch.addBox(2.3, 0.18, 1.3, K.steelD, 7.2, 1.0, 0.6);
[
  [-1, -0.5],
  [1, -0.5],
  [-1, 0.5],
  [1, 0.5],
].forEach(function (l) {
  barnInteriorBatch.addBox(0.16, 0.9, 0.16, K.steelD, 7.2 + l[0], 0.16, 0.6 + l[1]);
});
barnInteriorBatch.addBox(0.9, 1.0, 0.9, K.red, 8.6, 0.16, -0.6);
barnInteriorBatch.addBeam([8.2, 1.0, -0.4], [7.2, 1.4, 0.6], 0.05, K.black, 4);
[
  [6.8, 1.3, 0.6, 0.16, K.white],
  [7.1, 1.45, 0.5, 0.12, K.glass],
  [6.5, 1.35, 0.8, 0.1, PAL.light.warmGlow],
  [7.2, 1.5, 0.7, 0.1, K.white],
  [6.9, 1.55, 0.9, 0.08, PAL.neon.yellow],
].forEach(function (s) {
  barnUnlitBatch.addGeometry(GX.ico0, s[4], s[0], s[1], s[2], s[3]);
});
[4.0, 5.6].forEach(function (x) {
  barnInteriorBatch.addBox(0.28, 2.8, 0.28, K.red, x, 0.16, -1.4);
});
barnInteriorBatch.addBox(2.0, 0.4, 0.4, K.red, 4.8, 2.6, -1.4);
barnInteriorBatch.addCylinder(0.22, 1.0, K.steel, 4.8, 1.6, -1.4, 8);
barnInteriorBatch.addBox(1.6, 0.2, 0.7, K.red, 4.8, 0.16, -1.4);
barnInteriorBatch.addBox(2.4, 0.14, 1.2, K.woodL, 6.6, 1.1, -3.5);
[
  [-1.0, -0.45],
  [1.0, -0.45],
  [-1.0, 0.45],
  [1.0, 0.45],
].forEach(function (l) {
  barnInteriorBatch.addBox(0.12, 0.95, 0.12, K.woodD, 6.6 + l[0], 0.16, -3.5 + l[1]);
});
barnInteriorBatch.addBox(0.8, 0.5, 0.1, K.black, 6.0, 1.24, -3.1);
barnUnlitBatch.addBox(0.7, 0.4, 0.02, PAL.neon.mint, 6.0, 1.3, -3.16);
barnInteriorBatch.addBox(0.4, 0.04, 0.3, K.green, 6.8, 1.24, -3.6);
barnInteriorBatch.addBox(0.3, 0.04, 0.25, K.green, 7.3, 1.24, -3.3);
barnInteriorBatch.addBox(0.9, 0.5, 0.6, K.red, 8.6, 0.16, 3.7);
barnInteriorBatch.addBox(0.9, 0.5, 0.6, K.red, 8.6, 0.66, 3.7);
barnInteriorBatch.addBox(0.9, 0.5, 0.6, K.red, 7.6, 0.16, 3.7);
barnInteriorBatch.addBox(0.9, 0.5, 0.6, K.red, 8.6, 0.16, -2.9);
barnInteriorBatch.addBox(0.9, 0.5, 0.6, K.red, 8.6, 0.66, -2.9);
barnInteriorBatch.addBox(0.5, 0.12, 0.12, K.steel, 8.6, 1.2, -2.9);
const barnInteriorG = new THREE.Group();
barnG.add(barnInteriorG);
barnInteriorBatch.build(barnInteriorG);
const barnUnlitG = new THREE.Group();
barnG.add(barnUnlitG);
barnUnlitBatch.build(barnUnlitG, { unlit: true, outline: false });

export const engenhoAnimParts = {
  active: false,
  parts: {},
  forgeFlames: [],
  forgeSmoke: [],
};

function recenterMeshPivot(mesh) {
  mesh.geometry = mesh.geometry.clone();
  mesh.geometry.computeBoundingBox();
  const c = mesh.geometry.boundingBox.getCenter(new THREE.Vector3());
  mesh.geometry.translate(-c.x, -c.y, -c.z);
  mesh.position.copy(c);
  mesh.userData.basePos = c.clone();
  mesh.children.forEach(function (ch) {
    if (ch.isMesh && ch.geometry) {
      ch.geometry = ch.geometry.clone();
      ch.geometry.translate(-c.x, -c.y, -c.z);
    }
  });
}

function buildForgeFx(parent) {
  engenhoAnimParts.forgeFlames.length = 0;
  engenhoAnimParts.forgeSmoke.length = 0;
  const flameGeo = new THREE.IcosahedronGeometry(0.12, 0);
  const flameMats = [
    new THREE.MeshBasicMaterial({ color: K.orange }),
    new THREE.MeshBasicMaterial({ color: PAL.neon.yellow }),
  ];
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(flameGeo, flameMats[i % 2]);
    const bx = -5.3 + (i - 1.5) * 0.14;
    const by = 1.24;
    const bz = -3.25 + (i % 2 ? 0.08 : -0.06);
    f.position.set(bx, by, bz);
    f.userData.basePos = new THREE.Vector3(bx, by, bz);
    parent.add(f);
    engenhoAnimParts.forgeFlames.push(f);
  }
  const smokeGeo = new THREE.IcosahedronGeometry(0.18, 0);
  const smokeMat = new THREE.MeshBasicMaterial({
    color: K.stoneL,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  for (let i = 0; i < 4; i++) {
    const sm = new THREE.Mesh(smokeGeo, smokeMat);
    sm.position.set(-5.3, 4.75, -3.35);
    sm.userData.basePos = new THREE.Vector3(-5.3, 4.75, -3.35);
    parent.add(sm);
    engenhoAnimParts.forgeSmoke.push(sm);
  }
}

export function upgradeEngenhoGlb() {
  if (hasLote3Glb('engenho_walls')) {
    const wallsGlb = createLote3Instance('engenho_walls', { x: 0, y: 0, z: 0 });
    if (wallsGlb) {
      barnWalls.clear();
      barnWalls.add(wallsGlb);
    }
  }

  if (hasLote3Glb('engenho_roof_solar')) {
    const roofGlb = createLote3Instance('engenho_roof_solar', { x: 0, y: 4.442, z: 0 });
    if (roofGlb) {
      barnRoofG.clear();
      barnRoofG.add(roofGlb);
    }
  }

  if (hasLote3Glb('engenho_unlit')) {
    const unlitGlb = createLote3Instance(
      'engenho_unlit',
      { x: 0, y: 1.14, z: 0 },
      { outline: false },
    );
    if (unlitGlb) {
      unlitGlb.traverse((child) => {
        if (child.isMesh && !child.name.endsWith('_hull')) {
          child.castShadow = false;
          child.receiveShadow = false;
        }
      });
      barnUnlitG.clear();
      barnUnlitG.add(unlitGlb);
    }
  }

  if (hasLote3Glb('engenho_interior_static') && hasLote3Glb('engenho_interior_moving')) {
    const staticGlb = createLote3Instance('engenho_interior_static', { x: 0, y: 0, z: 0 });
    const movingGlb = createLote3Instance('engenho_interior_moving', { x: 0, y: 0, z: 0 });
    if (staticGlb && movingGlb) {
      engenhoAnimParts.parts = {};
      movingGlb.children.forEach(function (child) {
        if (child.isMesh && !child.name.endsWith('_hull')) {
          recenterMeshPivot(child);
          engenhoAnimParts.parts[child.name] = child;
        }
      });
      barnInteriorG.clear();
      barnInteriorG.add(staticGlb);
      barnInteriorG.add(movingGlb);
      buildForgeFx(barnInteriorG);
      engenhoAnimParts.active = true;
    }
  }
}
