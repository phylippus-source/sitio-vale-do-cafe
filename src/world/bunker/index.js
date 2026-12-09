/* Bunker: casca (B1b) e, nas partes seguintes, circulação, ambientes e mobília; no fim, fecha os lotes de geometria. */
import * as THREE from 'three';
import { toonMat } from '../../core/materials.js';
import { under, surface } from '../scene.js';
import { ledGroups } from '../animation.js';
import {
  bunkerWallBatch,
  bunkerBatch,
  glowBatch,
  neonBatch,
  netBatch,
  hatchBatch,
  ledBatchA,
  ledBatchB,
  ledBatchC,
} from './shell.js';
import { buildCirculation } from './circulation.js';
import { buildBunkerRooms } from './rooms.js';
import { buildMasterSuite } from './rooms/mestre.js';
import { buildParentsSuite } from './rooms/pais.js';
import { buildBedrooms } from './rooms/quartos.js';
import { buildLivingAndCinema } from './rooms/convivencia.js';
import { buildStorageRooms } from './rooms/armazenagem.js';
import { buildTechnicalRooms } from './rooms/tecnicas.js';
import { buildProductionRooms } from './rooms/producao.js';
import { buildSolarLighting } from './rooms/luz-solar.js';

/* Lotes vazios não viram malha (evita bounding sphere NaN). */
function buildIfAny(batch, parent, opts) {
  return batch.pos.length > 0 ? batch.build(parent, opts) : null;
}

export function buildBunker() {
  buildCirculation();
  buildBunkerRooms();
  buildMasterSuite();
  buildParentsSuite();
  buildBedrooms();
  buildLivingAndCinema();
  buildStorageRooms();
  buildTechnicalRooms();
  buildProductionRooms();
  buildSolarLighting();
  buildIfAny(bunkerWallBatch, under);
  buildIfAny(bunkerBatch, under);
  buildIfAny(glowBatch, under, { unlit: true, outline: false });
  buildIfAny(neonBatch, under, { unlit: true, outline: false });
  const netMat = toonMat.clone();
  netMat.transparent = true;
  netMat.opacity = 0.3;
  netMat.depthWrite = false;
  netMat.side = THREE.DoubleSide;
  buildIfAny(netBatch, under, { mat: netMat, outline: false });
  buildIfAny(hatchBatch, surface);
  [ledBatchA, ledBatchB, ledBatchC].forEach(function (L) {
    const mesh = buildIfAny(L, under, { unlit: true, outline: false });
    if (mesh) ledGroups.push(mesh);
  });
}
