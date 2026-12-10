/* Carregador de modelos .glb da fauna (Draco via assetLoader, cache, sombras, vertexColors e fallback). */
import { loadAsset, buildSingleInstance } from './assetLoader.js';

export const FAUNA_MODELS = {
  pig: 'fauna/pig.glb',
  hen: 'fauna/hen.glb',
  goat: 'fauna/goat.glb',
  fish_koi: 'fauna/fish_koi.glb',
  fish_silver: 'fauna/fish_silver.glb',
  bee: 'fauna/bee.glb',
};

/* Ajustes por espécie para manter orientação em +X, apoio em y=0 e proporção coerente na cena. */
export const FAUNA_SPECS = {
  pig: { scale: 1, ry: 0, yOffset: 0 },
  hen: { scale: 1, ry: 0, yOffset: 0 },
  goat: { scale: 1, ry: 0, yOffset: 0 },
  fish_koi: { scale: 1, ry: 0, yOffset: 0 },
  fish_silver: { scale: 1, ry: 0, yOffset: 0 },
  bee: { scale: 0.35, ry: 0, yOffset: 0 },
};

const loadedTemplates = new Map();

function canFetchModels(options) {
  if (options && options.loader) return true;
  if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
    return false;
  }
  return true;
}

export async function preloadFaunaGlb(options) {
  const opts = options || {};
  const entries = Object.entries(FAUNA_MODELS);
  if (!canFetchModels(opts)) {
    return { loaded: [], failed: entries.map(([kind]) => kind) };
  }

  const results = await Promise.allSettled(
    entries.map(async ([kind, relPath]) => {
      const tpl = await loadAsset(relPath, opts.loader);
      loadedTemplates.set(kind, tpl);
      return kind;
    }),
  );

  const loaded = [];
  const failed = [];
  results.forEach((res, idx) => {
    const kind = entries[idx][0];
    if (res.status === 'fulfilled') {
      loaded.push(kind);
    } else {
      loadedTemplates.delete(kind);
      failed.push(kind);
    }
  });

  return { loaded, failed };
}

export function hasFaunaGlb(kind) {
  return loadedTemplates.has(kind);
}

export function createFaunaInstance(kind, transform, options) {
  const template = loadedTemplates.get(kind);
  if (!template) return null;

  const spec = FAUNA_SPECS[kind] || { scale: 1, ry: 0, yOffset: 0 };
  const tr = transform || {};
  const userScale = typeof tr.scale === 'number' ? tr.scale : 1;
  const finalTransform = {
    x: tr.x || 0,
    y: (tr.y || 0) + spec.yOffset,
    z: tr.z || 0,
    rx: tr.rx || 0,
    ry: (tr.ry || 0) + spec.ry,
    rz: tr.rz || 0,
    scale: userScale * spec.scale,
  };

  const group = buildSingleInstance(template, finalTransform, options);
  group.name = 'fauna_' + kind;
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

export function clearFaunaCache() {
  loadedTemplates.clear();
}
