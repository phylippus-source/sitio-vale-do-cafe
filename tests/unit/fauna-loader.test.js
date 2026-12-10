import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as THREE from 'three';
import {
  FAUNA_MODELS,
  preloadFaunaGlb,
  hasFaunaGlb,
  createFaunaInstance,
  clearFaunaCache,
} from '../../src/world/faunaLoader.js';
import { clearAssetCache } from '../../src/world/assetLoader.js';

function makeVertexColoredScene() {
  const root = new THREE.Group();
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const count = geo.attributes.position.count;
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: false }));
  mesh.name = 'fauna_body';
  root.add(mesh);
  return root;
}

describe('world/faunaLoader', () => {
  beforeEach(() => {
    clearFaunaCache();
    clearAssetCache();
  });

  it('mapeia todas as 6 espécies para public/models/fauna/*.glb', () => {
    expect(FAUNA_MODELS).toEqual({
      pig: 'fauna/pig.glb',
      hen: 'fauna/hen.glb',
      goat: 'fauna/goat.glb',
      fish_koi: 'fauna/fish_koi.glb',
      fish_silver: 'fauna/fish_silver.glb',
      bee: 'fauna/bee.glb',
    });
  });

  it('pré-carrega modelos, habilita sombras e vertexColors, e suporta fallback parcial', async () => {
    const loader = {
      load: vi.fn((url, onLoad, _onProgress, onError) => {
        if (url.includes('goat.glb')) {
          onError(new Error('404'));
          return;
        }
        onLoad({ scene: makeVertexColoredScene() });
      }),
    };

    const res = await preloadFaunaGlb({ loader });
    expect(res.loaded).toContain('pig');
    expect(res.loaded).toContain('bee');
    expect(res.failed).toEqual(['goat']);
    expect(hasFaunaGlb('pig')).toBe(true);
    expect(hasFaunaGlb('goat')).toBe(false);

    const pig = createFaunaInstance('pig');
    expect(pig).toBeInstanceOf(THREE.Group);
    expect(pig.name).toBe('fauna_pig');

    const meshes = [];
    pig.traverse((o) => {
      if (o.isMesh && !o.name.endsWith('_hull')) meshes.push(o);
    });
    expect(meshes.length).toBeGreaterThan(0);
    expect(meshes[0].castShadow).toBe(true);
    expect(meshes[0].receiveShadow).toBe(true);
    expect(meshes[0].material.vertexColors).toBe(true);

    expect(createFaunaInstance('goat')).toBeNull();
  });
});
