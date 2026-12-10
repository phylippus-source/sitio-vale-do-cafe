/* Casa Grande · puxadinho da piscina coberta e aquecida (7 × 20 m, piscina 5 × 18 m + deck de 2 m). */
import { GF, GHT, CASA } from '../../config/dimensions.js';
import { K, CW, WHT, IRON, MARB, AZB, PAL } from '../../config/palette.js';
import {
  casaBaseBatch,
  casaWallBatch,
  casaInteriorBatch,
  casaUnlitBatch,
  casaRoofBatch,
  addCasaCollider,
  wall,
} from './base.js';

const X1 = CASA.hx; /* 12.5: parede oeste da Casa Grande */
const X2 = CASA.hx + CASA.poolW; /* 19.5 */
const Z1 = -CASA.hz; /* -10 */
const Z2 = CASA.hz; /* +10 */
const PH = GHT + 0.3; /* 4.1 m de pé-direito, topo ~5,1 m com cobertura */

/* Base de pedra, deck antiderrapante em L (2 m na lateral leste e frente norte) e tanque 5 × 18 m */
export function addPoolAnnexBase() {
  const cx = (X1 + X2) / 2;
  casaBaseBatch.addBox(CASA.poolW - 0.02, GF - 0.22, CASA.poolD + 0.44, K.stone, cx + 0.14, 0, 0);
  /* deck leste colado à Casa Grande (x: 12,78..14,48 · z: -9,72..9,72) */
  casaBaseBatch.addBox(1.7, 0.2, 19.44, MARB, 13.63, GF - 0.2, 0);
  /* deck norte frontal (x: 14,50..19,22 · z: 8,24..9,72) */
  casaBaseBatch.addBox(4.72, 0.2, 1.48, MARB, 16.86, GF - 0.2, 8.98);
  /* fundo e bordas internas do tanque 5 × 18 m (x: 14,50..19,22 · z: -9,72..8,20) */
  casaBaseBatch.addBox(4.72, 0.14, 17.92, AZB, 16.86, GF - 0.72, -0.76);
  casaBaseBatch.addBox(0.14, 0.64, 17.92, PAL.water.trough, 14.57, GF - 0.66, -0.76);
  casaBaseBatch.addBox(0.14, 0.64, 17.92, PAL.water.trough, 19.15, GF - 0.66, -0.76);
  casaBaseBatch.addBox(4.44, 0.64, 0.14, PAL.water.trough, 16.86, GF - 0.66, -9.65);
  casaBaseBatch.addBox(4.44, 0.64, 0.14, PAL.water.trough, 16.86, GF - 0.66, 8.13);
}

/* Paredes envidraçadas (oeste, norte e sul) e molduras em branco-cal */
export function addPoolAnnexWalls() {
  const th = 0.4;
  wall(casaWallBatch, 'x', Z1, X1 + 0.26, X2, [[14.6, 18.2, 1.2, 3.2]], GF, PH, th, CW, 's');
  wall(casaWallBatch, 'x', Z2, X1 + 0.26, X2, [[13.2, 18.6, 0.5, 3.4]], GF, PH, th, CW, 's');
  wall(
    casaWallBatch,
    'z',
    X2,
    Z1,
    Z2,
    [
      [-8.4, -3.4, 0.6, 3.4],
      [-2.2, 2.8, 0.6, 3.4],
      [4.0, 8.6, 0.6, 3.4],
    ],
    GF,
    PH,
    th,
    CW,
    's',
  );
  /* vidros das grandes janelas voltadas ao oeste e norte */
  [
    [-5.9, 5.0],
    [0.3, 5.0],
    [6.3, 4.6],
  ].forEach(([mz, len]) => {
    casaWallBatch.addBox(0.08, 2.74, len - 0.08, PAL.glass.iceBlue, X2, GF + 0.63, mz);
  });
  casaWallBatch.addBox(5.32, 2.84, 0.08, PAL.glass.iceBlue, 15.9, GF + 0.53, Z2);
  /* cunhais externos do puxadinho */
  [Z1, Z2].forEach((cz) => {
    casaWallBatch.addBox(0.7, PH + 0.16, 0.7, WHT, X2, GF - 0.16, cz);
  });
  /* colisão ao redor do espelho d'água para o andarilho circular no deck sem cair */
  addCasaCollider(14.52, -9.75, 19.3, 8.22, 's');
}

/* Água aquecida, escada de inox, espreguiçadeiras, trocador térmico e iluminação */
export function addPoolAnnexInterior() {
  /* lâmina d'água aquecida (5 × 18 m) e raias suaves */
  casaInteriorBatch.addBox(4.42, 0.14, 17.64, K.pond, 16.86, GF - 0.24, -0.76);
  casaUnlitBatch.addBox(0.12, 0.03, 16.8, K.waterL, 16.0, GF - 0.09, -0.76);
  casaUnlitBatch.addBox(0.12, 0.03, 16.8, K.waterL, 17.7, GF - 0.09, -0.76);
  /* borda elevada de mármore ao redor da piscina */
  casaInteriorBatch.addBox(0.24, 0.06, 17.96, WHT, 14.52, GF + 0.01, -0.76);
  casaInteriorBatch.addBox(4.6, 0.06, 0.24, WHT, 16.86, GF + 0.01, 8.2);
  /* escada de inox na quina nordeste da piscina */
  [7.0, 7.6].forEach((sz) => {
    casaInteriorBatch.addCylinder(0.03, 1.0, K.steel, 14.66, GF - 0.1, sz, 6);
    casaInteriorBatch.addBox(0.32, 0.05, 0.06, K.steel, 14.5, GF + 0.88, sz);
  });
  /* 3 espreguiçadeiras ao longo do deck leste */
  [-5.5, -1.5, 2.5].forEach((lz) => {
    casaInteriorBatch.addBox(0.8, 0.34, 1.8, K.woodL, 13.55, GF + 0.01, lz);
    casaInteriorBatch.addBox(0.74, 0.1, 1.7, PAL.light.ivory, 13.55, GF + 0.35, lz);
    casaInteriorBatch.addBox(0.74, 0.35, 0.18, PAL.light.ivory, 13.55, GF + 0.42, lz - 0.72);
  });
  /* trocador de calor / bomba solar no canto sul do deck */
  casaInteriorBatch.addBox(1.1, 1.2, 0.75, K.steel, 13.55, GF + 0.01, -9.0);
  casaInteriorBatch.addCylinder(0.22, 0.9, K.copper, 13.3, GF + 1.21, -9.0, 8);
  casaUnlitBatch.addBox(0.3, 0.12, 0.04, PAL.neon.amber, 13.55, GF + 0.9, -8.6);
  /* faixas de iluminação quente sob o teto */
  [-6, 0, 6].forEach((lz) => {
    casaUnlitBatch.addBox(3.6, 0.06, 0.18, PAL.light.warmGlow, 16.0, GF + PH - 0.16, lz);
  });
}

/* Cobertura leve inclinada com claraboia envidraçada (sobe junto com casaRoofG no corte) */
export function addPoolAnnexRoof() {
  const rb = GF + PH;
  const cx = (X1 + X2) / 2;
  /* treliças metálicas transversais */
  for (let lz = -9; lz <= 9; lz += 3) {
    casaRoofBatch.addBox(CASA.poolW + 0.2, 0.18, 0.14, IRON, cx, rb - 0.1, lz);
  }
  /* águas laterais opacas e claraboia translúcida central */
  casaRoofBatch.addBox(1.4, 0.18, CASA.poolD + 1.2, K.roof, X1 + 0.72, rb + 0.08, 0);
  casaRoofBatch.addBox(1.4, 0.18, CASA.poolD + 1.2, K.roof, X2 - 0.3, rb + 0.08, 0);
  casaRoofBatch.addBox(4.6, 0.12, CASA.poolD + 0.8, PAL.glass.iceBlue, cx + 0.22, rb + 0.16, 0);
  casaRoofBatch.addBox(CASA.poolW + 0.8, 0.22, 0.26, WHT, cx + 0.2, rb - 0.04, Z2 + 0.55);
  casaRoofBatch.addBox(CASA.poolW + 0.8, 0.22, 0.26, WHT, cx + 0.2, rb - 0.04, Z1 - 0.55);
}
