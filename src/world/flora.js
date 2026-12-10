/* Flora: árvores facetadas, pomar 25×40, bambuzal 25×25, silvicultura 25×25, apiário e capim. */
import { R, rr } from '../core/random.js';
import { K, PAL } from '../config/palette.js';
import { TG } from '../data/terrain.js';
import { surfaceBatch, free, inLand } from './terrain.js';
import { surface } from './scene.js';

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

const floraBatch = new surfaceBatch.constructor();
let treeCount = 0;

/* silvicultura energética 25 × 25 m (plan/site.json: x 13..38, z -73..-48 · eucalipto 3×2 m) */
for (let x = 14.5; x <= 37; x += 3.0) {
  for (let z = -72; z <= -49; z += 2.2) {
    const ex = x + rr(-0.45, 0.45);
    const ez = z + rr(-0.45, 0.45);
    if (R() < 0.86) {
      if (R() < 0.12) pine(floraBatch, ex, ez);
      else euca(floraBatch, ex, ez);
      treeCount++;
    }
  }
}

/* bambuzal 25 × 25 m (plan/site.json: x -12..13, z -73..-48 · touceiras altas com nós) */
for (let x = -11; x <= 12; x += 2.0) {
  for (let z = -72; z <= -49; z += 2.0) {
    if (R() < 0.14) continue;
    const bx = x + rr(-0.45, 0.45);
    const bz = z + rr(-0.45, 0.45);
    const bh = rr(9, 13.5);
    const bc = [K.grass3, K.grass, PAL.flora.sage][(R() * 3) | 0];
    floraBatch.addCylinder(0.2, bh, bc, bx, 0, bz, 5, 0.12);
    for (let nd = 2; nd < bh - 0.4; nd += 2.5)
      floraBatch.addCylinder(0.25, 0.13, K.tuft, bx, nd, bz, 5);
    floraBatch.addSphere(1.0, K.grass2, bx, bh + 0.2, bz, 1.0, 1.7, 1.0);
    if (R() < 0.45)
      floraBatch.addSphere(
        0.7,
        K.grass3,
        bx + rr(-0.5, 0.5),
        bh - 2.2,
        bz + rr(-0.5, 0.5),
        1.0,
        1.5,
        1.0,
      );
  }
}

/* pomar 25 × 40 m (plan/site.json: x -37..-12, z -69.5..-29.5 · fora da projeção do bunker) */
for (let x = -35; x <= -14; x += 4.2) {
  for (let z = -67.5; z <= -32; z += 4.4) {
    fruit(floraBatch, x + rr(-0.6, 0.6), z + rr(-0.6, 0.6));
    treeCount++;
  }
}

/* faixa de mata na borda leste (fora da porteira z -6..6 e dos lotes) */
for (let z = -70; z <= 72; z += 3.8) {
  const tx = -47.8 + rr(-0.5, 0.5);
  const tz = z + rr(-0.9, 0.9);
  if (Math.abs(tz) < 6.5) continue;
  if (free(tx, tz, 0.4)) {
    if (R() < 0.5) tree(floraBatch, tx, tz, rr(0.85, 1.2));
    else pine(floraBatch, tx, tz);
    treeCount++;
  }
}

/* árvores soltas nos espaços livres (respeitando recuos e afastamento das quadras/núcleo) */
for (let tries = 0; tries < 360 && treeCount < 420; tries++) {
  const rx = rr(-46, 41);
  const rz = rr(-72, 72);
  if (!free(rx, rz, 2.6)) continue;
  if (R() < 0.3) fruit(floraBatch, rx, rz);
  else tree(floraBatch, rx, rz, rr(0.8, 1.15));
  treeCount++;
}

/* mata ciliar na margem oeste do córrego (x = 49,2 · fora da tomada do engenho z 5..16) */
for (let z = -72; z <= 72; z += 5.5) {
  if (z > 4 && z < 17) continue;
  if (inLand(49.2, z)) tree(floraBatch, 49.2, z + rr(-1, 1), rr(0.5, 0.65));
}

/* tufos de capim, flores e rochas nas áreas livres */
for (let i = 0; i < 640; i++) {
  const tx2 = rr(-48, 42);
  const tz2 = rr(-73, 73);
  if (!free(tx2, tz2, 0.5)) continue;
  for (let sp = 0; sp < 3; sp++)
    floraBatch.addCone(
      rr(0.14, 0.2),
      rr(0.5, 0.9),
      [K.tuft, K.grass2, PAL.flora.deepForest][sp],
      tx2 + rr(-0.3, 0.3),
      0,
      tz2 + rr(-0.3, 0.3),
      3,
    );
}
for (let i = 0; i < 240; i++) {
  const fx = rr(-48, 42);
  const fz = rr(-73, 73);
  if (!free(fx, fz, 0.5)) continue;
  floraBatch.addCylinder(0.04, 0.5, K.tuft, fx, 0, fz, 3);
  floraBatch.addSphere(
    1,
    [K.white, PAL.neon.yellow, PAL.animal.pigPink, PAL.flora.purple, K.orange][i % 5],
    fx,
    0.6,
    fz,
    0.17,
    0.17,
    0.17,
  );
}
for (let i = 0; i < 48; i++) {
  const kx = rr(-48, 42);
  const kz = rr(-73, 73);
  if (!free(kx, kz, 1)) continue;
  floraBatch.addSphere(
    1,
    [K.rock, K.stone, K.stoneD][i % 3],
    kx,
    0.3,
    kz,
    rr(0.5, 1.1),
    rr(0.4, 0.7),
    rr(0.5, 1.1),
  );
}

/* apiário: 6 colmeias Langstroth na borda leste do pomar (x -45..-40, z -48..-42) */
for (let cv = 0; cv < 6; cv++) {
  const cx = -44.2 + (cv % 3) * 1.6;
  const cz = -46.8 + ((cv / 3) | 0) * 2.6;
  floraBatch.addBox(0.7, 0.5, 0.1, K.woodD, cx, 0.0, cz);
  [0, 1, 2].forEach(function (l) {
    floraBatch.addBox(
      0.95,
      0.34,
      0.85,
      [PAL.neon.yellow, PAL.light.warmGlow, K.ocre][(l + cv) % 3],
      cx,
      0.5 + l * 0.36,
      cz,
    );
  });
  floraBatch.addBox(1.05, 0.12, 0.95, K.conc, cx, 1.58, cz);
  floraBatch.addBox(0.5, 0.05, 0.07, K.black, cx, 0.62, cz + 0.45);
  floraBatch.addBox(0.7, 0.14, 0.5, K.woodD, cx, 0.0, cz + 0.2);
}
for (let i = 0; i < 14; i++) {
  floraBatch.addCylinder(0.04, 0.8, K.tuft, rr(-45.5, -39.5), 0, rr(-49, -41.5), 3);
}
floraBatch.build(surface);
