/* Camadas do solo (y0, y1, cor) e paleta de variações do canteiro, unificadas com palette.js. */
import { K, PAL } from '../config/palette.js';

export const STRATA = [
  [-10, -8, K.steel],
  [-8, -5, K.wood],
  [-5, -2.4, PAL.wood.oak],
  [-2.4, -0.4, K.woodD],
];

export const TG = [
  [PAL.flora.deepForest, PAL.flora.leafGreen, PAL.flora.cropGreenC],
  [PAL.flora.eucalyptus, K.green, PAL.flora.cropGreenC],
  [K.tuft, K.grass2, K.grass3],
];
