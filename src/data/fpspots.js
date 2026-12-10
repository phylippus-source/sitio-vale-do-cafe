/* Pontos de entrada da 1ª pessoa. */
import { CASA_ORIGIN } from '../config/dimensions.js';

export const FPSPOT = {
  ground: {
    x: CASA_ORIGIN.x,
    z: CASA_ORIGIN.z + 8.8,
    yaw: 0,
    lvl: 's',
  } /* hall da Casa Grande logo atrás da porta principal, olhando a escada */,
  attic: {
    x: CASA_ORIGIN.x,
    z: CASA_ORIGIN.z + 1.4,
    yaw: 0,
    lvl: 'a',
  } /* 2º andar: corredor das suítes, olhando a sala íntima */,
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
  } /* suíte cyberpunk do Mestre */,
  gate: { x: -46, z: 0, yaw: -Math.PI / 2, lvl: 's' } /* porteira, olhando a estrada */,
};
