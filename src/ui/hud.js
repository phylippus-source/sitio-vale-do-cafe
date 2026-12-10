/* HUD da 1ª pessoa (nome do ambiente) e placas das portas. */
import * as THREE from 'three';
import { GF } from '../config/dimensions.js';
import { ROOMS } from '../data/rooms.js';
import { $ } from '../app/page.js';
import { barnG } from '../world/engenho.js';
import { casaG, casaUp } from '../world/casa/base.js';
import { walker } from '../app/state.js';

/* ================= HUD DA 1ª PESSOA E PLACAS DE PORTA ================= */
function roomAt(x, z, lvl) {
  for (let i = 0; i < ROOMS.length; i++) {
    const r = ROOMS[i];
    if (r[5] === lvl && x >= r[1] && x <= r[3] && z >= r[2] && z <= r[4]) return r;
  }
  return null;
}
let hudEl = null;
let hudLast = '';
export function fpHud() {
  hudEl = hudEl || $('#fp-hud');
  const r = roomAt(walker.x, walker.z, walker.lvl),
    t = r ? r[0] + ' · ' + Math.round((r[3] - r[1]) * (r[4] - r[2])) + ' m²' : 'Sítio Vale do Café';
  if (t !== hudLast) {
    hudLast = t;
    hudEl.textContent = t;
  }
}
export const PLQ = [];
function plaque(parent, txt, x, y, z, ry) {
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 64;
  const c = cv.getContext('2d');
  c.fillStyle = '#2b1d12';
  c.fillRect(0, 0, 256, 64);
  c.strokeStyle = '#d4a24a';
  c.lineWidth = 4;
  c.strokeRect(3, 3, 250, 58);
  c.fillStyle = '#f6e7c3';
  c.font = 'bold 26px Georgia, serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(txt, 128, 34);
  const tex = new THREE.CanvasTexture(cv);
  tex.encoding = THREE.sRGBEncoding;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(1.0, 0.25),
    new THREE.MeshBasicMaterial({ map: tex }),
  );
  m.position.set(x, y, z);
  m.rotation.y = ry || 0;
  m.visible = false;
  parent.add(m);
  PLQ.push(m);
}
/* casa: placas nas portas internas (coordenadas locais da casa 25 × 20 m) */
plaque(casaG, 'CAPELA', -7.25, GF + 3.05, 7.4, Math.PI / 2);
plaque(casaG, 'ESCRITÓRIO', 7.25, GF + 3.05, 6.0, -Math.PI / 2);
plaque(casaG, 'PISCINA', 12.15, GF + 3.05, 5.9, -Math.PI / 2);
plaque(casaG, 'SALA DE JANTAR', 0, GF + 3.3, -4.8, 0);
plaque(casaG, 'COZINHA', -7.25, GF + 3.05, -7.0, Math.PI / 2);
plaque(casaG, 'DESPENSA', 7.25, GF + 3.05, -7.5, -Math.PI / 2);
plaque(casaG, 'BANHEIROS', 7.25, GF + 3.05, -2.5, -Math.PI / 2);
plaque(casaUp, 'CORREDOR DAS SUÍTES', 0, 3.2, 4.8, 0);
plaque(casaUp, 'SALA ÍNTIMA', 0, 3.2, -0.2, 0);
plaque(barnG, 'ENGENHO 1850', -6.0, 4.2, 4.4, Math.PI);
plaque(barnG, 'OFICINA', 3.0, 4.2, 4.4, Math.PI);
