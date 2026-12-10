/* Casa Grande · telhado de quatro águas (25 × 20 m + varanda 5 m), frontão com relógio e cobertura da piscina. */
import * as THREE from 'three';
import { GX } from '../../core/geometries.js';
import { hipGeo } from '../../core/geometry.js';
import { UF, UHT } from '../../config/dimensions.js';
import { K, CW, WHT } from '../../config/palette.js';
import { casaRoofBatch, casaRoofG, roofMat } from './base.js';
import { addPoolAnnexRoof } from './pool-annex.js';

/* ---------- telhado de quatro águas em capa e canal cobrindo a casa e a varanda norte ---------- */
const RB = UF + UHT;
const RH = 4.6;
const RW = 29.0;
const RD = 26.0;
const RCZ = 1.5; /* deslocado ao norte para sombrear a varanda de 5 m (z −11,5..+14,5) */
casaRoofBatch.addGeometry(hipGeo(RW, RD, RH), K.roof, 0, RB, RCZ);
casaRoofBatch.addBox(RW + 0.4, 0.3, RD + 0.4, K.woodD, 0, RB - 0.31, RCZ);
const th = Math.atan2(RH, RD / 2);
const sn = Math.sin(th);
const cs = Math.cos(th);
for (let tt = 0.5; tt < RD / 2 - 0.6; tt += 0.85) {
  const wdt = RW - 2 * tt - 0.6;
  [1, -1].forEach((sg) => {
    casaRoofBatch.addGeometry(
      GX.box,
      K.roofD,
      0,
      RB + tt * sn + 0.05,
      RCZ + sg * (RD / 2 - tt * cs),
      [wdt, 0.05, 0.1],
      [sg * th, 0, 0],
    );
  });
}
casaRoofBatch.addBox(RW - RD + 0.6, 0.3, 0.55, K.roofD, 0, RB + RH - 0.02, RCZ);
/* frontão imperial com relógio na fachada norte */
const tri = new THREE.Shape();
tri.moveTo(-4.2, 0);
tri.lineTo(4.2, 0);
tri.lineTo(0, 2.9);
const gg = new THREE.ExtrudeGeometry(tri, { depth: 0.6, bevelEnabled: false });
gg.translate(0, 0, -0.3);
casaRoofBatch.addGeometry(gg, WHT, 0, RB - 0.08, 12.2);
casaRoofBatch.addGeometry(gg, K.stoneL, 0, RB - 0.08, 11.82, [1.06, 1.06, 0.4]);
casaRoofBatch.addCylinder(0.85, 0.14, WHT, 0, RB + 1.0, 12.58, 24, 0.85, [Math.PI / 2, 0, 0]);
casaRoofBatch.addCylinder(0.7, 0.15, K.navy, 0, RB + 1.0, 12.6, 24, 0.7, [Math.PI / 2, 0, 0]);
casaRoofBatch.addBox(0.06, 0.55, 0.05, WHT, 0, RB + 1.0, 12.7);
casaRoofBatch.addBox(0.4, 0.06, 0.05, WHT, 0.1, RB + 1.0, 12.7);
[-4.3, 4.3].forEach((ax) => {
  casaRoofBatch.addSphere(0.3, K.stoneL, ax, RB + 0.1, 12.2, 1, 1.3, 1);
});
casaRoofBatch.addSphere(0.3, K.stoneL, 0, RB + 3.0, 12.2, 1, 1.3, 1);
/* lambrequins sob o beiral norte da varanda */
for (let i = 0; i <= 12; i++)
  casaRoofBatch.addBox(0.12, 0.5, 0.06, K.woodD, -12 + i * 2, RB - 0.72, 14.35);
/* chaminé da cozinha */
casaRoofBatch.addBox(1.3, 3.4, 1.3, CW, -9.8, RB + 1.3, -6.0);
casaRoofBatch.addBox(1.7, 0.3, 1.7, K.stoneD, -9.8, RB + 4.5, -6.0);
casaRoofBatch.addBox(0.75, 0.9, 0.75, K.stone, -9.8, RB + 4.8, -6.0);
/* cobertura do puxadinho da piscina integrada ao mesmo grupo de telhado */
addPoolAnnexRoof();
casaRoofBatch.build(casaRoofG, { mat: roofMat });
