/* Bunker · circulação (B1c): galeria principal, ramal, poço/escada até a escotilha na superfície, monta-carga e saída 2. */
import { K, PAL } from '../../config/palette.js';
import { BUNKER_PLAN } from '../../data/bunker-plan.js';
import { bunkerBatch, neonBatch, hatchBatch, FL, WB, NEON, CY, tile } from './shell.js';

const BY_ID = Object.fromEntries(BUNKER_PLAN.salas.map((s) => [s.id, s]));

function buildCorridor(r, withDucts) {
  const cx = (r.x1 + r.x2) / 2;
  const cz = (r.z1 + r.z2) / 2;
  const dz = r.z2 - r.z1;
  tile(r.x1, r.z1, r.x2, r.z2, PAL.dark.slate);
  neonBatch.addBox(0.05, 0.05, dz - 0.4, NEON, r.x1 + 0.2, FL + WB - 0.14, cz);
  neonBatch.addBox(0.05, 0.05, dz - 0.4, CY, r.x2 - 0.2, FL + WB - 0.14, cz);
  if (!withDucts) return;
  bunkerBatch.addBeam(
    [cx - 0.45, FL + WB - 0.35, r.z1 + 0.3],
    [cx - 0.45, FL + WB - 0.35, r.z2 - 0.3],
    0.18,
    K.steel,
    12,
  );
  bunkerBatch.addBeam(
    [cx + 0.45, FL + WB - 0.35, r.z1 + 0.3],
    [cx + 0.45, FL + WB - 0.35, r.z2 - 0.3],
    0.14,
    K.blue,
    12,
  );
}

function buildEmergencyShaft(r) {
  const cx = (r.x1 + r.x2) / 2;
  const cz = (r.z1 + r.z2) / 2;
  const topY = -0.15;
  const shaftH = topY - FL;
  tile(r.x1, r.z1, r.x2, r.z2, PAL.light.tileGrey);
  bunkerBatch.addBox(2.0, 0.12, 2.0, K.steelD, cx, FL, cz);
  /* 4 pilares do poço 2×2 m subindo até a escotilha na superfície */
  [-0.92, 0.92].forEach((ox) => {
    [-0.92, 0.92].forEach((oz) => {
      bunkerBatch.addBox(0.12, shaftH, 0.12, K.steel, cx + ox, FL, cz + oz);
    });
  });
  /* escada de marinheiro vertical até a superfície (y = −0,15 m) */
  [-0.45, 0.45].forEach((ox) => {
    bunkerBatch.addBeam([cx + ox, FL, cz - 0.72], [cx + ox, topY, cz - 0.72], 0.05, K.steelD, 5);
  });
  for (let y = FL + 0.4; y < topY - 0.2; y += 0.5) {
    bunkerBatch.addBox(0.9, 0.04, 0.04, K.steelD, cx, y, cz - 0.72);
  }
  /* escotilha blindada na superfície (y = 0) */
  hatchBatch.addBox(2.2, 0.14, 2.2, K.steelD, cx, 0, cz);
  hatchBatch.addBox(1.8, 0.08, 1.8, K.red, cx, 0.14, cz);
  hatchBatch.addCylinder(0.09, 0.14, K.steel, cx, 0.22, cz, 8);
}

function buildFreightLift(r) {
  const cx = (r.x1 + r.x2) / 2;
  const cz = (r.z1 + r.z2) / 2;
  const topY = -0.4;
  const shaftH = topY - FL;
  tile(r.x1, r.z1, r.x2, r.z2, PAL.light.tileGrey);
  /* plataforma do monta-carga + guarda-corpos + 4 guias verticais até o teto/superfície */
  bunkerBatch.addBox(2.6, 0.18, 3.8, K.steelD, cx, FL + 0.06, cz);
  bunkerBatch.addBox(2.4, 0.04, 3.6, PAL.dark.slate, cx, FL + 0.24, cz);
  [-1.25, 1.25].forEach((ox) => {
    [-1.85, 1.85].forEach((oz) => {
      bunkerBatch.addBox(0.14, shaftH, 0.14, K.steel, cx + ox, FL, cz + oz);
    });
  });
  bunkerBatch.addBox(0.08, 1.1, 3.6, K.steel, cx + 1.25, FL + 0.24, cz);
  bunkerBatch.addBox(2.5, 1.1, 0.08, K.steel, cx, FL + 0.24, cz - 1.85);
  bunkerBatch.addBox(2.5, 1.1, 0.08, K.steel, cx, FL + 0.24, cz + 1.85);
}

function buildExitVestibule(r) {
  const cz = (r.z1 + r.z2) / 2;
  tile(r.x1, r.z1, r.x2, r.z2, PAL.dark.slate);
  /* moldura e folha da porta blindada QBRN no acesso ao monta-carga (face x2) */
  bunkerBatch.addBox(0.28, 2.5, 2.2, K.steelD, r.x2 - 0.14, FL, cz);
  bunkerBatch.addBox(0.14, 2.2, 1.6, K.steel, r.x2 - 0.14, FL + 0.06, cz);
  neonBatch.addBox(0.06, 0.06, 1.8, CY, r.x2 - 0.3, FL + 2.55, cz);
}

export function buildCirculation() {
  buildCorridor(BY_ID.galeria, true);
  buildCorridor(BY_ID.ramal, false);
  buildEmergencyShaft(BY_ID.escada);
  buildFreightLift(BY_ID.montacarga);
  buildExitVestibule(BY_ID.saida2);
}
