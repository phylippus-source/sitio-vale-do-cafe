/* Moinho de vento: torre, rotor e giro (Lote 3A .glb + fallback procedural). */
import * as THREE from 'three';
import { GX, cylG, coneG } from '../core/geometries.js';
import { Batch } from '../core/Batch.js';
import { K, TERRA } from '../config/palette.js';
import { surface } from './scene.js';
import { createLote3Instance, hasLote3Glb } from './lote3Loader.js';

/* ================= MOINHO DE VENTO ================= */
const windG = new THREE.Group();
windG.position.set(-5, 0, 8.5);
surface.add(windG);

export const rotor = new THREE.Group();
rotor.position.set(0, 14.4, 2.3);
windG.add(rotor);

let towerGroup = (function () {
  const b = new Batch();
  b.addBox(5.4, 0.5, 5.4, K.concD, 0, 0, 0);
  b.addCylinder(2.1, 12.8, TERRA, 0, 0.5, 0, 10, 1.2);
  for (let i = 0; i < 6; i++)
    b.addCylinder(2.1 - i * 0.15, 0.22, K.stoneL, 0, 1.2 + i * 2.1, 0, 10, 2.0 - i * 0.15);
  b.addBox(1.2, 2.0, 0.2, K.woodD, 0, 0.5, 2.0);
  b.addBox(0.7, 1.4, 0.1, K.wood, 0, 0.5, 2.1);
  b.addCylinder(1.7, 1.4, K.wood, 0, 13.3, 0, 10, 1.4);
  b.addCone(1.9, 1.8, K.roofD, 0, 14.6, 0, 10);
  b.addBox(1.7, 1.6, 2.6, K.steelD, 0, 13.5, 1.2);
  b.addBox(0.25, 0.7, 0.25, K.black, 0, 15.0, -0.2);
  b.addBox(1.4, 0.5, 0.1, K.black, 0, 13.9, 2.5);
  const g = new THREE.Group();
  g.name = 'windmill_tower_procedural';
  b.build(g);
  windG.add(g);
  return g;
})();

let rotorMeshGroup = (function () {
  const r = new Batch();
  r.addGeometry(cylG(0.55, 10), K.steelD, 0, 0, 0, [0.55, 1.1, 0.55], [Math.PI / 2, 0, 0]);
  r.addGeometry(coneG(8), K.white, 0, 0, 0.95, [0.5, 0.9, 0.5], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    r.addGeometry(
      GX.box,
      [K.white, K.conc][i % 2],
      Math.cos(a) * 1.55,
      Math.sin(a) * 1.55,
      0.1,
      [0.34, 2.1, 0.07],
      [0, 0, a - Math.PI / 2],
    );
    r.addGeometry(
      GX.box,
      K.steel,
      Math.cos(a) * 0.62,
      Math.sin(a) * 0.62,
      0.1,
      [0.14, 0.9, 0.12],
      [0, 0, a - Math.PI / 2],
    );
  }
  const g = new THREE.Group();
  g.name = 'windmill_rotor_procedural';
  r.build(g);
  rotor.add(g);
  return g;
})();

export function upgradeWindmillToGlb() {
  if (hasLote3Glb('windmill_tower') && towerGroup.name !== 'lote3_windmill_tower') {
    const nextTower = createLote3Instance('windmill_tower');
    if (nextTower) {
      windG.remove(towerGroup);
      windG.add(nextTower);
      towerGroup = nextTower;
    }
  }
  if (hasLote3Glb('windmill_rotor') && rotorMeshGroup.name !== 'lote3_windmill_rotor') {
    const nextRotor = createLote3Instance('windmill_rotor');
    if (nextRotor) {
      rotor.remove(rotorMeshGroup);
      rotor.add(nextRotor);
      rotor.position.set(0, 14.04, 2.41);
      rotorMeshGroup = nextRotor;
    }
  }
}
