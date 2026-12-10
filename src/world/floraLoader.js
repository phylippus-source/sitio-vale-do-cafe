/* Carregador de modelos .glb da flora (Draco, multi-primitiva, InstancedMesh, sombras e fallback). */
import { loadAsset, buildInstancedGroup } from './assetLoader.js';

export const FLORA_MODELS = {
  tree_native_a: 'flora/tree_native_a.glb',
  tree_native_b: 'flora/tree_native_b.glb',
  tree_fruit: 'flora/tree_fruit.glb',
  tree_eucalyptus: 'flora/tree_eucalyptus.glb',
  tree_pine: 'flora/tree_pine.glb',
  bamboo_giant_clump: 'flora/bamboo_giant_clump.glb',
  bamboo_giant_single_curved: 'flora/bamboo_giant_single_curved.glb',
  grass_tuft: 'flora/grass_tuft.glb',
  flower_patch: 'flora/flower_patch.glb',
  rock_a: 'flora/rock_a.glb',
  rock_b: 'flora/rock_b.glb',
  beehive_langstroth: 'flora/beehive_langstroth.glb',
};

const loadedTemplates = new Map();

function canFetchModels(options) {
  if (options && options.loader) return true;
  if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
    return false;
  }
  return true;
}

export async function preloadFloraGlb(options) {
  const opts = options || {};
  const entries = Object.entries(FLORA_MODELS);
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

export function hasFloraGlb(key) {
  return loadedTemplates.has(key);
}

export function getFloraTemplate(key) {
  return loadedTemplates.get(key) || null;
}

export function buildFloraInstancedGroup(key, transforms, options) {
  const template = loadedTemplates.get(key);
  if (!template || !transforms || transforms.length === 0) return null;

  const group = buildInstancedGroup(template, transforms, options);
  group.name = 'flora_' + key;
  group.traverse((child) => {
    if (!child.isMesh) return;
    const isHull = child.name && child.name.endsWith('_hull_instanced');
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

export function clearFloraCache() {
  loadedTemplates.clear();
}
