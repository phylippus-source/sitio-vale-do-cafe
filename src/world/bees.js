/* Abelhas do apiário (x -45..-40, z -48..-42) com modelo .glb e fallback procedural. */
import * as THREE from 'three';
import { rr } from '../core/random.js';
import { Batch } from '../core/Batch.js';
import { K, PAL } from '../config/palette.js';
import { surface } from './scene.js';
import { createFaunaInstance, hasFaunaGlb } from './faunaLoader.js';

function beeProceduralMesh() {
  const b = new Batch();
  b.addBox(0.18, 0.1, 0.1, PAL.neon.yellow, 0, -0.05, 0);
  b.addBox(0.06, 0.11, 0.11, K.black, -0.02, -0.055, 0);
  b.addBox(0.1, 0.02, 0.24, K.white, 0, 0.05, 0);
  const g = new THREE.Group();
  b.build(g);
  return g;
}

export const beeList = [];
const proceduralBee = beeProceduralMesh();

(function () {
  for (let i = 0; i < 6; i++) {
    const cx = -44.2 + (i % 3) * 1.6;
    const cz = -46.8 + ((i / 3) | 0) * 2.6;
    const sc = rr(0.85, 1.15);
    const g = createFaunaInstance('bee', { scale: sc }) || proceduralBee.clone(true);
    if (g.name !== 'fauna_bee') g.scale.setScalar(sc);
    surface.add(g);
    beeList.push({
      g: g,
      scale: sc,
      cx: cx,
      cz: cz,
      r: rr(0.45, 0.95),
      a: rr(0, 6.28),
      sp: rr(1.8, 2.8) * (i % 2 ? -1 : 1),
      baseY: rr(1.65, 2.15),
    });
  }
})();

export function upgradeBeesToGlb() {
  beeList.forEach(function (be) {
    if (!hasFaunaGlb('bee')) return;
    if (be.g && be.g.name === 'fauna_bee') return;
    const next = createFaunaInstance('bee', { scale: be.scale });
    if (!next) return;
    if (be.g) {
      next.position.copy(be.g.position);
      next.rotation.copy(be.g.rotation);
      surface.remove(be.g);
    }
    surface.add(next);
    be.g = next;
  });
}
