import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as THREE from 'three';
import {
  MODELS_BASE,
  DRACO_PATH,
  MOBILE_BUDGET,
  resolveModelUrl,
  countGeometryTriangles,
  buildHullGeometry,
  toToonMaterial,
  prepareGltfTemplate,
  loadAsset,
  buildSingleInstance,
  buildInstancedGroup,
  placeAsset,
  placeInstancedAsset,
  getAssetBudget,
  clearAssetCache,
} from '../../src/world/assetLoader.js';
import { K, PAL } from '../../src/config/palette.js';
import { gradTex, hullMat, hullInstancedMat } from '../../src/core/materials.js';

function makeSampleScene() {
  const root = new THREE.Group();
  const child = new THREE.Mesh(
    new THREE.BoxGeometry(1, 2, 1),
    new THREE.MeshStandardMaterial({ color: K.wood }),
  );
  child.name = 'cadeira_assento';
  child.position.set(0, 1, 0);
  root.add(child);
  return root;
}

function makeFakeLoader(sceneFactory, shouldFail = false) {
  return {
    load: vi.fn((url, onLoad, _onProgress, onError) => {
      if (shouldFail) {
        onError(new Error('arquivo ausente: ' + url));
        return;
      }
      onLoad({ scene: sceneFactory() });
    }),
  };
}

describe('world/assetLoader', () => {
  beforeEach(() => {
    clearAssetCache();
  });

  it('usa caminhos locais para modelos e decodificador Draco e teto mobile correto', () => {
    expect(MODELS_BASE).toBe('./models/');
    expect(DRACO_PATH).toBe('./draco/');
    expect(MOBILE_BUDGET).toEqual({ maxTris: 650000, maxDrawCalls: 230 });
  });

  it('resolve URLs relativas, já prefixadas e absolutas', () => {
    expect(resolveModelUrl('moveis/cadeira.glb')).toBe('./models/moveis/cadeira.glb');
    expect(resolveModelUrl('/moveis/cadeira.glb')).toBe('/moveis/cadeira.glb');
    expect(resolveModelUrl('./models/moveis/cadeira.glb')).toBe('./models/moveis/cadeira.glb');
    expect(resolveModelUrl('https://example.com/a.glb')).toBe('https://example.com/a.glb');
  });

  it('converte material PBR para MeshToonMaterial com rampa de 3 faixas', () => {
    const src = new THREE.MeshStandardMaterial({
      color: K.roof,
      transparent: true,
      opacity: 0.75,
    });
    const converted = toToonMaterial(src, false);
    expect(converted).toBeInstanceOf(THREE.MeshToonMaterial);
    expect(converted.gradientMap).toBe(gradTex);
    expect(converted.color.getHex()).toBe(src.color.getHex());
    expect(converted.transparent).toBe(true);
    expect(converted.opacity).toBe(0.75);
  });

  it('converte tela/emissivo forte sobre base escura para MeshBasicMaterial unlit', () => {
    const src = new THREE.MeshStandardMaterial({
      color: PAL.dark.void,
      emissive: PAL.neon.mint,
      emissiveIntensity: 1.5,
    });
    const converted = toToonMaterial(src, false);
    expect(converted).toBeInstanceOf(THREE.MeshBasicMaterial);
    expect(converted.color.getHex()).toBe(src.emissive.getHex());
  });

  it('cria material cel-shaded padrão quando o ativo não traz material', () => {
    const converted = toToonMaterial(null, true);
    expect(converted).toBeInstanceOf(THREE.MeshToonMaterial);
    expect(converted.gradientMap).toBe(gradTex);
    expect(converted.vertexColors).toBe(true);
    expect(converted.color.getHex()).toBe(new THREE.Color(K.white).getHex());
  });

  it('prepara template com bake de transformação, contagem de triângulos e contorno snormal', () => {
    const root = makeSampleScene();
    const tpl = prepareGltfTemplate(root);
    expect(tpl.parts).toHaveLength(1);
    expect(tpl.totalTriangles).toBe(12);
    expect(countGeometryTriangles(tpl.parts[0].geometry)).toBe(12);
    expect(tpl.parts[0].geometry.boundingBox.min.y).toBeCloseTo(0, 5);
    expect(tpl.parts[0].geometry.boundingBox.max.y).toBeCloseTo(2, 5);
    expect(tpl.parts[0].hullGeometry.attributes.snormal).toBeDefined();
    expect(tpl.parts[0].material).toBeInstanceOf(THREE.MeshToonMaterial);

    const hull = buildHullGeometry(tpl.parts[0].geometry);
    expect(hull.attributes.snormal.count).toBe(tpl.parts[0].geometry.attributes.position.count);
  });

  it('deduplica chamadas simultâneas via cache de Promise e limpa cache em erro', async () => {
    const loader = makeFakeLoader(makeSampleScene);
    const [a, b] = await Promise.all([
      loadAsset('moveis/cadeira.glb', loader),
      loadAsset('moveis/cadeira.glb', loader),
    ]);
    expect(a).toBe(b);
    expect(loader.load).toHaveBeenCalledTimes(1);

    const failLoader = makeFakeLoader(makeSampleScene, true);
    await expect(loadAsset('moveis/faltando.glb', failLoader)).rejects.toThrow(/arquivo ausente/);
    await expect(loadAsset('moveis/faltando.glb', failLoader)).rejects.toThrow(/arquivo ausente/);
    expect(failLoader.load).toHaveBeenCalledTimes(2);
  });

  it('monta instância única compartilhando geometria/material e contorno opcional', () => {
    const tpl = prepareGltfTemplate(makeSampleScene());
    const g1 = buildSingleInstance(tpl, { x: 2, y: 0, z: -3, ry: Math.PI / 2, scale: 1.5 });
    const g2 = buildSingleInstance(tpl, { x: 4, y: 0, z: 1 }, { outline: false });

    expect(g1.position.x).toBe(2);
    expect(g1.position.z).toBe(-3);
    expect(g1.scale.x).toBe(1.5);
    expect(g1.children[0].geometry).toBe(tpl.parts[0].geometry);
    expect(g1.children[0].material).toBe(tpl.parts[0].material);
    expect(g1.children[0].children).toHaveLength(1);
    expect(g1.children[0].children[0].material).toBe(hullMat);

    expect(g2.children[0].geometry).toBe(tpl.parts[0].geometry);
    expect(g2.children[0].children).toHaveLength(0);
  });

  it('monta grupo instanciado com InstancedMesh principal e contorno instanciado', () => {
    const tpl = prepareGltfTemplate(makeSampleScene());
    const transforms = [
      { x: 0, y: 0, z: 0, color: K.wood },
      { x: 2, y: 0, z: 1, ry: 1.2, scale: [1, 1.2, 1], color: K.roof },
      { x: -2, y: 0, z: 3 },
    ];
    const group = buildInstancedGroup(tpl, transforms);
    expect(group.children).toHaveLength(2);

    const mainInst = group.children[0];
    const hullInst = group.children[1];
    expect(mainInst).toBeInstanceOf(THREE.InstancedMesh);
    expect(hullInst).toBeInstanceOf(THREE.InstancedMesh);
    expect(mainInst.count).toBe(3);
    expect(hullInst.count).toBe(3);
    expect(hullInst.material).toBe(hullInstancedMat);
    expect(mainInst.frustumCulled).toBe(false);
    expect(hullInst.frustumCulled).toBe(false);
    expect(mainInst.instanceColor).toBeTruthy();

    const m = new THREE.Matrix4();
    mainInst.getMatrixAt(1, m);
    const pos = new THREE.Vector3().setFromMatrixPosition(m);
    expect(pos.x).toBeCloseTo(2, 5);
    expect(pos.z).toBeCloseTo(1, 5);
  });

  it('posiciona ativos únicos e instanciados, contabiliza orçamento e chama fallback em erro', async () => {
    const parent = new THREE.Group();
    const loader = makeFakeLoader(makeSampleScene);

    const single = await placeAsset('moveis/mesa.glb', parent, { x: 1, y: 0, z: 2 }, { loader });
    expect(single).toBeTruthy();
    expect(parent.children).toContain(single);

    const inst = await placeInstancedAsset(
      'moveis/cadeira.glb',
      parent,
      [
        { x: 0, y: 0, z: 0 },
        { x: 1, y: 0, z: 0 },
        { x: 2, y: 0, z: 0 },
      ],
      { loader },
    );
    expect(inst).toBeTruthy();

    const budget = getAssetBudget();
    expect(budget.assetsCached).toBe(2);
    // 1 mesa (12 tris * 2 com hull) + 3 cadeiras (12 * 3 * 2 com hull) = 96 tris
    expect(budget.triangles).toBe(96);
    // 1 mesa (2 draw calls) + 1 InstancedMesh + 1 hull InstancedMesh (2 draw calls) = 4 draw calls
    expect(budget.drawCalls).toBe(4);
    expect(budget.withinBudget).toBe(true);

    const failLoader = makeFakeLoader(makeSampleScene, true);
    const onFallback = vi.fn(() => 'fallback-ok');
    const res = await placeAsset(
      'moveis/inexistente.glb',
      parent,
      {},
      {
        loader: failLoader,
        onFallback,
      },
    );
    expect(res).toBe('fallback-ok');
    expect(onFallback).toHaveBeenCalledTimes(1);
  });
});
