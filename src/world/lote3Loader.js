/* Carregador de modelos .glb do Lote 3A (Draco via assetLoader, cache, sombras, vertexColors e fallback). */
import { loadAsset, buildSingleInstance } from './assetLoader.js';

export const LOTE3_MODELS = {
  waterwheel_rotor: 'lote3/waterwheel_rotor.glb',
  waterwheel_base: 'lote3/waterwheel_base.glb',
  windmill_tower: 'lote3/windmill_tower.glb',
  windmill_rotor: 'lote3/windmill_rotor.glb',
  pelton_powerhouse: 'lote3/pelton_powerhouse.glb',
  gravity_battery_frame: 'lote3/gravity_battery_frame.glb',
  gravity_battery_weight: 'lote3/gravity_battery_weight.glb',
  engenho_walls: 'lote3/engenho_walls.glb',
  engenho_roof_solar: 'lote3/engenho_roof_solar.glb',
  engenho_unlit: 'lote3/engenho_unlit.glb',
  engenho_interior_static: 'lote3/engenho_interior_static.glb',
  engenho_interior_moving: 'lote3/engenho_interior_moving.glb',
};

const loadedTemplates = new Map();

function canFetchModels(options) {
  if (options && options.loader) return true;
  if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
    return false;
  }
  return true;
}

export async function preloadLote3Glb(options) {
  const opts = options || {};
  const entries = Object.entries(LOTE3_MODELS);
  if (!canFetchModels(opts)) {
    return { loaded: [], failed: entries.map(([key]) => key) };
  }

  const results = await Promise.allSettled(
    entries.map(async ([key, relPath]) => {
      const tpl = await loadAsset(relPath, opts.loader);
      loadedTemplates.set(key, tpl);
      return key;
    }),
  );

  const loaded = [];
  const failed = [];
  results.forEach((res, idx) => {
    const key = entries[idx][0];
    if (res.status === 'fulfilled') {
      loaded.push(key);
    } else {
      loadedTemplates.delete(key);
      failed.push(key);
    }
  });

  return { loaded, failed };
}

export function hasLote3Glb(key) {
  return loadedTemplates.has(key);
}

export function createLote3Instance(key, transform, options) {
  const template = loadedTemplates.get(key);
  if (!template) return null;

  const group = buildSingleInstance(template, transform, options);
  group.name = 'lote3_' + key;
  group.traverse((child) => {
    if (!child.isMesh) return;
    const isHull = child.name && child.name.endsWith('_hull');
    child.castShadow = !isHull;
    child.receiveShadow = !isHull;
    if (!isHull && child.geometry && child.geometry.attributes && child.geometry.attributes.color) {
      if (child.material && !child.material.vertexColors) {
        child.material.vertexColors = true;
        child.material.needsUpdate = true;
      }
    }
  });

  return group;
}

export function clearLote3Cache() {
  loadedTemplates.clear();
}
