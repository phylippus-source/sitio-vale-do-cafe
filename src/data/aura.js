/* Textos de telemetria por perfil de visão (alinhados aos Blocos B e E). */
import { SOLAR_TUBES } from './bunker-solar.js';

export const AURA = {
  opsec:
    'Rede: três links redundantes, malha HF/LoRa com AES-256 e mascaramento de tráfego ativo. Os 40 geofones do perímetro e os detectores de H₂, CO e CO₂ estão sem alertas.',
  energy:
    'Energia (E3–E5): 450 kWh elétricos úteis (300 kWh LFP externo + 150 kWh OPzS no bunker, 3,3 dias de T1) e 464 kWh térmicos em 8 m³ de água quente; 200 kWp FV validados na série NASA POWER 2005–2024 [estimativa].',
  family: `Refúgio: +30 a +50 Pa em QBRN, HEPA H14, depurador de CO₂ por zeólita 13X + cal sodada, ${SOLAR_TUBES.length} tubos solares com heliostat e luz circadiana ativa para 7 moradores.`,
  staff:
    'Escala 4x3: duas pessoas cobrem os sete dias. Com quatro ou cinco, as equipes se dividem entre campo, laboratórios, oficina e apoio doméstico.',
};
