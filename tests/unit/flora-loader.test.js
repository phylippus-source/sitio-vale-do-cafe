import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as THREE from 'three';
import {
  FLORA_MODELS,
  preloadFloraGlb,
  hasFloraGlb,
  buildFloraInstancedGroup,
  clearFloraCache,
} from '../../src/world/floraLoader.js';
import { clearAssetCache } from '../../src/world/assetLoader.js';

function makeMultiPrimitiveScene() {
  const root = new THREE.Group();
  ['trunk', 'fruits'].forEach((name) => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const count = geo.attributes.position.count;
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: false }));
    mesh.name = name;
    root.add(mesh);
  });
  return root;
}

describe('world/floraLoader', () => {
  beforeEach(() => {
    clearFloraCache();
    clearAssetCache();
  });

  it('mapeia todos os 12 ativos de public/models/flora/*.glb', () => {
    expect(Object.keys(FLORA_MODELS)).toHaveLength(12);
    expect(FLORA_MODELS.tree_pine).toBe('flora/tree_pine.glb');
    expect(FLORA_MODELS.bamboo_giant_clump).toBe('flora/bamboo_giant_clump.glb');
    expect(FLORA_MODELS.flower_patch).toBe('flora/flower_patch.glb');
    expect(FLORA_MODELS.tree_fruit).toBe('flora/tree_fruit.glb');
    expect(FLORA_MODELS.beehive_langstroth).toBe('flora/beehive_langstroth.glb');
  });

  it('clona todas as primitivas de malhas compostas, habilita sombras e vertexColors, e isola falhas', async () => {
    const loader = {
      load: vi.fn((url, onLoad, _onProgress, onError) => {
        if (url.includes('rock_b.glb')) {
          onError(new Error('404'));
          return;
        }
        onLoad({ scene: makeMultiPrimitiveScene() });
      }),
    };

    const res = await preloadFloraGlb({ loader });
    expect(res.loaded).toContain('flower_patch');
    expect(res.loaded).toContain('tree_fruit');
    expect(res.failed).toEqual(['rock_b']);
    expect(hasFloraGlb('flower_patch')).toBe(true);
    expect(hasFloraGlb('rock_b')).toBe(false);

    const group = buildFloraInstancedGroup('tree_fruit', [
      { x: 1, y: 0, z: 2, ry: 0.5, scale: 1 },
      { x: 4, y: 0, z: -3, ry: 1.2, scale: 1.1 },
    ]);
    expect(group).toBeInstanceOf(THREE.Group);

    const baseMeshes = [];
    const hullMeshes = [];
    group.traverse((o) => {
      if (!o.isMesh) return;
      if (o.name.endsWith('_hull_instanced')) hullMeshes.push(o);
      else baseMeshes.push(o);
    });

    expect(baseMeshes).toHaveLength(2);
    expect(hullMeshes).toHaveLength(2);
    baseMeshes.forEach((m) => {
      expect(m.castShadow).toBe(true);
      expect(m.receiveShadow).toBe(true);
      expect(m.material.vertexColors).toBe(true);
    });

    expect(buildFloraInstancedGroup('rock_b', [{ x: 0, y: 0, z: 0 }])).toBeNull();
  });
});
