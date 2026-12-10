/* Animais em baixo-poli (porcos, galinhas e cabras) e seus passeios. */
import * as THREE from 'three';
import { R, rr } from '../core/random.js';
import { GX, coneG } from '../core/geometries.js';
import { Batch } from '../core/Batch.js';
import { K, PAL } from '../config/palette.js';
import { surface } from './scene.js';
import { createFaunaInstance, hasFaunaGlb } from './faunaLoader.js';

/* ================= ANIMAIS EM BAIXO-POLI (porcos, galinhas, cabras) ================= */
function animalMesh(kind) {
  const b = new Batch();
  if (kind === 'pig') {
    b.addBox(1.5, 0.9, 0.85, K.pink, 0, 0.5, 0);
    b.addBox(0.6, 0.65, 0.7, K.pink, 0.9, 0.62, 0);
    b.addBox(0.28, 0.28, 0.4, PAL.animal.pigPink, 1.25, 0.7, 0);
    b.addGeometry(GX.ico0, PAL.animal.pigPink, -0.78, 0.85, 0, [0.12, 0.12, 0.12]);
    [
      [-0.5, -0.3],
      [-0.5, 0.3],
      [0.5, -0.3],
      [0.5, 0.3],
    ].forEach(function (l) {
      b.addCylinder(0.11, 0.5, PAL.animal.pigPink, l[0], 0, l[1], 6);
    });
    b.addBox(0.1, 0.22, 0.15, PAL.animal.pigPink, 0.95, 1.18, -0.25);
    b.addBox(0.1, 0.22, 0.15, PAL.animal.pigPink, 0.95, 1.18, 0.25);
    b.addBox(0.07, 0.07, 0.07, K.black, 1.2, 0.88, -0.2);
    b.addBox(0.07, 0.07, 0.07, K.black, 1.2, 0.88, 0.2);
  } else if (kind === 'hen') {
    b.addBox(0.45, 0.4, 0.36, K.white, 0, 0.32, 0);
    b.addBox(0.22, 0.3, 0.24, K.white, 0.26, 0.55, 0);
    b.addGeometry(coneG(3), K.yellow, 0.43, 0.62, 0, [0.07, 0.16, 0.07], [0, 0, -Math.PI / 2]);
    b.addGeometry(GX.ico0, K.red, 0.3, 0.84, 0, [0.07, 0.08, 0.05]);
    b.addGeometry(
      coneG(3),
      K.white,
      -0.28,
      0.55,
      0,
      [0.18, 0.34, 0.2],
      [0, 0, (Math.PI / 2) * 1.15],
    );
    b.addCylinder(0.025, 0.25, K.yellow, 0, 0.0, -0.1, 4);
    b.addCylinder(0.025, 0.25, K.yellow, 0, 0.0, 0.1, 4);
  } else {
    b.addBox(1.2, 0.7, 0.5, K.stoneL, 0, 0.7, 0);
    b.addBox(0.4, 0.6, 0.38, K.stone, 0.7, 1.1, 0);
    b.addBox(0.25, 0.22, 0.3, K.stoneD, 0.95, 1.15, 0);
    b.addGeometry(coneG(3), PAL.animal.horn, 0.8, 1.62, -0.1, [0.07, 0.28, 0.07]);
    b.addGeometry(coneG(3), PAL.animal.horn, 0.8, 1.62, 0.1, [0.07, 0.28, 0.07]);
    b.addGeometry(GX.ico0, PAL.animal.horn, 0.82, 0.85, 0, [0.08, 0.22, 0.08]);
    [
      [-0.45, -0.16],
      [-0.45, 0.16],
      [0.45, -0.16],
      [0.45, 0.16],
    ].forEach(function (l) {
      b.addCylinder(0.07, 0.7, PAL.animal.horn, l[0], 0, l[1], 5);
    });
    b.addGeometry(coneG(3), K.stoneD, -0.7, 1.0, 0, [0.1, 0.3, 0.1], [0, 0, (Math.PI / 2) * 1.2]);
  }
  const g = new THREE.Group();
  b.build(g);
  return g;
}
export const animals = [];
const proceduralTpl = {
  pig: animalMesh('pig'),
  hen: animalMesh('hen'),
  goat: animalMesh('goat'),
};

function buildAnimalGroup(kind) {
  return createFaunaInstance(kind) || proceduralTpl[kind].clone(true);
}

export function upgradeAnimalsToGlb() {
  animals.forEach(function (a) {
    if (!hasFaunaGlb(a.kind)) return;
    if (a.g && a.g.name === 'fauna_' + a.kind) return;
    const next = createFaunaInstance(a.kind);
    if (!next) return;
    if (a.g) {
      next.position.copy(a.g.position);
      next.rotation.copy(a.g.rotation);
      next.scale.copy(a.g.scale);
      surface.remove(a.g);
    }
    surface.add(next);
    a.g = next;
  });
}

(function () {
  const spec = [
    ['pig', 4, 1.0],
    ['hen', 10, 1.0],
    ['goat', 5, 1.0],
  ];
  spec.forEach(function (sp) {
    for (let i = 0; i < sp[1]; i++) {
      const g = buildAnimalGroup(sp[0]);
      const a = {
        g: g,
        kind: sp[0],
        cx: -40,
        cz: -18,
        rx: 1.0,
        rz: 1.0,
        baseY: 0.2,
        ph: rr(0, 6.28),
        sp: rr(0.18, 0.34) * (sp[0] === 'hen' ? 1.6 : 1) * (R() < 0.5 ? -1 : 1),
      };
      if (sp[0] === 'pig') {
        a.cx = rr(-38.8, -35.2);
        a.cz = rr(-19.2, -16.4);
        a.rx = rr(0.45, 1.0);
        a.rz = rr(0.45, 1.0);
        a.baseY = 0.58;
      }
      if (sp[0] === 'goat') {
        a.cx = rr(-46.0, -42.4);
        a.cz = rr(-19.2, -16.4);
        a.rx = rr(0.45, 1.0);
        a.rz = rr(0.45, 1.0);
        a.baseY = 0.58;
      }
      if (sp[0] === 'hen') {
        a.cx = rr(-28.4, -25.2);
        a.cz = rr(-13.0, -9.4);
        a.rx = rr(0.45, 0.85);
        a.rz = rr(0.45, 1.05);
        a.baseY = 0.12;
      }
      surface.add(g);
      animals.push(a);
    }
  });
})();
