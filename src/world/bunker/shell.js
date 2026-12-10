/* Bunker · parte comum: limites, lotes de geometria, casca, cobertura, paredes, pisos por ambiente, corredor e escada de emergência. */
import { toonMat } from '../../core/materials.js';
import { Batch } from '../../core/Batch.js';
import { FLOOR, BFL, BWH, BUNKER } from '../../config/dimensions.js';
import { K, PAL } from '../../config/palette.js';
import { surface, addCollider } from '../scene.js';
import { wall } from '../casa/base.js';

/* ================= BUNKER · UM NÍVEL · 60 × 30 m INTERNOS (62 × 32 m externos, casca Opção 4 de 1,0 m) · piso −10 m · topo −7 m ================= */
export let bunkCapMesh = null;
export const capMat = toonMat.clone();
export const FL = BFL;
export const WB = BWH;
export const bunkerWallBatch = new Batch(),
  bunkerBatch = new Batch(),
  ledBatchA = new Batch(),
  ledBatchB = new Batch(),
  ledBatchC = new Batch(),
  glowBatch = new Batch(),
  neonBatch = new Batch(),
  netBatch = new Batch(),
  hatchBatch = new Batch(),
  capBatch = new Batch();
export const WALLC = K.conc,
  PW = K.white,
  DARK = PAL.dark.charcoal,
  NEON = PAL.neon.magenta,
  CY = PAL.neon.cyan,
  GRN = PAL.neon.mint;
/* limites: cota externa = 62 × 32 m (paredes de 1,0 m crescem para fora dos 60 × 30 m internos) */
export const CX = (BUNKER.x1 + BUNKER.x2) / 2,
  CZ = (BUNKER.z1 + BUNKER.z2) / 2,
  BW = BUNKER.x2 - BUNKER.x1,
  BD = BUNKER.z2 - BUNKER.z1;
export function addBunkerWallCollider(axis, fixed, lo, hi, gaps, th) {
  let cur = lo;
  (gaps || [])
    .slice()
    .sort(function (p, q) {
      return p[0] - q[0];
    })
    .forEach(function (q) {
      addColliderSegment(cur, q[0]);
      cur = q[1];
    });
  addColliderSegment(cur, hi);
  function addColliderSegment(a, b) {
    if (b - a < 0.05) return;
    if (axis === 'x') addCollider(a, fixed - th / 2, b, fixed + th / 2, 'u');
    else addCollider(fixed - th / 2, a, fixed + th / 2, b, 'u');
  }
}
export function addPartitionX(z, x1, x2, gaps, color) {
  wall(bunkerWallBatch, 'x', z, x1, x2, gaps, FL, WB - 0.04, 0.3, color || PW, null);
  addBunkerWallCollider('x', z, x1, x2, gaps, 0.3);
}
export function addPartitionZ(x, z1, z2, gaps, color) {
  wall(bunkerWallBatch, 'z', x, z1, z2, gaps, FL, WB - 0.04, 0.3, color || PW, null);
  addBunkerWallCollider('z', x, z1, z2, gaps, 0.3);
}
export function tile(x1, z1, x2, z2, c) {
  bunkerBatch.addBox(x2 - x1, 0.06, z2 - z1, c, (x1 + x2) / 2, FL, (z1 + z2) / 2);
}
export function doorGap(c, w) {
  return [c - w / 2, c + w / 2, 0, 2.5];
}

/* ---------- casca (B1b + Opção 4 em B1c): laje de piso, paredes externas 1,0 m para fora, cobertura 1,0 m ---------- */
const WT = BUNKER.wall;
bunkerWallBatch.addBox(BW, 0.2, BD, K.conc, CX, FLOOR, CZ);
bunkerWallBatch.addBox(WT, WB, BD, WALLC, BUNKER.x1 + WT / 2, FL, CZ);
bunkerWallBatch.addBox(WT, WB, BD, WALLC, BUNKER.x2 - WT / 2, FL, CZ);
bunkerWallBatch.addBox(BW, WB, WT, WALLC, CX, FL, BUNKER.z1 + WT / 2);
bunkerWallBatch.addBox(BW, WB, WT, WALLC, CX, FL, BUNKER.z2 - WT / 2);
addCollider(BUNKER.x1 - 0.2, BUNKER.z1 - 0.2, BUNKER.x1 + WT, BUNKER.z2 + 0.2, 'u');
addCollider(BUNKER.x2 - WT, BUNKER.z1 - 0.2, BUNKER.x2 + 0.2, BUNKER.z2 + 0.2, 'u');
addCollider(BUNKER.x1 - 0.2, BUNKER.z1 - 0.2, BUNKER.x2 + 0.2, BUNKER.z1 + WT, 'u');
addCollider(BUNKER.x1 - 0.2, BUNKER.z2 - WT, BUNKER.x2 + 0.2, BUNKER.z2 + 0.2, 'u');
/* cobertura (laje + pacote interno 1,0 m + terra + grama): vira vidro com a abertura do corte */
const SLAB_Y = FL + WB;
const SLAB_TH = 1.0;
const SLAB_TOP = SLAB_Y + SLAB_TH;
capBatch.addBox(BW, SLAB_TH, BD, K.concD, CX, SLAB_Y, CZ);
[
  [-10, -2.4, PAL.wood.oak],
  [-2.4, -0.4, K.woodD],
].forEach(function (b) {
  const y0 = Math.max(b[0], SLAB_TOP),
    y1 = Math.min(b[1], -0.4);
  if (y1 > y0 + 0.01) capBatch.addBox(BW, y1 - y0, BD, b[2], CX, y0, CZ);
});
capBatch.addBox(BW, 0.4, BD, K.grass, CX, -0.4, CZ);
capMat.transparent = false;
bunkCapMesh = capBatch.build(surface, { mat: capMat, outline: false });
