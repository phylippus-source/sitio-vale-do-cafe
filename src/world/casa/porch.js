/* Casa Grande · varanda térrea 25 × 5 m, colunas, escadaria de mármore (2 m) e colisões. */
import { GF, UF, CASA } from '../../config/dimensions.js';
import { K, WHT, IRON, MARB, AZB, AZW, PAL } from '../../config/palette.js';
import { porchBatch, porchLampBatch, casaG, addCasaCollider } from './base.js';

const HX = CASA.hx; /* 12.5 */
const HZ = CASA.hz; /* 10.0 */
const PORCH_Z = HZ + CASA.porchD; /* 15.0: frente da varanda de 5 m */
const STAIR_Z = PORCH_Z + CASA.stairD; /* 17.0: pé da escadaria (borda sul da estrada) */

/* ---------- varanda 25 × 5 m: base de pedra, piso de mármore, colunas e entablamento ---------- */
porchBatch.addBox(CASA.w + 0.5, GF - 0.22, CASA.porchD - 0.04, K.stone, 0, 0, HZ + 2.52);
porchBatch.addBox(CASA.w + 0.5, 0.2, CASA.porchD - 0.04, MARB, 0, GF - 0.2, HZ + 2.52);
/* colunas externas na borda norte (z = 14,5) e colunas internas de apoio do balcão (z = 12,4) */
[-12, -9, -6, -3.2, 3.2, 6, 9, 12].forEach((cx) => {
  porchBatch.addCylinder(0.26, UF - GF - 0.14, WHT, cx, GF + 0.005, PORCH_Z - 0.5, 10, 0.21);
  porchBatch.addBox(0.66, 0.22, 0.66, WHT, cx, GF + 0.005, PORCH_Z - 0.5);
  porchBatch.addBox(0.58, 0.24, 0.58, K.stoneL, cx, UF - 0.28, PORCH_Z - 0.5);
});
[-12, -6, -1.6, 1.6, 6, 12].forEach((cx) => {
  porchBatch.addCylinder(0.24, UF - GF - 0.14, WHT, cx, GF + 0.005, 12.4, 8, 0.2);
});
porchBatch.addBox(CASA.w + 0.8, 0.3, 0.48, WHT, 0, UF - 0.38, PORCH_Z - 0.5);
porchBatch.addBox(CASA.w + 0.8, 0.26, 0.44, WHT, 0, UF - 0.36, 12.4);

/* escadaria monumental de mármore (6 × 2 m: z 15,0..17,0) com espelhos de azulejo português */
const stepD = CASA.stairD / 7;
for (let i = 0; i < 7; i++) {
  const zStep = PORCH_Z + (6 - i) * stepD + stepD / 2;
  porchBatch.addBox(6.0, 0.14, stepD, MARB, 0, i * (GF / 7), zStep);
  porchBatch.addBox(
    6.0,
    GF / 7,
    0.04,
    i % 2 ? AZB : AZW,
    0,
    i * (GF / 7),
    zStep + stepD / 2 + 0.01,
  );
}
[-3.15, 3.15].forEach((sx) => {
  porchBatch.addBeam([sx, 0.9, STAIR_Z], [sx, GF + 0.9, PORCH_Z - 0.05], 0.05, IRON, 5);
  porchBatch.addBox(0.2, 0.9, 0.2, WHT, sx, 0, STAIR_Z);
  porchBatch.addSphere(0.2, K.stoneL, sx, 1.08, STAIR_Z, 1, 1.3, 1);
  porchBatch.addSphere(0.2, K.stoneL, sx, GF + 1.08, PORCH_Z - 0.05, 1, 1.3, 1);
});
for (let i = 0; i <= 6; i++)
  [-3.15, 3.15].forEach((sx) => {
    porchBatch.addBox(0.04, 0.8, 0.04, IRON, sx, i * (GF / 7), STAIR_Z - i * stepD);
  });
/* gradil de ferro na frente da varanda (exceto o vão central da escada) */
for (let i = 0; i <= 24; i++) {
  const gx = -12 + i;
  if (Math.abs(gx) > 3) porchBatch.addBox(0.05, 0.9, 0.05, IRON, gx, GF + 0.005, PORCH_Z - 0.08);
}
porchBatch.addBox(9.6, 0.07, 0.07, IRON, -7.8, GF + 0.9, PORCH_Z - 0.08);
porchBatch.addBox(9.6, 0.07, 0.07, IRON, 7.8, GF + 0.9, PORCH_Z - 0.08);
/* lampiões de ferro sob a varanda */
[-11.5, -5.5, 5.5, 11.5].forEach((cx) => {
  porchBatch.addBox(0.18, 0.5, 0.18, IRON, cx, UF - 1.0, 13.5);
  porchLampBatch.addSphere(0.17, PAL.light.warmGlow, cx, UF - 1.2, 13.5, 1, 1.3, 1);
});
porchBatch.build(casaG);
porchLampBatch.build(casaG, { unlit: true, outline: false });

/* colisões da varanda ('s') e do perímetro + vão da escada no sobrado ('a') */
addCasaCollider(-HX - 0.3, PORCH_Z - 0.3, -3.1, PORCH_Z + 0.1, 's');
addCasaCollider(3.1, PORCH_Z - 0.3, HX + 0.3, PORCH_Z + 0.1, 's');
addCasaCollider(-HX - 0.4, HZ + 0.2, -HX, PORCH_Z + 0.1, 's');
addCasaCollider(HX, HZ + 0.2, HX + 0.4, PORCH_Z + 0.1, 's');
addCasaCollider(-HX - 0.3, -HZ - 0.3, HX + 0.3, -HZ - 0.2, 'a');
addCasaCollider(HX + 0.2, -HZ - 0.3, HX + 0.4, 12.6, 'a');
addCasaCollider(-HX - 0.4, -HZ - 0.3, -HX - 0.2, 12.6, 'a');
addCasaCollider(-HX - 0.3, 12.35, HX + 0.3, 12.6, 'a');
addCasaCollider(-1.2, 2.6, -1.0, 8.1, 'a');
addCasaCollider(1.0, 2.6, 1.2, 8.1, 'a');
addCasaCollider(-1.2, 7.9, 1.2, 8.1, 'a');
