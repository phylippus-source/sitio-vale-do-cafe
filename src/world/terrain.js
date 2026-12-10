/* Terreno 100 × 150 m (1 unidade = 1 m): estratos, córrego, estrada z=0, caminhos e lagoa. */
import * as THREE from 'three';
import { R, rr } from '../core/random.js';
import { Batch } from '../core/Batch.js';
import { slab } from '../core/geometry.js';
import { FLOOR, LOT, STREAM, BUNKER, ROAD } from '../config/dimensions.js';
import { K, PAL } from '../config/palette.js';
import { STRATA } from '../data/terrain.js';
import { BLOCK, BCIRC } from '../data/collision.js';
import { surface } from './scene.js';

/* ================= TERRENO 100 × 150 m (1 unidade = 1 m) ================= */
export const surfaceBatch = new Batch(),
  waterBatch = new Batch(),
  pondBatch = new Batch();

function strata(x1, z1, x2, z2, top) {
  STRATA.forEach(function (b) {
    const t = Math.min(b[1], top);
    if (t > b[0] + 0.01) slab(surfaceBatch, x1, z1, x2, z2, b[0], t - b[0], b[2]);
  });
}
function land(x1, z1, x2, z2) {
  strata(x1, z1, x2, z2, -0.4);
  slab(surfaceBatch, x1, z1, x2, z2, -0.4, 0.4, K.grass);
}
land(LOT.x1, LOT.z1, BUNKER.x1, LOT.z2);
land(BUNKER.x2, LOT.z1, STREAM.x1, LOT.z2);
land(BUNKER.x1, BUNKER.z2, BUNKER.x2, LOT.z2);
land(BUNKER.x1, LOT.z1, BUNKER.x2, BUNKER.z1);
land(STREAM.x2, LOT.z1, LOT.x2, LOT.z2);
strata(BUNKER.x1, BUNKER.z1, BUNKER.x2, BUNKER.z2, FLOOR); /* rocha sob o fosso */
strata(STREAM.x1, LOT.z1, STREAM.x2, LOT.z2, -1.4); /* leito do córrego */
slab(waterBatch, STREAM.x1, LOT.z1, STREAM.x2, LOT.z2, -1.4, 0.85, K.white);

/* linhas de estrato desenhadas e pedras nas faces do corte */
(function () {
  const ln = PAL.wood.darkWalnut;
  const ys = [-8, -5, -2.4, -0.4];
  function stripX(x1, x2, z, y) {
    surfaceBatch.addBox(x2 - x1, 0.16, 0.07, ln, (x1 + x2) / 2, y - 0.08, z);
  }
  function stripZ(z1, z2, x, y) {
    surfaceBatch.addBox(0.07, 0.16, z2 - z1, ln, x, y - 0.08, (z1 + z2) / 2);
  }
  ys.forEach(function (y) {
    stripX(-50, 50, 75.04, y);
    stripZ(-75, 75, -50.04, y);
    stripZ(-75, 75, 50.04, y);
  });
  for (let k = 0; k < 46; k++) {
    const u = R();
    const col = [K.stoneL, K.stone, K.woodL, K.steelD][k % 4];
    const y = rr(-9.6, -0.9);
    if (u < 0.34) {
      surfaceBatch.addSphere(1, col, rr(-49, 49), y, 75.0, rr(0.45, 1.1), rr(0.3, 0.7), 0.18);
    } else if (u < 0.6) {
      surfaceBatch.addSphere(1, col, -50.0, y, rr(-74, 74), 0.18, rr(0.3, 0.7), rr(0.45, 1.1));
    } else if (u < 0.8) {
      surfaceBatch.addSphere(1, col, 50.0, y, rr(-74, 74), 0.18, rr(0.3, 0.7), rr(0.45, 1.1));
    } else {
      surfaceBatch.addSphere(1, col, rr(-49, 49), y, 75.0, rr(0.45, 1.1), rr(0.3, 0.7), 0.18);
    }
  }
})();

export function inLand(x, z) {
  return (x >= -50 && x <= 43 && z >= -75 && z <= 75) || (x >= 48 && x <= 50);
}
const gpl = [];
for (let gp = 0; gp < 150; gp++) {
  const gpx = rr(-48, 42);
  const gpz = rr(-73, 73);
  const gpr = rr(1.6, 4.4);
  if (gpx > 16 && gpx < 40 && gpz > 15 && gpz < 43) continue; /* jazida */
  if (gpl.some((q) => Math.hypot(q[0] - gpx, q[1] - gpz) < q[2] + gpr + 0.1)) continue;
  gpl.push([gpx, gpz, gpr]);
  if (
    !inLand(gpx, gpz) ||
    !inLand(gpx + gpr, gpz + gpr) ||
    !inLand(gpx - gpr, gpz - gpr) ||
    !inLand(gpx + gpr, gpz - gpr) ||
    !inLand(gpx - gpr, gpz + gpr)
  )
    continue;
  surfaceBatch.addCylinder(gpr, 0.03, [K.grass2, K.grass3][gp % 2], gpx, 0, gpz, 7);
}

/* retângulos de uso do solo: nada de árvore ou capim por cima */
export function free(x, z, pad) {
  pad = pad || 0;
  if (!inLand(x, z) || x > 43) return false;
  for (let i = 0; i < BLOCK.length; i++) {
    const b = BLOCK[i];
    if (x > b[0] - pad && x < b[2] + pad && z > b[1] - pad && z < b[3] + pad) return false;
  }
  for (let i = 0; i < BCIRC.length; i++) {
    const c = BCIRC[i];
    if (Math.hypot(x - c[0], z - c[1]) < c[2] + pad) return false;
  }
  return true;
}

/* caminhos de terra (alinhados aos vãos de plan/site.json, sem sobreposição) */
function path(x1, z1, x2, z2) {
  surfaceBatch.addBox(x2 - x1, 0.06, z2 - z1, K.dirt, (x1 + x2) / 2, 0, (z1 + z2) / 2);
}
path(-17, 14.5, -12, 69.5); /* vão central N-S entre Q1/Q3 e Q2/Q4 */
path(-47, 39.5, -17, 44.5); /* vão L-O entre Q1 e Q3 */
path(-12, 39.5, 18, 44.5); /* vão L-O entre Q2 e Q4 */
path(-17, 2.5, -12, 14.5); /* acesso da estrada às quadras */
path(3, 2.5, 38, 4.5); /* pátio frontal do galpão e engenho */
path(18, 14.5, 38, 16.5); /* acesso do engenho à jazida */
path(-17, -4.5, -12, -2.5); /* acesso da estrada ao núcleo Sisteminha */
path(-42, -9.5, -39, -2.5); /* acesso da estrada à zona de animais */
path(-33, -18, -30, -14); /* passagem animais → núcleo Sisteminha */

/* ---------- estrada de cascalho (plan/site.json: x -50..43, z -2,5..2,5) ---------- */
const GRV = PAL.light.cream;
const RUT = K.stone;
const roadW = ROAD.x2 - ROAD.x1;
const roadCX = (ROAD.x1 + ROAD.x2) / 2;
const roadCZ = (ROAD.z1 + ROAD.z2) / 2;
surfaceBatch.addBox(roadW, 0.1, ROAD.z2 - ROAD.z1, GRV, roadCX, 0, roadCZ);
surfaceBatch.addBox(roadW, 0.11, 0.55, RUT, roadCX, 0, roadCZ - 1.0);
surfaceBatch.addBox(roadW, 0.11, 0.55, RUT, roadCX, 0, roadCZ + 1.0);
for (let rd = 0; rd < 54; rd++) {
  const rdx = -47 + rd * 1.65;
  const rdz = rd % 2 ? ROAD.z1 - 0.25 : ROAD.z2 + 0.25;
  if (rdz < 0 && rdx > 14 && rdx < 23) continue; /* escadaria da Casa Grande */
  if (rdz > 0 && rdx > 2.5 && rdx < 38.5) continue; /* galpão e engenho */
  if (rdz > 0 && rdx > -17.5 && rdx < -11.5) continue; /* acesso às quadras */
  surfaceBatch.addSphere(
    1,
    K.rock,
    rdx + rr(-0.25, 0.25),
    0.1,
    rdz + rr(-0.12, 0.12),
    rr(0.24, 0.42),
    rr(0.18, 0.28),
    rr(0.24, 0.42),
  );
}

/* porteira de pedra e madeira na entrada leste (x = -49,1 · z = 0) */
const GX0 = -49.1;
const GZ1 = roadCZ - 3.4;
const GZ2 = roadCZ + 3.4;
[GZ1, GZ2].forEach(function (gz) {
  surfaceBatch.addBox(1.0, 3.6, 1.0, K.stone, GX0, 0, gz);
  surfaceBatch.addBox(1.3, 0.28, 1.3, K.stoneD, GX0, 3.6, gz);
  surfaceBatch.addBox(0.8, 0.2, 0.8, K.stoneL, GX0, 3.88, gz);
  for (let gst = 0; gst < 4; gst++)
    surfaceBatch.addBox(1.02, 0.04, 1.02, K.stoneD, GX0, 0.7 + gst * 0.8, gz);
});
surfaceBatch.addBox(0.34, 0.34, GZ2 - GZ1 + 1.0, K.woodD, GX0, 3.9, roadCZ);
surfaceBatch.addBeam([GX0, 3.9, GZ1 + 0.4], [GX0, 3.4, GZ1 + 0.4], 0.03, K.steelD, 4);
surfaceBatch.addBeam([GX0, 3.9, GZ2 - 0.4], [GX0, 3.4, GZ2 - 0.4], 0.03, K.steelD, 4);
surfaceBatch.addBox(0.18, 0.9, 5.2, K.woodL, GX0, 2.5, roadCZ);
[GZ1 + 0.2, GZ2 - 0.2].forEach(function (zz) {
  surfaceBatch.addBox(3.4, 0.14, 0.1, K.wood, GX0 + 1.95, 0.55, zz);
  surfaceBatch.addBox(3.4, 0.14, 0.1, K.wood, GX0 + 1.95, 1.45, zz);
  for (let pk = 0; pk < 6; pk++)
    surfaceBatch.addBox(0.12, 1.6, 0.08, K.woodL, GX0 + 0.7 + pk * 0.6, 0.1, zz);
  surfaceBatch.addBeam([GX0 + 0.55, 0.5, zz], [GX0 + 3.5, 1.5, zz], 0.05, K.woodD, 4);
});
surfaceBatch.addBox(0.2, 3.0, 0.2, K.woodD, -48.1, 0, roadCZ - 5.4);
surfaceBatch.addBox(0.6, 0.4, 0.9, K.red, -48.1, 3.0, roadCZ - 5.4);
surfaceBatch.addBox(0.5, 0.08, 0.7, K.white, -48.1, 3.4, roadCZ - 5.4);
surfaceBatch.addCylinder(0.09, 4.2, K.steelD, -47.9, 0, roadCZ + 5.2, 6);
surfaceBatch.addSphere(1, PAL.light.warmGlow, -47.9, 4.4, roadCZ + 5.2, 0.35, 0.35, 0.35);
surfaceBatch.addBox(0.7, 0.1, 0.7, K.black, -47.9, 4.2, roadCZ + 5.2);
surfaceBatch.addBox(0.7, 1.1, 3.4, K.stone, GX0, 0, roadCZ - 5.3);
surfaceBatch.addBox(0.7, 1.1, 3.4, K.stone, GX0, 0, roadCZ + 5.4);
(function () {
  const cv = document.createElement('canvas');
  cv.width = 1024;
  cv.height = 180;
  const cx = cv.getContext('2d');
  cx.fillStyle = '#f3e3b8';
  cx.fillRect(0, 0, 1024, 180);
  cx.strokeStyle = '#6b4527';
  cx.lineWidth = 10;
  cx.strokeRect(8, 8, 1008, 164);
  cx.fillStyle = '#3d2a17';
  cx.font = 'bold 84px Georgia, serif';
  cx.textAlign = 'center';
  cx.textBaseline = 'middle';
  cx.fillText('SÍTIO VALE DO CAFÉ', 512, 96);
  const tex = new THREE.CanvasTexture(cv);
  tex.encoding = THREE.sRGBEncoding;
  tex.anisotropy = 4;
  const sm = new THREE.MeshBasicMaterial({ map: tex });
  [
    [1, GX0 + 0.1],
    [-1, GX0 - 0.1],
  ].forEach(function (f) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.9), sm);
    m.position.set(f[1], 2.5 + 0.45, roadCZ);
    m.rotation.y = f[0] > 0 ? Math.PI / 2 : -Math.PI / 2;
    surface.add(m);
  });
})();

/* ---------- córrego: pedras, degraus e tomada da roda d'água ---------- */
for (let rk = 0; rk < 90; rk++) {
  const rkz = rr(-74, 74);
  const side = R() < 0.5;
  surfaceBatch.addSphere(
    1,
    K.rock,
    side ? rr(42.2, 43.4) : rr(47.6, 48.6),
    -0.3,
    rkz,
    rr(0.4, 0.9),
    rr(0.25, 0.5),
    rr(0.4, 0.9),
  );
}
[
  [-2, 0.55],
  [1, 0.38],
  [4, 0.2],
].forEach(function (st) {
  waterBatch.addBox(5.0, st[1], 2.4, K.white, 45.5, -0.55, st[0]);
  surfaceBatch.addBox(5.0, 0.07, 2.4, K.white, 45.5, -0.55 + st[1], st[0]);
});

/* ---------- lago de reúso (noroeste livre: x 19..32, z 51..65) ---------- */
export const pondX = 25.5,
  pondZ = 58.0,
  pondR = 5.2;
surfaceBatch.addCylinder(6.2, 0.14, K.sand, pondX, 0, pondZ, 36);
pondBatch.addCylinder(pondR, 0.3, K.white, pondX, 0, pondZ, 36);
for (let pq = 0; pq < 28; pq++) {
  const pa = (pq / 28) * Math.PI * 2 + rr(-0.08, 0.08);
  const pr = rr(5.6, 6.2);
  surfaceBatch.addSphere(
    1,
    K.rock,
    pondX + Math.cos(pa) * pr,
    0.1,
    pondZ + Math.sin(pa) * pr,
    rr(0.45, 0.82),
    rr(0.32, 0.55),
    rr(0.45, 0.82),
  );
}
[
  [-2.6, -1.2, 0.85],
  [2.0, 2.3, 0.75],
  [-1.7, 2.5, 0.65],
  [2.7, -1.8, 0.55],
].forEach(function (l) {
  surfaceBatch.addCylinder(l[2], 0.04, PAL.flora.leafGreen, pondX + l[0], 0.3, pondZ + l[1], 10);
});
surfaceBatch.addSphere(1, K.pink, pondX - 2.6, 0.42, pondZ - 1.2, 0.28, 0.24, 0.28);
