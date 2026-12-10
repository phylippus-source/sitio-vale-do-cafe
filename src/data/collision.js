/* Colisão da 1ª pessoa e exclusão de flora na superfície: retângulos [x1,z1,x2,z2] e círculos [x,z,r]. */

export const BLOCK = [
  [6, -29.5, 38, -2.5] /* Casa Grande + varanda + escada + puxadinho piscina */,
  [-50, -3.5, 43, 3.5] /* estrada de cascalho + margens */,
  [18, 4.5, 43, 14.5] /* Engenho 20×10 + roda d'água / bicame */,
  [3, 4.5, 18, 14.5] /* Galpão técnico com laje-jardim e pátio */,
  [-33, 4.5, -13, 12.5] /* Estufa 20×7,5 m */,
  [-12, 4.5, 2, 13.5] /* poços artesianos + moinho */,
  [-47, 14.5, 18, 69.5] /* 4 quadras de rotação 65×55 m + vãos */,
  [18, 16.5, 38, 41.5] /* Jazida de argila 20×25 m */,
  [19, 51, 32, 65] /* Lago de reúso */,
  [33, 43, 39, 73] /* Bateria gravitacional */,
  [-30, -29.5, 0, -4.5] /* Núcleo Sisteminha 30×25 m */,
  [-48, -24.5, -33, -9.5] /* Zona de caprinos, suínos e biodigestor 15×15 m */,
  [-37, -69.5, -12, -29.5] /* Pomar 25×40 m (plantio dedicado) */,
  [-12, -73, 13, -48] /* Bambuzal 25×25 m (plantio dedicado) */,
  [13, -73, 38, -48] /* Silvicultura 25×25 m (plantio dedicado) */,
  [-46, -50, -39, -41] /* Apiário */,
  [-6, -45, 26, 17] /* Projeção do bunker 60×30 m (sem árvores sobre a laje) */,
];

export const BCIRC = [
  [-5, 8.5, 5.5] /* moinho de vento */,
  [25.5, 58, 7.6] /* lago de reúso */,
];
