/* Flora: árvores, pomar, bambuzal, silvicultura, apiário, capim, flores e rochas (InstancedMesh .glb + fallback procedural). */
import * as THREE from 'three';
import { R, rr } from '../core/random.js';
import { K, PAL } from '../config/palette.js';
import { TG } from '../data/terrain.js';
import { surfaceBatch, free, inLand } from './terrain.js';
import { surface } from './scene.js';
import { buildFloraInstancedGroup, hasFloraGlb } from './floraLoader.js';

function tree(b, x, z, s) {
  const g = TG[(R() * 3) | 0];
  const h = rr(3.2, 4.6) * s;
  const cr = rr(2.4, 3.4) * s;
  b.addCylinder(0.34 * s, h, [K.soil, K.woodD, PAL.wood.oak][(R() * 3) | 0], x, 0, z, 6, 0.24 * s);
  b.addSphere(cr, g[0], x, h + cr * 0.55, z, 1, 0.9, 1);
  b.addSphere(
    cr * 0.78,
    g[1],
    x + rr(-0.9, 0.9) * s,
    h + cr * 1.1,
    z + rr(-0.9, 0.9) * s,
    1,
    0.9,
    1,
  );
  b.addSphere(
    cr * 0.55,
    g[2],
    x + rr(-0.8, 0.8) * s,
    h + cr * 1.55,
    z + rr(-0.8, 0.8) * s,
    1,
    0.9,
    1,
  );
}
function fruit(b, x, z) {
  const h = rr(2.0, 2.6);
  const cr = rr(1.7, 2.2);
  const col = [K.orange, K.yellow, K.red, PAL.neon.amber][(R() * 4) | 0];
  b.addCylinder(0.26, h, K.woodD, x, 0, z, 6, 0.2);
  b.addSphere(cr, PAL.flora.leafGreen, x, h + cr * 0.5, z, 1, 0.85, 1);
  b.addSphere(cr * 0.62, PAL.flora.cropGreenC, x + 0.5, h + cr * 0.95, z - 0.4, 1, 0.85, 1);
  for (let f = 0; f < 5; f++)
    b.addSphere(1, col, x + rr(-1.5, 1.5), h + cr * rr(0.2, 0.8), z + rr(-1.5, 1.5), 0.2, 0.2, 0.2);
}
function euca(b, x, z) {
  const h = rr(11, 15);
  const cr = rr(1.7, 2.5);
  const gc = [PAL.flora.eucalyptus, K.green, PAL.flora.deepForest][(R() * 3) | 0];
  b.addCylinder(0.34, h, [K.stoneL, PAL.light.cream][(R() * 2) | 0], x, 0, z, 5, 0.2);
  b.addSphere(cr, gc, x, h, z, 1, 1.9, 1);
  b.addSphere(
    cr * 0.7,
    PAL.flora.sage,
    x + rr(-0.8, 0.8),
    h + cr * 1.3,
    z + rr(-0.8, 0.8),
    1,
    1.6,
    1,
  );
}
function pine(b, x, z) {
  const h = rr(7, 10);
  b.addCylinder(0.3, h * 0.4, K.woodD, x, 0, z, 5);
  for (let i = 0; i < 4; i++)
    b.addCone(
      2.3 - i * 0.5,
      3.2,
      [PAL.flora.deepForest, K.green, PAL.flora.leafGreen][i % 3],
      x,
      h * 0.28 + i * 1.9,
      z,
      6,
    );
}
function bambooProcedural(b, x, z) {
  const bh = rr(9, 13.5);
  const bc = [K.grass3, K.grass, PAL.flora.sage][(R() * 3) | 0];
  b.addCylinder(0.2, bh, bc, x, 0, z, 5, 0.12);
  for (let nd = 2; nd < bh - 0.4; nd += 2.5) b.addCylinder(0.25, 0.13, K.tuft, x, nd, z, 5);
  b.addSphere(1.0, K.grass2, x, bh + 0.2, z, 1.0, 1.7, 1.0);
  if (R() < 0.45)
    b.addSphere(0.7, K.grass3, x + rr(-0.5, 0.5), bh - 2.2, z + rr(-0.5, 0.5), 1.0, 1.5, 1.0);
}
function grassProcedural(b, x, z) {
  for (let sp = 0; sp < 3; sp++)
    b.addCone(
      rr(0.14, 0.2),
      rr(0.5, 0.9),
      [K.tuft, K.grass2, PAL.flora.deepForest][sp],
      x + rr(-0.3, 0.3),
      0,
      z + rr(-0.3, 0.3),
      3,
    );
}
function flowerProcedural(b, x, z, idx) {
  b.addCylinder(0.04, 0.5, K.tuft, x, 0, z, 3);
  b.addSphere(
    1,
    [K.white, PAL.neon.yellow, PAL.animal.pigPink, PAL.flora.purple, K.orange][idx % 5],
    x,
    0.6,
    z,
    0.17,
    0.17,
    0.17,
  );
}
function rockProcedural(b, x, z, sx, sy, sz, idx) {
  b.addSphere(1, [K.rock, K.stone, K.stoneD][idx % 3], x, 0.3, z, sx, sy, sz);
}
function beehiveProcedural(b, x, z, idx) {
  b.addBox(0.7, 0.5, 0.1, K.woodD, x, 0.0, z);
  [0, 1, 2].forEach(function (l) {
    b.addBox(
      0.95,
      0.34,
      0.85,
      [PAL.neon.yellow, PAL.light.warmGlow, K.ocre][(l + idx) % 3],
      x,
      0.5 + l * 0.36,
      z,
    );
  });
  b.addBox(1.05, 0.12, 0.95, K.conc, x, 1.58, z);
  b.addBox(0.5, 0.05, 0.07, K.black, x, 0.62, z + 0.45);
  b.addBox(0.7, 0.14, 0.5, K.woodD, x, 0.0, z + 0.2);
}

const placements = {
  tree_native_a: [],
  tree_native_b: [],
  tree_fruit: [],
  tree_eucalyptus: [],
  tree_pine: [],
  bamboo_giant_clump: [],
  bamboo_giant_single_curved: [],
  grass_tuft: [],
  flower_patch: [],
  rock_a: [],
  rock_b: [],
  beehive_langstroth: [],
};

function addPlacement(key, entry) {
  placements[key].push(entry);
}

let treeCount = 0;

/* silvicultura energética 25 × 25 m (plan/site.json: x 13..38, z -73..-48 · eucalipto 3×2 m) */
for (let x = 14.5; x <= 37; x += 3.0) {
  for (let z = -72; z <= -49; z += 2.2) {
    const ex = x + rr(-0.45, 0.45);
    const ez = z + rr(-0.45, 0.45);
    if (R() < 0.86) {
      const key = R() < 0.12 ? 'tree_pine' : 'tree_eucalyptus';
      addPlacement(key, { x: ex, y: 0, z: ez, ry: rr(0, 6.28), scale: rr(0.88, 1.12) });
      treeCount++;
    }
  }
}

/* bambuzal 25 × 25 m (plan/site.json: x -12..13, z -73..-48 · espaçamento ajustado para touceiras .glb) */
for (let x = -10.5; x <= 11.5; x += 4.2) {
  for (let z = -71; z <= -50; z += 4.2) {
    if (R() < 0.12) continue;
    const bx = x + rr(-0.6, 0.6);
    const bz = z + rr(-0.6, 0.6);
    const key = R() < 0.55 ? 'bamboo_giant_clump' : 'bamboo_giant_single_curved';
    addPlacement(key, { x: bx, y: 0, z: bz, ry: rr(0, 6.28), scale: rr(0.85, 1.1) });
  }
}

/* pomar 25 × 40 m (plan/site.json: x -37..-12, z -69.5..-29.5 · fora da projeção do bunker) */
for (let x = -35; x <= -14; x += 4.2) {
  for (let z = -67.5; z <= -32; z += 4.4) {
    addPlacement('tree_fruit', {
      x: x + rr(-0.6, 0.6),
      y: 0,
      z: z + rr(-0.6, 0.6),
      ry: rr(0, 6.28),
      scale: rr(0.9, 1.1),
    });
    treeCount++;
  }
}

/* faixa de mata na borda leste (fora da porteira z -6..6 e dos lotes) */
for (let z = -70; z <= 72; z += 3.8) {
  const tx = -47.8 + rr(-0.5, 0.5);
  const tz = z + rr(-0.9, 0.9);
  if (Math.abs(tz) < 6.5) continue;
  if (free(tx, tz, 0.4)) {
    if (R() < 0.5) {
      addPlacement(R() < 0.5 ? 'tree_native_a' : 'tree_native_b', {
        x: tx,
        y: 0,
        z: tz,
        ry: rr(0, 6.28),
        scale: rr(0.85, 1.2),
      });
    } else {
      addPlacement('tree_pine', { x: tx, y: 0, z: tz, ry: rr(0, 6.28), scale: rr(0.85, 1.1) });
    }
    treeCount++;
  }
}

/* árvores soltas nos espaços livres (respeitando recuos e afastamento das quadras/núcleo) */
for (let tries = 0; tries < 360 && treeCount < 420; tries++) {
  const rx = rr(-46, 41);
  const rz = rr(-72, 72);
  if (!free(rx, rz, 2.6)) continue;
  if (R() < 0.3) {
    addPlacement('tree_fruit', { x: rx, y: 0, z: rz, ry: rr(0, 6.28), scale: rr(0.9, 1.1) });
  } else {
    addPlacement(R() < 0.5 ? 'tree_native_a' : 'tree_native_b', {
      x: rx,
      y: 0,
      z: rz,
      ry: rr(0, 6.28),
      scale: rr(0.8, 1.15),
    });
  }
  treeCount++;
}

/* mata ciliar na margem oeste do córrego (x = 49,2 · fora da tomada do engenho z 5..16) */
for (let z = -72; z <= 72; z += 5.5) {
  if (z > 4 && z < 17) continue;
  if (inLand(49.2, z)) {
    addPlacement(R() < 0.5 ? 'tree_native_a' : 'tree_native_b', {
      x: 49.2,
      y: 0,
      z: z + rr(-1, 1),
      ry: rr(0, 6.28),
      scale: rr(0.5, 0.65),
    });
  }
}

/* tufos de capim, flores e rochas (contagem calibrada para compensar Lote 2 no mobile Adreno 610) */
for (let i = 0; i < 420; i++) {
  const tx2 = rr(-48, 42);
  const tz2 = rr(-73, 73);
  if (!free(tx2, tz2, 0.5)) continue;
  addPlacement('grass_tuft', { x: tx2, y: 0, z: tz2, ry: rr(0, 6.28), scale: rr(0.9, 1.3) });
}
for (let i = 0; i < 180; i++) {
  const fx = rr(-48, 42);
  const fz = rr(-73, 73);
  if (!free(fx, fz, 0.5)) continue;
  addPlacement('flower_patch', {
    x: fx,
    y: 0,
    z: fz,
    ry: rr(0, 6.28),
    scale: rr(0.9, 1.2),
    idx: i,
  });
}
for (let i = 0; i < 48; i++) {
  const kx = rr(-48, 42);
  const kz = rr(-73, 73);
  if (!free(kx, kz, 1)) continue;
  const key = i % 2 === 0 ? 'rock_a' : 'rock_b';
  const sx = rr(0.5, 1.1);
  const sy = rr(0.4, 0.7);
  const sz = rr(0.5, 1.1);
  addPlacement(key, { x: kx, y: 0, z: kz, ry: rr(0, 6.28), scale: [sx, sy, sz], idx: i });
}

/* apiário: 6 colmeias Langstroth na borda leste do pomar (x -45..-40, z -48..-42) */
for (let cv = 0; cv < 6; cv++) {
  const cx = -44.2 + (cv % 3) * 1.6;
  const cz = -46.8 + ((cv / 3) | 0) * 2.6;
  addPlacement('beehive_langstroth', { x: cx, y: 0, z: cz, ry: 0, scale: 1, idx: cv });
}
for (let i = 0; i < 14; i++) {
  addPlacement('grass_tuft', {
    x: rr(-45.5, -39.5),
    y: 0,
    z: rr(-49, -41.5),
    ry: rr(0, 6.28),
    scale: 1,
  });
}

function buildProceduralBatchForKeys(keys) {
  const b = new surfaceBatch.constructor();
  keys.forEach(function (key) {
    const list = placements[key];
    if (!list || list.length === 0) return;
    list.forEach(function (p, idx) {
      if (key === 'tree_native_a' || key === 'tree_native_b') tree(b, p.x, p.z, p.scale);
      else if (key === 'tree_fruit') fruit(b, p.x, p.z);
      else if (key === 'tree_eucalyptus') euca(b, p.x, p.z);
      else if (key === 'tree_pine') pine(b, p.x, p.z);
      else if (key === 'bamboo_giant_clump' || key === 'bamboo_giant_single_curved') {
        bambooProcedural(b, p.x, p.z);
      } else if (key === 'grass_tuft') grassProcedural(b, p.x, p.z);
      else if (key === 'flower_patch') flowerProcedural(b, p.x, p.z, p.idx != null ? p.idx : idx);
      else if (key === 'rock_a' || key === 'rock_b') {
        rockProcedural(
          b,
          p.x,
          p.z,
          p.scale[0],
          p.scale[1],
          p.scale[2],
          p.idx != null ? p.idx : idx,
        );
      } else if (key === 'beehive_langstroth') {
        beehiveProcedural(b, p.x, p.z, p.idx != null ? p.idx : idx);
      }
    });
  });
  const g = new THREE.Group();
  g.name = 'flora_procedural_fallback';
  b.build(g);
  return g;
}

let activeFloraGroup = buildProceduralBatchForKeys(Object.keys(placements));
surface.add(activeFloraGroup);

export function upgradeFloraToGlb() {
  const keys = Object.keys(placements);
  if (!keys.some(hasFloraGlb)) return;

  const nextGroup = new THREE.Group();
  nextGroup.name = 'flora_root';
  const fallbackKeys = [];

  keys.forEach(function (key) {
    const list = placements[key];
    if (!list || list.length === 0) return;
    if (hasFloraGlb(key)) {
      const instGroup = buildFloraInstancedGroup(key, list);
      if (instGroup) nextGroup.add(instGroup);
    } else {
      fallbackKeys.push(key);
    }
  });

  if (fallbackKeys.length > 0) {
    nextGroup.add(buildProceduralBatchForKeys(fallbackKeys));
  }

  surface.remove(activeFloraGroup);
  surface.add(nextGroup);
  activeFloraGroup = nextGroup;
}
