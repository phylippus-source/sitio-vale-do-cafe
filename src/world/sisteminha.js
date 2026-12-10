/* Núcleo Sisteminha (30×25), animais/biodigestor (15×15), estufa (20×7,5), quadras (65×55) e jazida (20×25). */
import * as THREE from 'three';
import { R, rr } from '../core/random.js';
import { GX, coneG } from '../core/geometries.js';
import { Batch } from '../core/Batch.js';
import { gradTex } from '../core/materials.js';
import { FLOOR } from '../config/dimensions.js';
import { K, CW, TERRA, PAL } from '../config/palette.js';
import { PLOTS } from '../data/crops.js';
import { TANKS } from '../data/sisteminha.js';
import { surfaceBatch, pondBatch } from './terrain.js';
import { surface } from './scene.js';
import { createLote3Instance, hasLote3Glb } from './lote3Loader.js';

/* ================= NÚCLEO SISTEMINHA EMBRAPA (x -30..0, z -29,5..-4,5) ================= */
function sisTank(t) {
  const x = t.x;
  const z = t.z;
  surfaceBatch.addCylinder(4.3, 0.06, K.conc, x, 0, z, 32);
  for (let a = 0; a < 18; a++) {
    const th = (a / 18) * Math.PI * 2;
    surfaceBatch.addGeometry(
      GX.box,
      K.conc,
      x + Math.cos(th) * 2.32,
      0.45,
      z + Math.sin(th) * 2.32,
      [0.88, 0.9, 0.22],
      [0, -th - Math.PI / 2, 0],
    );
  }
  surfaceBatch.addCylinder(2.46, 0.1, K.concD, x, 0.9, z, 24, 2.46);
  pondBatch.addCylinder(2.2, 0.8, K.white, x, 0, z, 24);
  surfaceBatch.addCylinder(0.09, 0.9, K.black, x + 0.4, 0.8, z, 6);
  surfaceBatch.addBox(0.5, 0.05, 0.5, K.steelD, x + 0.4, 1.7, z);
  surfaceBatch.addCylinder(0.34, 0.75, K.blue, x + 3.1, 0.06, z + 0.7, 10, 0.3);
  surfaceBatch.addSphere(1, K.white, x + 3.1, 0.88, z + 0.7, 0.26, 0.14, 0.26);
  surfaceBatch.addCylinder(0.42, 0.9, PAL.light.cream, x + 3.1, 0.06, z - 0.8, 10, 0.38);
  surfaceBatch.addCylinder(0.45, 0.08, K.steel, x + 3.1, 0.96, z - 0.8, 10);
  surfaceBatch.addBeam([x + 2.3, 0.85, z - 0.3], [x + 3.1, 0.8, z - 0.8], 0.06, K.black, 5);
  surfaceBatch.addBeam([x + 3.1, 0.4, z - 0.8], [x + 3.1, 0.4, z + 0.7], 0.06, K.black, 5);
  surfaceBatch.addBox(0.5, 0.35, 0.4, K.black, x + 2.5, 0.06, z + 1.9);
  surfaceBatch.addBeam([x + 3.1, 0.12, z - 1.2], [x + 3.1, 0.12, z - 3.6], 0.05, K.soil, 5);
}
TANKS.forEach(sisTank);

/* quadro de energia, bomba e adutoras do núcleo Sisteminha */
surfaceBatch.addBox(1.0, 1.9, 0.5, K.concD, -14.2, 0, -5.6);
surfaceBatch.addBox(0.7, 0.5, 0.1, K.yellow, -14.2, 1.1, -5.3);
surfaceBatch.addCylinder(0.1, 3.4, K.woodD, -15.6, 0, -5.6, 6);
surfaceBatch.addBeam([-9.5, 0.14, -15.5], [-9.5, 0.14, -18.5], 0.09, K.blue, 5);
surfaceBatch.addBeam([-19, 0.14, -15.5], [-19, 0.14, -18.5], 0.09, K.blue, 5);

/* horta (5 canteiros irrigados por gotejo · x -28,5..-5,5, z -28..-20) */
surfaceBatch.addBox(23, 0.1, 0.14, K.blue, -17, 0.1, -18.5);
for (let hb = 0; hb < 5; hb++) {
  const hbz = -20.2 - hb * 1.9;
  const hcr = [PAL.flora.cropGreenC, PAL.flora.leafGreen, K.red, PAL.neon.violet, PAL.neon.yellow][
    hb
  ];
  surfaceBatch.addBox(23, 0.38, 1.25, K.soilD, -17, 0, hbz);
  for (let hj = 0; hj < 16; hj++) {
    const hjx = -27.5 + hj * 1.4;
    if (hb === 0)
      surfaceBatch.addSphere(
        1,
        [K.grass3, PAL.flora.cropGreenC][hj % 2],
        hjx,
        0.6,
        hbz,
        0.34,
        0.26,
        0.34,
      );
    else if (hb === 1)
      surfaceBatch.addSphere(
        1,
        [PAL.flora.leafGreen, PAL.flora.sage][hj % 2],
        hjx,
        0.7,
        hbz,
        0.42,
        0.34,
        0.42,
      );
    else if (hb === 2) {
      surfaceBatch.addCylinder(0.03, 1.0, K.woodD, hjx, 0.38, hbz, 4);
      surfaceBatch.addSphere(1, hcr, hjx, 1.1, hbz, 0.2, 0.2, 0.2);
      surfaceBatch.addSphere(1, PAL.flora.leafGreen, hjx, 0.9, hbz, 0.3, 0.25, 0.3);
    } else if (hb === 3)
      surfaceBatch.addBox(
        0.34,
        0.5,
        0.34,
        [PAL.flora.purple, PAL.neon.violet][hj % 2],
        hjx,
        0.38,
        hbz,
      );
    else {
      surfaceBatch.addCone(0.16, 0.7 + (hj % 3) * 0.1, K.grass, hjx, 0.38, hbz, 4);
      surfaceBatch.addSphere(1, hcr, hjx, 1.0, hbz, 0.12, 0.12, 0.12);
    }
  }
}
surfaceBatch.addBox(0.2, 1.4, 0.2, K.woodD, -29.2, 0, -19.2);
surfaceBatch.addBox(1.8, 0.75, 0.1, K.sand, -29.2, 1.4, -19.2);

/* composteira (3 baias) e minhocário (8 canteiros) na faixa oeste do núcleo (x -4,8..-0,6) */
for (let cb3 = 0; cb3 < 3; cb3++) {
  const cbz = -12.6 + cb3 * 2.5;
  surfaceBatch.addBox(0.14, 1.3, 2.2, K.woodL, -4.1, 0, cbz);
  surfaceBatch.addBox(0.14, 1.3, 2.2, K.woodL, -1.9, 0, cbz);
  surfaceBatch.addBox(2.2, 1.3, 0.14, K.woodL, -3.0, 0, cbz - 1.0);
  for (let cp = 0; cp < 4; cp++)
    surfaceBatch.addBox(2.2, 0.08, 0.14, K.woodD, -3.0, 0.2 + cp * 0.3, cbz + 1.05);
  surfaceBatch.addSphere(
    1,
    [K.soilD, K.woodD, PAL.wood.darkWalnut][cb3],
    -3.0,
    0.55 + cb3 * 0.15,
    cbz,
    0.85,
    0.5 + cb3 * 0.14,
    0.85,
    1,
  );
}
for (let mc = 0; mc < 8; mc++) {
  const mcx = -4.2 + (mc % 2) * 2.0;
  const mcz = -27.2 + ((mc / 2) | 0) * 2.8;
  surfaceBatch.addBox(1.5, 0.7, 2.3, TERRA, mcx, 0, mcz);
  surfaceBatch.addBox(1.3, 0.08, 2.1, PAL.wood.darkWalnut, mcx, 0.7, mcz);
  for (let mw = 0; mw < 3; mw++)
    surfaceBatch.addBox(
      0.5,
      0.06,
      0.06,
      PAL.animal.pigPink,
      mcx - 0.3 + mw * 0.3,
      0.78,
      mcz - 0.5 + mw * 0.5,
    );
}

/* galinheiro 5×5 + piquete de poedeiras (faixa leste do núcleo: x -29,5..-23,8, z -17,5..-5,2) */
const hen = { x1: -29.5, x2: -23.8, z1: -17.5, z2: -5.2 };
[hen.z1, hen.z2].forEach(function (zz) {
  [0.5, 1.1].forEach(function (h) {
    surfaceBatch.addBox(hen.x2 - hen.x1 + 0.2, 0.1, 0.1, K.wood, (hen.x1 + hen.x2) / 2, h, zz);
  });
});
[hen.x1, hen.x2].forEach(function (xx) {
  [0.5, 1.1].forEach(function (h) {
    surfaceBatch.addBox(0.1, 0.1, hen.z2 - hen.z1, K.wood, xx, h, (hen.z1 + hen.z2) / 2);
  });
});
for (let fx = 0; fx <= 3; fx++) {
  [hen.z1, hen.z2].forEach(function (zz) {
    surfaceBatch.addBox(0.16, 1.4, 0.16, K.woodD, hen.x1 + (fx * (hen.x2 - hen.x1)) / 3, 0, zz);
  });
}
for (let fz = 1; fz < 6; fz++) {
  [hen.x1, hen.x2].forEach(function (xx) {
    surfaceBatch.addBox(0.16, 1.4, 0.16, K.woodD, xx, 0, hen.z1 + (fz * (hen.z2 - hen.z1)) / 6);
  });
}
surfaceBatch.addBox(3.8, 2.0, 2.8, K.woodL, -27.2, 0, -7.2);
surfaceBatch.addGeometry(GX.box, K.roofD, -27.2, 2.35, -7.2, [4.4, 0.2, 3.4]);
surfaceBatch.addBox(0.9, 1.3, 0.1, K.woodD, -27.2, 0, -8.65);
surfaceBatch.addBeam([-25.2, 0.1, -9.0], [-26.2, 1.3, -8.65], 0.08, K.wood, 4);
for (let nb = 0; nb < 4; nb++)
  surfaceBatch.addBox(0.65, 0.5, 0.55, K.ocre, -28.6 + nb * 0.85, 0.9, -5.9);
surfaceBatch.addBox(1.5, 0.4, 0.5, K.water, -25.4, 0, -13.6);
surfaceBatch.addCylinder(0.28, 0.6, K.steel, -28.2, 0, -13.6, 8);
/* trator de frangos e caixa de mosca-soldado dentro do núcleo */
surfaceBatch.addBox(4.2, 0.08, 1.8, K.woodL, -26.7, 0.1, -15.8);
surfaceBatch.addGeometry(GX.arc, K.white, -28.3, 0.1, -15.8, [0.9, 0.85, 0.9], [0, 0, 0]);
surfaceBatch.addGeometry(GX.arc, K.white, -25.1, 0.1, -15.8, [0.9, 0.85, 0.9], [0, 0, 0]);
surfaceBatch.addBox(4.2, 0.06, 0.06, K.white, -26.7, 0.95, -15.8);
surfaceBatch.addBox(2.8, 1.9, 2.2, K.cal, -2.5, 0, -16.8);
surfaceBatch.addBox(3.1, 0.22, 2.5, K.roofD, -2.5, 1.9, -16.8);
for (let tr = 0; tr < 3; tr++)
  surfaceBatch.addBox(
    2.0,
    0.08,
    0.65,
    [K.grass3, K.grass, PAL.flora.sage][tr],
    -2.5,
    0.55 + tr * 0.45,
    -16.8,
  );

/* ================= ESTUFA ARQUEADA 20 × 7,5 m (plan/site.json: x -33..-13, z 4,5..12,0) ================= */
const gh = { x: -23, z: 8.25, len: 20, w: 7.5 };
for (let gr = 0; gr <= 10; gr++)
  surfaceBatch.addGeometry(
    GX.arc,
    K.white,
    gh.x - 10 + gr * 2.0,
    0,
    gh.z,
    [3.75, 3.3, 3.75],
    [0, Math.PI / 2, 0],
  );
surfaceBatch.addBox(gh.len, 0.14, 0.14, K.white, gh.x, 3.3, gh.z);
surfaceBatch.addBox(0.18, 0.18, gh.w, K.white, gh.x - 10, 0, gh.z);
surfaceBatch.addBox(0.18, 0.18, gh.w, K.white, gh.x + 10, 0, gh.z);
for (let gbd = 0; gbd < 3; gbd++) {
  const bz = gh.z - 2.3 + gbd * 2.3;
  surfaceBatch.addBox(14.0, 0.5, 1.2, K.soilD, gh.x + 2.2, 0, bz);
  for (let gk = 0; gk < 12; gk++)
    surfaceBatch.addSphere(
      1,
      [PAL.flora.leafGreen, K.green, PAL.flora.cropGreenC][(gk + gbd) % 3],
      gh.x - 4.2 + gk * 1.15,
      0.72,
      bz + rr(-0.18, 0.18),
      rr(0.32, 0.48),
      rr(0.38, 0.58),
      rr(0.32, 0.48),
    );
}
/* sala estéril de cogumelos integrada na cabeceira leste da estufa */
surfaceBatch.addBox(4.0, 2.5, 3.8, K.cal, gh.x - 7.6, 0, gh.z);
surfaceBatch.addBox(4.3, 0.28, 4.1, K.roofD, gh.x - 7.6, 2.5, gh.z);
surfaceBatch.addBox(1.0, 1.9, 0.12, K.woodD, gh.x - 7.6, 0, gh.z - 1.95);
surfaceBatch.addBox(0.9, 0.5, 0.1, K.water, gh.x - 7.6, 1.4, gh.z - 1.96);

/* ================= QUADRAS DE ROTAÇÃO QUADRIENAL (4 × 30 × 25 m) ================= */
PLOTS.forEach(function (pl) {
  surfaceBatch.addBox(
    pl.x2 - pl.x1,
    0.3,
    pl.z2 - pl.z1,
    K.soilD,
    (pl.x1 + pl.x2) / 2,
    0,
    (pl.z1 + pl.z2) / 2,
  );
  const rows = 13;
  const sp = (pl.z2 - pl.z1 - 2) / (rows - 1);
  for (let i = 0; i < rows; i++) {
    const z = pl.z1 + 1 + i * sp;
    surfaceBatch.addBox(pl.x2 - pl.x1 - 1.6, 0.34, 0.9, K.soilD, (pl.x1 + pl.x2) / 2, 0.3, z);
    for (let j = 0; j < 18; j++) {
      const x = pl.x1 + 1.6 + (j * (pl.x2 - pl.x1 - 3.2)) / 17;
      const y0 = 0.64;
      const a = (i + j) % 3;
      if (pl.k === 0) {
        surfaceBatch.addBox(
          0.7,
          0.7,
          0.7,
          [PAL.flora.leafGreen, K.green, PAL.flora.cropGreenC][a],
          x,
          y0,
          z,
        );
        if (a === 0) surfaceBatch.addSphere(1, PAL.flora.purple, x, y0 + 1.0, z, 0.22, 0.22, 0.22);
      } else if (pl.k === 1) {
        surfaceBatch.addSphere(
          1,
          [K.green, PAL.flora.leafGreen, PAL.flora.cropGreenC][a],
          x,
          y0 + 0.35,
          z,
          0.55,
          0.38,
          0.55,
        );
        if (j % 3 === 0)
          surfaceBatch.addSphere(1, PAL.flora.purple, x, y0 + 0.06, z + 0.45, 0.28, 0.2, 0.28);
      } else if (pl.k === 2) {
        if (i % 2 === 0) surfaceBatch.addCone(0.34, 2.4 + a * 0.25, K.grass3, x, y0, z, 4);
        else {
          surfaceBatch.addSphere(1, K.orange, x, y0 + 0.38, z, 0.52, 0.42, 0.52, 1);
          surfaceBatch.addSphere(1, K.tuft, x + 0.6, y0 + 0.2, z, 0.35, 0.12, 0.35);
        }
      } else {
        surfaceBatch.addBox(
          0.55,
          0.45 + a * 0.2,
          0.55,
          [K.tuft, PAL.flora.deepForest, K.grass][a],
          x,
          y0,
          z,
        );
        surfaceBatch.addSphere(1, PAL.neon.yellow, x, y0 + 0.7 + a * 0.2, z, 0.26, 0.26, 0.26);
      }
    }
  }
  surfaceBatch.addBox(0.25, 1.3, 0.25, K.woodD, pl.x1 + 0.7, 0, pl.z1 - 0.5);
  surfaceBatch.addBox(1.5, 0.8, 0.12, K.sand, pl.x1 + 0.7, 1.3, pl.z1 - 0.5);
});

/* ================= ZONA DE CAPRINOS, SUÍNOS E BIODIGESTOR (15×15 m, 2 terraços: x -48..-33, z -24,5..-9,5) ================= */
const pen = { x1: -48, x2: -33, z1: -24.5, z2: -14.5 };
const TY = 0.55; /* terraço alto (aprisco + pocilga) */
surfaceBatch.addBox(15, TY, 10, K.sand, -40.5, 0, -19.5);
surfaceBatch.addBox(15, 0.22, 5, K.concD, -40.5, 0, -12.0); /* terraço inferior (biodigestor) */
[pen.z1 + 0.2, pen.z2 - 0.2].forEach(function (z) {
  [0.5, 1.05].forEach(function (h) {
    surfaceBatch.addBox(14.8, 0.12, 0.12, K.wood, -40.5, TY + h, z);
  });
});
[pen.x1 + 0.2, pen.x2 - 0.2].forEach(function (x) {
  [0.5, 1.05].forEach(function (h) {
    surfaceBatch.addBox(0.12, 0.12, 9.6, K.wood, x, TY + h, -19.5);
  });
});
for (let ppx = 0; ppx <= 7; ppx++) {
  [pen.z1 + 0.2, pen.z2 - 0.2].forEach(function (z) {
    surfaceBatch.addBox(0.18, 1.4, 0.18, K.woodD, pen.x1 + 0.2 + ppx * 2.08, TY, z);
  });
}
for (let ppz = 1; ppz <= 4; ppz++) {
  [pen.x1 + 0.2, pen.x2 - 0.2].forEach(function (x) {
    surfaceBatch.addBox(0.18, 1.4, 0.18, K.woodD, x, TY, pen.z1 + ppz * 2.0);
  });
}
surfaceBatch.addBox(0.14, 1.25, 9.6, K.wood, -40.5, TY, -19.5); /* divisória cabras / suínos */
/* aprisco ripado (cabras, leste) e pocilga (suínos, oeste) */
surfaceBatch.addBox(4.8, 2.4, 3.4, K.woodL, -44.6, TY, -22.2);
surfaceBatch.addGeometry(
  coneG(4),
  K.roof,
  -44.6,
  TY + 3.3,
  -22.2,
  [3.8, 1.9, 3.8],
  [0, Math.PI / 4, 0],
);
surfaceBatch.addBox(1.1, 1.6, 0.1, K.woodD, -44.6, TY, -20.45);
surfaceBatch.addBox(4.8, 2.0, 3.2, K.woodL, -36.4, TY, -22.2);
surfaceBatch.addGeometry(GX.box, K.roofD, -36.4, TY + 2.25, -22.2, [5.4, 0.28, 3.8]);
[
  [-45.2, -16.0],
  [-36.2, -16.0],
].forEach(function (t) {
  surfaceBatch.addBox(2.2, 0.45, 0.65, K.ocre, t[0], TY, t[1]);
  surfaceBatch.addBox(2.0, 0.18, 0.45, PAL.flora.sage, t[0], TY + 0.45, t[1]);
});
for (let hb = 0; hb < 4; hb++)
  surfaceBatch.addBox(1.1, 0.7, 0.7, CW, -46.8 + (hb % 2) * 1.15, hb > 1 ? TY + 0.7 : TY, -18.5);
surfaceBatch.addBox(2.4, 0.5, 0.9, K.water, -37.2, TY, -18.2);

/* biodigestor tubular canadense (10 × 5 m) no terraço inferior: cascata → núcleo Sisteminha */
surfaceBatch.addGeometry(
  GX.half,
  PAL.flora.leafGreen,
  -42.0,
  0.22,
  -12.0,
  [1.45, 9.6, 1.45],
  [0, 0, Math.PI / 2],
);
surfaceBatch.addSphere(1, K.white, -35.6, 1.15, -12.0, 1.25, 0.95, 1.15, 1);
surfaceBatch.addBox(1.4, 0.12, 1.4, K.concD, -40.5, 0.22, -14.1);
surfaceBatch.addCylinder(0.42, 2.2, K.steel, -34.6, 0.22, -10.5, 10);
surfaceBatch.addCylinder(0.52, 0.26, K.red, -34.6, 2.42, -10.5, 10);
surfaceBatch.addCylinder(0.42, 1.9, K.steel, -34.6, 0.22, -13.5, 10);
surfaceBatch.addCylinder(0.52, 0.26, K.blue, -34.6, 2.12, -13.5, 10);
surfaceBatch.addBeam([-37.2, 0.85, -12.0], [-34.8, 2.2, -10.5], 0.12, K.steelD, 6);
surfaceBatch.addBeam([-33.2, 0.35, -12.0], [-29.6, 0.2, -12.0], 0.1, K.blue, 5);

/* ================= POÇOS ARTESIANOS (5) NA FAIXA TÉCNICA NORTE (x -11,5..-8,5, z 5,5..12,5) ================= */
[
  [-11.2, 6.2],
  [-9.2, 6.8],
  [-11.0, 9.2],
  [-9.0, 10.2],
  [-10.4, 12.2],
].forEach(function (p) {
  surfaceBatch.addCylinder(0.95, 1.35, K.blue, p[0], 0, p[1], 14);
  surfaceBatch.addCylinder(0.7, 0.14, K.navy, p[0], 1.35, p[1], 14);
  surfaceBatch.addCylinder(1.05, 0.18, K.steel, p[0], 1.1, p[1], 14);
  surfaceBatch.addCylinder(0.14, 2.1, K.steelD, p[0] + 0.8, 0, p[1], 8);
});

/* ================= BATERIA GRAVITACIONAL EM TRILHO INCLINADO (x 35.8, z 44.0..49.5, 70.35°) ================= */
export const BATTERY_RAMP = {
  x: 35.8,
  y1: 16.0,
  z1: 44.0,
  y2: 0.6,
  z2: 49.5,
  tiltRad: (70.35 * Math.PI) / 180,
  normalOffset: 0.95,
};

let batteryFrameGroup = (function () {
  const fb = new Batch();
  const gx = BATTERY_RAMP.x;
  const gz1 = BATTERY_RAMP.z1;
  const gz2 = BATTERY_RAMP.z2;
  const gy1 = BATTERY_RAMP.y1;
  const gy2 = BATTERY_RAMP.y2;
  [gx - 0.9, gx + 0.9].forEach(function (rx) {
    fb.addBeam([rx, gy1, gz1], [rx, gy2, gz2], 0.16, K.steelD, 6);
  });
  for (let sl = 0; sl <= 12; sl++) {
    const su = sl / 12;
    fb.addBox(2.5, 0.2, 0.35, K.woodD, gx, gy1 + (gy2 - gy1) * su - 0.3, gz1 + (gz2 - gz1) * su);
  }
  [
    [gx - 1.5, gz1 - 0.6],
    [gx + 1.5, gz1 - 0.6],
  ].forEach(function (p) {
    fb.addBeam([p[0], 0, p[1] - 0.5], [p[0], gy1, gz1], 0.22, K.steel, 6);
  });
  fb.addBox(3.8, 0.34, 0.4, K.steel, gx, gy1 + 0.1, gz1);
  fb.addBox(1.6, 1.6, 1.2, K.steelD, gx, gy1 + 0.4, gz1 - 1.3);
  fb.addCylinder(0.5, 1.8, K.red, gx, gy1 + 0.5, gz1 - 1.3, 8, 0.5, [0, 0, Math.PI / 2]);
  fb.addBox(2.5, 0.5, 1.6, K.concD, gx, 0, gz2 + 1.0);
  const g = new THREE.Group();
  g.name = 'gravity_battery_frame_procedural';
  fb.build(g);
  surface.add(g);
  return g;
})();

const batteryWeightFallback = (function () {
  const wb = new Batch();
  wb.addGeometry(
    GX.box,
    K.concD,
    0,
    0,
    0,
    [2.0, 1.8, 2.4],
    [Math.atan2(BATTERY_RAMP.y1 - BATTERY_RAMP.y2, BATTERY_RAMP.z2 - BATTERY_RAMP.z1), 0, 0],
  );
  const g = new THREE.Group();
  g.name = 'gravity_battery_weight_procedural';
  wb.build(g);
  surface.add(g);
  return g;
})();

const cableMat = new THREE.MeshToonMaterial({ color: K.black, gradientMap: gradTex });
const cableGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 6);

export const gravityBattery = {
  weightGroup: batteryWeightFallback,
  cables: [-0.42, 0.42].map(function (dx) {
    const m = new THREE.Mesh(cableGeo, cableMat);
    m.name = dx < 0 ? 'gravity_cable_L' : 'gravity_cable_R';
    surface.add(m);
    return { m: m, dx: dx };
  }),
};

export function upgradeSisteminhaToGlb() {
  if (
    hasLote3Glb('gravity_battery_frame') &&
    batteryFrameGroup.name !== 'lote3_gravity_battery_frame'
  ) {
    const nextFrame = createLote3Instance('gravity_battery_frame', {
      x: BATTERY_RAMP.x,
      y: 0,
      z: (BATTERY_RAMP.z1 + BATTERY_RAMP.z2) / 2,
    });
    if (nextFrame) {
      surface.remove(batteryFrameGroup);
      surface.add(nextFrame);
      batteryFrameGroup = nextFrame;
    }
  }
  if (
    hasLote3Glb('gravity_battery_weight') &&
    gravityBattery.weightGroup.name !== 'lote3_gravity_battery_weight'
  ) {
    const nextWeight = createLote3Instance('gravity_battery_weight');
    if (nextWeight) {
      nextWeight.position.copy(gravityBattery.weightGroup.position);
      surface.remove(gravityBattery.weightGroup);
      surface.add(nextWeight);
      gravityBattery.weightGroup = nextWeight;
    }
  }
}

/* ================= JAZIDA DE ARGILA 20 × 25 m (plan/site.json: x 18..38, z 16,5..41,5) ================= */
surfaceBatch.addBox(20, 0.1, 25, TERRA, 28, 0, 29);
for (let ccx = 0; ccx < 10; ccx++)
  for (let ccz = 0; ccz < 12; ccz++) {
    const cch = (R() * 3) | 0;
    surfaceBatch.addBox(
      1.96,
      0.04 + cch * 0.015,
      1.96,
      [TERRA, K.roof, K.roofD][cch],
      19 + ccx * 2,
      0.105,
      17.5 + ccz * 2,
    );
  }
for (let cbk = 0; cbk < 24; cbk++)
  surfaceBatch.addBox(
    1.15,
    0.48,
    0.58,
    K.sand,
    29.2 + (cbk % 6) * 1.28,
    0.15 + ((cbk / 6) | 0) * 0.5,
    20.2,
  );
surfaceBatch.addBox(3.4, 2.4, 3.0, K.concD, 22.5, 0.1, 21.0);
surfaceBatch.addCone(2.4, 2.0, K.roofD, 22.5, 2.5, 21.0, 4, [0, Math.PI / 4, 0]);
surfaceBatch.addCylinder(0.4, 3.2, K.steelD, 22.5, 4.5, 21.0, 8);

/* ================= DUTOS DE ENERGIA (Pelton + moinho → subsolo e núcleo) ================= */
function duct(pts, y, col) {
  for (let i = 0; i < pts.length - 1; i++)
    surfaceBatch.addBeam(
      [pts[i][0], y, pts[i][1]],
      [pts[i + 1][0], y, pts[i + 1][1]],
      0.28,
      col,
      6,
    );
  for (let i = 0; i < pts.length; i++)
    surfaceBatch.addSphere(1, col, pts[i][0], y, pts[i][1], 0.4, 0.4, 0.4);
}
duct(
  [
    [41, 6.5],
    [41, 3.6],
    [20, 3.6],
  ],
  0.34,
  K.black,
);
duct(
  [
    [-5, 8.5],
    [-5, 3.6],
    [20, 3.6],
  ],
  0.34,
  K.steelD,
);
duct(
  [
    [-10, 6.2],
    [-10, -5.6],
    [-14.2, -5.6],
  ],
  0.22,
  K.blue,
);
/* descida dos dutos até o bunker (em x 20 e x -5, borda norte da estrada, fora dos prédios) */
surfaceBatch.addBeam([20, 0.34, 3.6], [20, FLOOR + 3.2, 3.6], 0.32, K.black, 6);
surfaceBatch.addSphere(1, K.black, 20, FLOOR + 3.2, 3.6, 0.46, 0.46, 0.46);
surfaceBatch.addBeam([-5, 0.34, 3.6], [-5, FLOOR + 2.8, 3.6], 0.16, K.steelD, 6);
surfaceBatch.addBox(1.5, 0.55, 1.1, K.steel, 19.2, 0, 3.6);
surfaceBatch.addBox(1.0, 0.32, 0.8, K.red, 19.2, 0.55, 3.6);

/* ================= CINTURÃO VIVO: ora-pro-nóbis e sebe facetada ================= */
const hcols = [PAL.flora.deepForest, K.green, PAL.paint.shutterGreen, PAL.flora.leafGreen];
let hix = 0;
for (let hx = -48; hx <= 42; hx += 3.0, hix++)
  surfaceBatch.addSphere(
    1,
    hcols[hix & 3],
    hx + rr(-0.3, 0.3),
    rr(1.2, 1.9),
    -73.6 + rr(-0.2, 0.2),
    rr(1.5, 2.0),
    rr(1.3, 1.8),
    rr(1.5, 2.0),
    1,
  );
for (let hz = -72; hz <= 73; hz += 3.0, hix++)
  if (Math.abs(hz) > 6.2)
    surfaceBatch.addSphere(
      1,
      hcols[hix & 3],
      -48.6 + rr(-0.2, 0.2),
      rr(1.2, 1.9),
      hz + rr(-0.3, 0.3),
      rr(1.4, 1.9),
      rr(1.3, 1.8),
      rr(1.4, 1.9),
      1,
    );
for (let hf = 0; hf < 80; hf++) {
  const hfx = R() < 0.55 ? rr(-48, 42) : -48.6 + rr(-1.0, 1.0);
  const hfz = hfx > -46.5 && R() < 0.9 ? -73.6 + rr(-1.0, 1.0) : rr(-72, 72);
  if (hfx < -46 && Math.abs(hfz) < 6.5) continue;
  surfaceBatch.addSphere(
    1,
    [PAL.flora.magentaRose, PAL.neon.magenta, PAL.animal.pigPink][hf % 3],
    hfx,
    rr(2.2, 3.2),
    hfz,
    0.22,
    0.22,
    0.22,
  );
}
