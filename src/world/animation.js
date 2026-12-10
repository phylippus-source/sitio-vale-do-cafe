/* Animação do mundo: laço de `surface.userData.tick` (roda, rotor, animais, peixes, espuma, balizas e LEDs). */
import * as THREE from 'three';
import { rr } from '../core/random.js';
import { C } from '../core/color.js';
import { K, PAL } from '../config/palette.js';
import { surface } from './scene.js';
import { wheelSpin, WHEEL_POS, wheelWaterGroup, wheelWaterPulses } from './waterwheel.js';
import { rotor } from './windmill.js';
import { fishList } from './fish.js';
import { animals } from './animals.js';
import { beeList } from './bees.js';
import { beacons } from './yard.js';
import { foam, splash } from './foam.js';
import { BATTERY_RAMP, gravityBattery } from './sisteminha.js';

export const LOTE3_ANIM = {
  // Roda d'água overshot (Ø 5,0 m): velocidade angular em rad/s (0.35 rad/s ≈ 3,3 RPM)
  waterwheelRadPerSec: 0.35,
  // Velocidade do fluxo na calha, bicame, queda livre e canal de fuga (calibrado para acompanhar as pás)
  waterFlowSpeed: 1.2,
  // Bateria gravitacional (rampa 70,35°): frequência do ciclo completo sobe-desce (Hz)
  // 0.025 Hz = 40 segundos por ciclo completo (20 s descendo + 20 s subindo)
  gravityBatteryHz: 0.025,
  // Limites do curso do contrapeso na rampa (0.14 = topo, 0.82 = base)
  gravityMinU: 0.14,
  gravityMaxU: 0.82,
};

export const ledGroups = [];
let splashT = 0;
let wheelWaterT = 0;
const SEPARATION = { pig: 1.7, hen: 0.6, goat: 1.3 };

const _UP = new THREE.Vector3(0, 1, 0);
const _pTop = new THREE.Vector3();
const _pBot = new THREE.Vector3();
const _cDir = new THREE.Vector3();
const _COS_TILT = Math.cos(BATTERY_RAMP.tiltRad);
const _SIN_TILT = Math.sin(BATTERY_RAMP.tiltRad);

/* bateria gravitacional: contrapeso desliza entre gravityMinU e gravityMaxU com 2 cabos dinâmicos */
function tickGravityBattery(t) {
  const wg = gravityBattery.weightGroup;
  if (!wg) return;
  const uMid = (LOTE3_ANIM.gravityMinU + LOTE3_ANIM.gravityMaxU) * 0.5;
  const uAmp = (LOTE3_ANIM.gravityMaxU - LOTE3_ANIM.gravityMinU) * 0.5;
  const u = uMid + uAmp * Math.sin(t * LOTE3_ANIM.gravityBatteryHz * Math.PI * 2);
  const wy =
    BATTERY_RAMP.y1 +
    (BATTERY_RAMP.y2 - BATTERY_RAMP.y1) * u +
    _COS_TILT * BATTERY_RAMP.normalOffset;
  const wz =
    BATTERY_RAMP.z1 +
    (BATTERY_RAMP.z2 - BATTERY_RAMP.z1) * u +
    _SIN_TILT * BATTERY_RAMP.normalOffset;
  wg.position.set(BATTERY_RAMP.x, wy, wz);

  const eyeY = wy + _SIN_TILT * 1.12;
  const eyeZ = wz - _COS_TILT * 1.12;
  const topY = 17.55 + _COS_TILT * 0.41;
  const topZ = 44.28 + _SIN_TILT * 0.41;

  for (let i = 0; i < gravityBattery.cables.length; i++) {
    const c = gravityBattery.cables[i];
    const cx = BATTERY_RAMP.x + c.dx;
    _pTop.set(cx, topY, topZ);
    _pBot.set(cx, eyeY, eyeZ);
    _cDir.subVectors(_pBot, _pTop);
    const len = _cDir.length();
    if (len > 1e-4) {
      c.m.position.copy(_pTop).addScaledVector(_cDir, 0.5);
      _cDir.divideScalar(len);
      c.m.quaternion.setFromUnitVectors(_UP, _cDir);
      c.m.scale.set(1, len, 1);
    }
  }
}

/* fluxo contínuo de água nos canais ocos da roda d'água (.glb) */
function tickWheelWater(dt, s) {
  if (!wheelWaterGroup.visible) return;
  wheelWaterT += dt * LOTE3_ANIM.waterFlowSpeed * (0.4 + s.flow * 1.2) * 0.45;
  for (let i = 0; i < wheelWaterPulses.length; i++) {
    const p = wheelWaterPulses[i];
    const f = (p.phase + wheelWaterT) % 1;
    const val = p.start + (p.end - p.start) * f;
    if (p.axis === 'z') p.m.position.set(p.fixedA, p.fixedB, val);
    else if (p.axis === 'x') p.m.position.set(val, p.fixedA, p.fixedB);
    else p.m.position.set(p.fixedA, val, p.fixedB);
  }
}

/* espuma do córrego */
function tickFoam(dt, t, s) {
  for (let i = 0; i < foam.length; i++) {
    const f = foam[i];
    f.m.position.z += f.v * dt * (0.5 + s.flow);
    if (f.m.position.z > f.z1) f.m.position.z = f.z0;
    f.m.scale.x = 0.8 + Math.sin(t * 3 + i) * 0.25;
  }
}

/* respingos de cubos junto às pás: nascem em ritmo ligado à vazão e caem em arco */
function spawnSplash() {
  for (let k = 0; k < splash.length; k++)
    if (splash[k].life <= 0) {
      const p = splash[k];
      p.life = rr(0.5, 0.95);
      p.m.visible = true;
      p.m.position.set(WHEEL_POS.x + rr(-1.1, 1.1), -0.25, WHEEL_POS.z + rr(-1.2, 0.2));
      p.vx = rr(-0.8, 0.8);
      p.vy = rr(3.5, 6.5);
      p.vz = rr(-3, 1.5);
      break;
    }
}

function moveSplash(dt) {
  for (let j = 0; j < splash.length; j++) {
    const q = splash[j];
    if (q.life <= 0) continue;
    q.life -= dt;
    q.vy -= 14 * dt;
    q.m.position.x += q.vx * dt;
    q.m.position.y += q.vy * dt;
    q.m.position.z += q.vz * dt;
    q.m.rotation.x += dt * 5;
    q.m.rotation.y += dt * 4;
    const sc = Math.max(0.05, q.life * 1.4);
    q.m.scale.setScalar(Math.min(1, sc));
    if (q.life <= 0 || q.m.position.y < -0.55) {
      q.life = 0;
      q.m.visible = false;
    }
  }
}

function tickSplash(dt, s) {
  splashT += dt * (8 + s.flow * 18);
  while (splashT > 1) {
    splashT -= 1;
    spawnSplash();
  }
  moveSplash(dt);
}

/* peixes em círculo */
function tickFish(dt, t) {
  fishList.forEach(function (fh) {
    fh.a += fh.sp * dt;
    fh.g.position.set(
      fh.cx + Math.cos(fh.a) * fh.r,
      fh.y + Math.sin(t * 2 + fh.a * 3) * 0.02,
      fh.cz + Math.sin(fh.a) * fh.r,
    );
    fh.g.rotation.y = -fh.a + (fh.sp > 0 ? -Math.PI / 2 : Math.PI / 2);
  });
}

/* abelhas orbitando o apiário */
function tickBees(dt, t) {
  beeList.forEach(function (be) {
    be.a += be.sp * dt;
    const x = be.cx + Math.cos(be.a) * be.r,
      z = be.cz + Math.sin(be.a * 1.4) * be.r,
      dx = -Math.sin(be.a) * be.r * (be.sp > 0 ? 1 : -1),
      dz = Math.cos(be.a * 1.4) * be.r * 1.4 * (be.sp > 0 ? 1 : -1);
    be.g.position.set(x, be.baseY + Math.sin(t * 7 + be.a * 3) * 0.12, z);
    be.g.rotation.y = Math.atan2(-dz, dx);
  });
}

/* animais passeando */
function tickAnimals(dt, t) {
  animals.forEach(function (a) {
    a.ph += a.sp * dt;
    const x = a.cx + Math.cos(a.ph) * a.rx,
      z = a.cz + Math.sin(a.ph * 1.3) * a.rz,
      dx = -Math.sin(a.ph) * a.rx * (a.sp > 0 ? 1 : -1),
      dz = Math.cos(a.ph * 1.3) * a.rz * 1.3 * (a.sp > 0 ? 1 : -1);
    a.g.position.set(
      x,
      (a.baseY ?? 0.2) +
        Math.abs(Math.sin(t * (a.kind === 'hen' ? 9 : 4) + a.ph * 7)) *
          (a.kind === 'hen' ? 0.08 : 0.04),
      z,
    );
    a.g.rotation.y = Math.atan2(-dz, dx) * (a.sp > 0 ? 1 : 1);
  });
}

/* afastamento: animais da mesma espécie não se atravessam */
function separateAnimals() {
  for (let ia = 0; ia < animals.length; ia++)
    for (let ib = ia + 1; ib < animals.length; ib++) {
      const A = animals[ia],
        B = animals[ib];
      if (A.kind !== B.kind) continue;
      const ddx = B.g.position.x - A.g.position.x,
        ddz = B.g.position.z - A.g.position.z,
        dd = Math.sqrt(ddx * ddx + ddz * ddz) || 0.001,
        mn = SEPARATION[A.kind];
      if (dd < mn) {
        const pu = (mn - dd) / 2 / dd;
        A.g.position.x -= ddx * pu;
        A.g.position.z -= ddz * pu;
        B.g.position.x += ddx * pu;
        B.g.position.z += ddz * pu;
      }
    }
}

/* giroflex e LEDs */
function tickLights(t) {
  beacons.forEach(function (bc, n) {
    const on = Math.floor(t * 2.2 + n * 0.4) % 2 === 0;
    bc.mesh.material.color.copy(C(on ? PAL.neon.yellow : K.orange));
    bc.mesh.scale.setScalar(on ? 1.15 : 0.9);
    bc.bar.rotation.y = t * 7 + n;
  });
  ledGroups.forEach(function (lg, n) {
    lg.visible = Math.floor(t * (1.6 + n * 0.35) + n) % 4 !== 0;
  });
}

/* ================= ANIMAÇÃO ================= */
surface.userData.tick = function (dt, t, s) {
  /* roda d'água e moinho em velocidade constante e suave */
  const ws = LOTE3_ANIM.waterwheelRadPerSec * (0.4 + s.flow * 1.2);
  wheelSpin.rotation.z -= dt * ws;
  rotor.rotation.z += dt * (0.5 + s.wind * 2.0);
  tickFoam(dt, t, s);
  tickSplash(dt, s);
  tickWheelWater(dt, s);
  tickGravityBattery(t);
  tickFish(dt, t);
  tickBees(dt, t);
  tickAnimals(dt, t);
  separateAnimals();
  tickLights(t);
};
