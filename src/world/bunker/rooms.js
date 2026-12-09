/* Bunker · ambientes (B1d): pisos, divisórias internas deduplicadas, portas e colliders das 23 salas (sem mobília). */
import { K, PAL } from '../../config/palette.js';
import { BUNKER_PLAN } from '../../data/bunker-plan.js';
import { OPEN_EDGES, DOOR_SPECS, edgeKey, computeSharedEdges } from '../../data/bunker-doors.js';
import {
  bunkerBatch,
  bunkerWallBatch,
  addBunkerWallCollider,
  FL,
  WB,
  PW,
  tile,
  doorGap,
} from './shell.js';
import { wall } from '../casa/base.js';

const EPS = 1e-6;
const PART_TH = 0.3;
const DOOR_H = 2.5;

const ROOM_FLOOR = {
  mestre: PAL.dark.navyBlack,
  pais: PAL.wood.oak,
  irma: PAL.light.linen,
  sobrinha: PAL.light.cream,
  convidado: PAL.wood.floorBoard,
  estar: PAL.light.ivory,
  cinema: PAL.dark.charcoal,
  enfermaria: K.white,
  despensa: PAL.light.wheat,
  adega: PAL.clay.sandGold,
  hidroponia: PAL.paint.shutterGreen,
  oficina: K.concD,
  labs: K.ice,
  limpa: K.white,
  datacenter: PAL.dark.graphite,
  suporte: K.conc,
  baterias: K.steel,
  agua: PAL.glass.paleBlue,
};

function addDoorFrame(axis, fixed, center, width, style) {
  if (style === 'none' || style === 'open') return;
  const col = style === 'metal' ? K.steelD : K.woodD;
  const jamb = 0.07;
  const depth = PART_TH + 0.04;
  const half = width / 2;
  if (axis === 'x') {
    bunkerBatch.addBox(jamb, DOOR_H - 0.02, depth, col, center - half + jamb / 2, FL + 0.01, fixed);
    bunkerBatch.addBox(jamb, DOOR_H - 0.02, depth, col, center + half - jamb / 2, FL + 0.01, fixed);
    bunkerBatch.addBox(width, jamb, depth, col, center, FL + DOOR_H - jamb, fixed);
  } else {
    bunkerBatch.addBox(depth, DOOR_H - 0.02, jamb, col, fixed, FL + 0.01, center - half + jamb / 2);
    bunkerBatch.addBox(depth, DOOR_H - 0.02, jamb, col, fixed, FL + 0.01, center + half - jamb / 2);
    bunkerBatch.addBox(depth, jamb, width, col, fixed, FL + DOOR_H - jamb, center);
  }
}

function mergeCollinearRuns(edges, doorMap) {
  const groups = new Map();
  edges.forEach((e) => {
    if (OPEN_EDGES.has(e.key)) return;
    const gk = `${e.axis}|${e.fixed}`;
    if (!groups.has(gk)) groups.set(gk, []);
    groups.get(gk).push(e);
  });

  const runs = [];
  groups.forEach((list) => {
    list.sort((p, q) => p.lo - q.lo);
    let cur = null;
    list.forEach((e) => {
      const door = doorMap.get(e.key);
      const gap = door ? doorGap((e.lo + e.hi) / 2, door.width) : null;
      const frame = door
        ? {
            axis: e.axis,
            fixed: e.fixed,
            center: (e.lo + e.hi) / 2,
            width: door.width,
            style: door.style,
          }
        : null;
      if (cur && Math.abs(e.lo - cur.hi) < EPS) {
        cur.hi = Math.max(cur.hi, e.hi);
        if (gap) cur.gaps.push(gap);
        if (frame) cur.frames.push(frame);
      } else {
        cur = {
          axis: e.axis,
          fixed: e.fixed,
          lo: e.lo,
          hi: e.hi,
          gaps: gap ? [gap] : [],
          frames: frame ? [frame] : [],
        };
        runs.push(cur);
      }
    });
  });
  return runs;
}

export function buildBunkerRooms() {
  /* 1. Pisos dos 18 ambientes (circulação já recebe piso em circulation.js); recuo 2 cm evita faces laterais coplanares */
  BUNKER_PLAN.salas.forEach((r) => {
    if (r.grupo === 'circulação') return;
    const color = ROOM_FLOOR[r.id] ?? PAL.light.tileGrey;
    tile(r.x1 + 0.02, r.z1 + 0.02, r.x2 - 0.02, r.z2 - 0.02, color);
  });

  /* 2. Mapa de portas por par de salas */
  const doorMap = new Map();
  DOOR_SPECS.forEach(([a, b, width, style]) => {
    doorMap.set(edgeKey(a, b), { width, style });
  });

  /* 3. Divisórias internas mescladas por eixo/linha + batentes + colliders */
  const runs = mergeCollinearRuns(computeSharedEdges(BUNKER_PLAN.salas), doorMap);
  runs.forEach((run) => {
    /* offset de 5 mm em Y entre eixo X e eixo Z evita coplanaridade de topo/base nos cruzamentos T/L/+ */
    const y0 = run.axis === 'x' ? FL + 0.065 : FL + 0.07;
    const h = run.axis === 'x' ? WB - 0.11 : WB - 0.12;
    wall(bunkerWallBatch, run.axis, run.fixed, run.lo, run.hi, run.gaps, y0, h, PART_TH, PW, null);
    addBunkerWallCollider(run.axis, run.fixed, run.lo, run.hi, run.gaps, PART_TH);
    run.frames.forEach((f) => addDoorFrame(f.axis, f.fixed, f.center, f.width, f.style));
  });
}
