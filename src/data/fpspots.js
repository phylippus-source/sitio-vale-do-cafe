/* Pontos de entrada da 1ª pessoa. */

export const FPSPOT = {
  ground: {
    x: 1,
    z: -50.6,
    yaw: 0,
    lvl: 's',
  } /* logo atrás da porta da Casa Grande, olhando a sala */,
  attic: { x: 1, z: -57, yaw: 0, lvl: 'a' } /* 2º andar: corredor das suítes */,
  under: {
    x: 9.25,
    z: -37,
    yaw: Math.PI,
    lvl: 'u',
  } /* bunker: início da galeria, olhando para o norte (+z) */,
  under2: {
    x: 16,
    z: -26,
    yaw: 0,
    lvl: 'u',
  } /* suíte cyberpunk do Mestre (volume B1d; mobília na B2) */,
  gate: { x: -46, z: 28, yaw: -Math.PI / 2, lvl: 's' } /* porteira, olhando a estrada */,
};
