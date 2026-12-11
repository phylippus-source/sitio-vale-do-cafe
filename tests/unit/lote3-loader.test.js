import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as THREE from 'three';
import {
  LOTE3_MODELS,
  preloadLote3Glb,
  hasLote3Glb,
  createLote3Instance,
  clearLote3Cache,
} from '../../src/world/lote3Loader.js';
import { clearAssetCache } from '../../src/world/assetLoader.js';

function makeVertexColoredScene() {
  const root = new THREE.Group();
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const count = geo.attributes.position.count;
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: false }));
  mesh.name = 'lote3_body';
  root.add(mesh);
  return root;
}

describe('world/lote3Loader', () => {
  beforeEach(() => {
    clearLote3Cache();
    clearAssetCache();
  });

  it('mapeia todos os 12 ativos de public/models/lote3/*.glb', () => {
    expect(LOTE3_MODELS).toEqual({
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
    });
  });

  it('pré-carrega modelos, habilita sombras e vertexColors, e suporta fallback parcial', async () => {
    const loader = {
      load: vi.fn((url, onLoad, _onProgress, onError) => {
        if (url.includes('windmill_tower.glb')) {
          onError(new Error('404'));
          return;
        }
        onLoad({ scene: makeVertexColoredScene() });
      }),
    };

    const res = await preloadLote3Glb({ loader });
    expect(res.loaded).toContain('waterwheel_rotor');
    expect(res.loaded).toContain('gravity_battery_weight');
    expect(res.failed).toEqual(['windmill_tower']);
    expect(hasLote3Glb('waterwheel_rotor')).toBe(true);
    expect(hasLote3Glb('windmill_tower')).toBe(false);

    const inst = createLote3Instance('gravity_battery_weight', { x: 35.8, y: 5, z: 46 });
    expect(inst).toBeInstanceOf(THREE.Group);
    expect(inst.name).toBe('lote3_gravity_battery_weight');
    expect(inst.position.x).toBeCloseTo(35.8, 5);

    const meshes = [];
    inst.traverse((o) => {
      if (o.isMesh && !o.name.endsWith('_hull')) meshes.push(o);
    });
    expect(meshes.length).toBeGreaterThan(0);
    expect(meshes[0].castShadow).toBe(true);
    expect(meshes[0].receiveShadow).toBe(true);
    expect(meshes[0].material.vertexColors).toBe(true);

    expect(createLote3Instance('windmill_tower')).toBeNull();
  });
});
