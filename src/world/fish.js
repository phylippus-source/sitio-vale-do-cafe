/* Peixes triangulares da lagoa. */
import * as THREE from 'three';
import { rr } from '../core/random.js';
import { coneG } from '../core/geometries.js';
import { Batch } from '../core/Batch.js';
import { K, PAL } from '../config/palette.js';
import { TANKS } from '../data/sisteminha.js';
import { surface } from './scene.js';
import { pondX, pondZ } from './terrain.js';
import { createFaunaInstance, hasFaunaGlb } from './faunaLoader.js';

/* ================= PEIXES TRIANGULARES NA LAGOA ================= */
export const fishList = [];
(function () {
  const b = new Batch();
  b.addGeometry(coneG(3), K.orange, 0.15, 0.1, 0, [0.28, 0.9, 0.14], [0, 0, -Math.PI / 2]);
  b.addGeometry(coneG(3), PAL.light.warmGlow, -0.6, 0.1, 0, [0.22, 0.4, 0.1], [0, 0, Math.PI / 2]);
  const f1 = new THREE.Group();
  b.build(f1);
  const b2 = new Batch();
  b2.addGeometry(coneG(3), K.white, 0.15, 0.1, 0, [0.28, 0.9, 0.14], [0, 0, -Math.PI / 2]);
  b2.addGeometry(coneG(3), K.glass, -0.6, 0.1, 0, [0.22, 0.4, 0.1], [0, 0, Math.PI / 2]);
  const f2 = new THREE.Group();
  b2.build(f2);
  const proceduralFish = { fish_koi: f1, fish_silver: f2 };

  function buildFishGroup(kind, scale) {
    const glb = createFaunaInstance(kind, { scale: scale });
    if (glb) return glb;
    const g = proceduralFish[kind].clone(true);
    g.scale.setScalar(scale);
    return g;
  }

  for (let i = 0; i < 8; i++) {
    const kind = i % 2 ? 'fish_silver' : 'fish_koi';
    const sc = rr(0.9, 1.3);
    const g = buildFishGroup(kind, sc);
    surface.add(g);
    fishList.push({
      g: g,
      kind: kind,
      scale: sc,
      cx: pondX,
      cz: pondZ,
      r: rr(1.8, 5.2),
      a: rr(0, 6.28),
      sp: rr(0.28, 0.62) * (i % 3 === 0 ? -1 : 1),
      y: 0.42,
    });
  }
  TANKS.forEach(function (tk) {
    for (let j = 0; j < 4; j++) {
      const kind = j % 2 ? 'fish_silver' : 'fish_koi';
      const sc = rr(0.7, 0.95);
      const g2 = buildFishGroup(kind, sc);
      surface.add(g2);
      fishList.push({
        g: g2,
        kind: kind,
        scale: sc,
        cx: tk.x,
        cz: tk.z,
        r: rr(0.7, 1.7),
        a: rr(0, 6.28),
        sp: rr(0.5, 0.9) * (j % 2 ? -1 : 1),
        y: 0.9,
      });
    }
  });
})();

export function upgradeFishToGlb() {
  fishList.forEach(function (fh) {
    if (!hasFaunaGlb(fh.kind)) return;
    if (fh.g && fh.g.name === 'fauna_' + fh.kind) return;
    const next = createFaunaInstance(fh.kind, { scale: fh.scale });
    if (!next) return;
    if (fh.g) {
      next.position.copy(fh.g.position);
      next.rotation.copy(fh.g.rotation);
      surface.remove(fh.g);
    }
    surface.add(next);
    fh.g = next;
  });
}
