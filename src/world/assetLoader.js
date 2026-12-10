/* Carregador central de ativos .glb (Draco local, cache em memória, cel-shading e InstancedMesh). */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { K } from '../config/palette.js';
import { gradTex, hullMat, hullInstancedMat } from '../core/materials.js';
import { smoothNormals } from '../core/Batch.js';

export const MODELS_BASE = './models/';
export const DRACO_PATH = './draco/';
export const MOBILE_BUDGET = { maxTris: 650000, maxDrawCalls: 230 };

const templateCache = new Map();
const budgetTracker = { triangles: 0, drawCalls: 0 };

const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _euler = new THREE.Euler();
const _scale = new THREE.Vector3();
const _color = new THREE.Color();

let sharedGltfLoader = null;
let sharedDracoLoader = null;

function getLoader() {
  if (!sharedGltfLoader) {
    THREE.Cache.enabled = true;
    sharedDracoLoader = new DRACOLoader();
    sharedDracoLoader.setDecoderPath(DRACO_PATH);
    sharedDracoLoader.preload();
    sharedGltfLoader = new GLTFLoader();
    sharedGltfLoader.setDRACOLoader(sharedDracoLoader);
  }
  return sharedGltfLoader;
}

export function resolveModelUrl(relPath) {
  if (/^(https?:|blob:|data:|\/|\.\/models\/)/.test(relPath)) return relPath;
  return MODELS_BASE + relPath.replace(/^\/+/, '');
}

export function countGeometryTriangles(geo) {
  if (geo.index) return Math.floor(geo.index.count / 3);
  const posAttr = geo.attributes.position;
  return posAttr ? Math.floor(posAttr.count / 3) : 0;
}

export function buildHullGeometry(geo) {
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const posAttr = geo.attributes.position;
  const norAttr = geo.attributes.normal;
  const hullGeo = new THREE.BufferGeometry();
  hullGeo.setAttribute('position', posAttr);
  hullGeo.setAttribute(
    'snormal',
    new THREE.Float32BufferAttribute(smoothNormals(posAttr.array, norAttr.array), 3),
  );
  if (geo.index) hullGeo.setIndex(geo.index);
  return hullGeo;
}

export function toToonMaterial(srcMat, hasVertexColors) {
  if (!srcMat) {
    return new THREE.MeshToonMaterial({
      color: K.white,
      gradientMap: gradTex,
      vertexColors: Boolean(hasVertexColors),
    });
  }
  const hasStrongEmissive =
    srcMat.emissive &&
    srcMat.emissiveIntensity > 0.5 &&
    srcMat.emissive.r + srcMat.emissive.g + srcMat.emissive.b > 0.25 &&
    srcMat.color &&
    srcMat.color.r + srcMat.color.g + srcMat.color.b < 0.25;

  if (hasStrongEmissive) {
    return new THREE.MeshBasicMaterial({
      color: srcMat.emissive.clone(),
      map: srcMat.emissiveMap || srcMat.map || null,
      transparent: Boolean(srcMat.transparent),
      opacity: srcMat.opacity == null ? 1 : srcMat.opacity,
      side: srcMat.side == null ? THREE.FrontSide : srcMat.side,
    });
  }

  return new THREE.MeshToonMaterial({
    color: srcMat.color ? srcMat.color.clone() : new THREE.Color(K.white),
    map: srcMat.map || null,
    emissive: srcMat.emissive ? srcMat.emissive.clone() : undefined,
    emissiveMap: srcMat.emissiveMap || null,
    emissiveIntensity: srcMat.emissiveIntensity == null ? 1 : srcMat.emissiveIntensity,
    gradientMap: gradTex,
    transparent: Boolean(srcMat.transparent),
    opacity: srcMat.opacity == null ? 1 : srcMat.opacity,
    alphaTest: srcMat.alphaTest || 0,
    side: srcMat.side == null ? THREE.FrontSide : srcMat.side,
    vertexColors: Boolean(hasVertexColors || srcMat.vertexColors),
  });
}

export function prepareGltfTemplate(sceneRoot) {
  sceneRoot.updateMatrixWorld(true);
  const parts = [];
  let totalTriangles = 0;

  sceneRoot.traverse((child) => {
    if (!child.isMesh || !child.geometry) return;
    const bakedGeo = child.geometry.clone();
    bakedGeo.applyMatrix4(child.matrixWorld);
    if (!bakedGeo.attributes.normal) bakedGeo.computeVertexNormals();
    bakedGeo.computeBoundingBox();
    bakedGeo.computeBoundingSphere();

    const triangles = countGeometryTriangles(bakedGeo);
    const hasColors = Boolean(bakedGeo.attributes.color);
    const srcMat = Array.isArray(child.material) ? child.material[0] : child.material;
    const material = toToonMaterial(srcMat, hasColors);
    const hullGeometry = buildHullGeometry(bakedGeo);

    parts.push({
      name: child.name || 'part_' + parts.length,
      geometry: bakedGeo,
      hullGeometry,
      material,
      triangles,
    });
    totalTriangles += triangles;
  });

  return { parts, totalTriangles };
}

export function loadAsset(relPath, customLoader) {
  const url = resolveModelUrl(relPath);
  if (templateCache.has(url)) return templateCache.get(url);

  const loader = customLoader || getLoader();
  let failed = false;
  const pending = new Promise((resolve, reject) => {
    loader.load(
      url,
      (gltf) => resolve(prepareGltfTemplate(gltf.scene)),
      undefined,
      (err) => {
        failed = true;
        templateCache.delete(url);
        reject(err);
      },
    );
  });

  if (!failed) templateCache.set(url, pending);
  return pending;
}

function composeTransform(entry) {
  const s = entry.scale;
  const sx = Array.isArray(s) ? s[0] : s == null ? 1 : s;
  const sy = Array.isArray(s) ? s[1] : s == null ? 1 : s;
  const sz = Array.isArray(s) ? s[2] : s == null ? 1 : s;
  _pos.set(entry.x || 0, entry.y || 0, entry.z || 0);
  _euler.set(entry.rx || 0, entry.ry || 0, entry.rz || 0);
  _quat.setFromEuler(_euler);
  _scale.set(sx, sy, sz);
  _mat4.compose(_pos, _quat, _scale);
  return _mat4;
}

export function buildSingleInstance(template, transform, options) {
  const opts = options || {};
  const outline = opts.outline !== false;
  const group = new THREE.Group();
  const tr = transform || {};
  group.position.set(tr.x || 0, tr.y || 0, tr.z || 0);
  group.rotation.set(tr.rx || 0, tr.ry || 0, tr.rz || 0);
  if (Array.isArray(tr.scale)) group.scale.set(tr.scale[0], tr.scale[1], tr.scale[2]);
  else if (typeof tr.scale === 'number') group.scale.setScalar(tr.scale);

  template.parts.forEach((part) => {
    const mesh = new THREE.Mesh(part.geometry, part.material);
    mesh.name = part.name;
    if (outline) {
      const hull = new THREE.Mesh(part.hullGeometry, hullMat);
      hull.name = part.name + '_hull';
      mesh.add(hull);
    }
    group.add(mesh);
  });

  return group;
}

export function buildInstancedGroup(template, transforms, options) {
  const opts = options || {};
  const outline = opts.outline !== false;
  const count = transforms.length;
  const group = new THREE.Group();
  if (count === 0) return group;

  template.parts.forEach((part) => {
    const inst = new THREE.InstancedMesh(part.geometry, part.material, count);
    inst.name = part.name + '_instanced';
    const hullInst = outline
      ? new THREE.InstancedMesh(part.hullGeometry, hullInstancedMat, count)
      : null;
    if (hullInst) hullInst.name = part.name + '_hull_instanced';

    for (let i = 0; i < count; i++) {
      const mat = composeTransform(transforms[i]);
      inst.setMatrixAt(i, mat);
      if (hullInst) hullInst.setMatrixAt(i, mat);
      if (transforms[i].color != null) {
        _color.set(transforms[i].color);
        inst.setColorAt(i, _color);
      }
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.frustumCulled = false;
    group.add(inst);

    if (hullInst) {
      hullInst.instanceMatrix.needsUpdate = true;
      hullInst.frustumCulled = false;
      group.add(hullInst);
    }
  });

  return group;
}

function recordBudget(template, instanceCount, outline) {
  const factor = outline ? 2 : 1;
  budgetTracker.triangles += template.totalTriangles * instanceCount * factor;
  budgetTracker.drawCalls += template.parts.length * factor;
}

export async function placeAsset(relPath, parent, transform, options) {
  const opts = options || {};
  try {
    const template = await loadAsset(relPath, opts.loader);
    const group = buildSingleInstance(template, transform, opts);
    if (parent) parent.add(group);
    recordBudget(template, 1, opts.outline !== false);
    return group;
  } catch (err) {
    if (typeof opts.onFallback === 'function') return opts.onFallback(err);
    console.warn('[assetLoader] modelo indisponível:', relPath, err);
    return null;
  }
}

export async function placeInstancedAsset(relPath, parent, transforms, options) {
  const opts = options || {};
  try {
    const template = await loadAsset(relPath, opts.loader);
    const group = buildInstancedGroup(template, transforms, opts);
    if (parent) parent.add(group);
    recordBudget(template, transforms.length, opts.outline !== false);
    return group;
  } catch (err) {
    if (typeof opts.onFallback === 'function') return opts.onFallback(err);
    console.warn('[assetLoader] modelo instanciado indisponível:', relPath, err);
    return null;
  }
}

export function getAssetBudget() {
  return {
    assetsCached: templateCache.size,
    triangles: budgetTracker.triangles,
    drawCalls: budgetTracker.drawCalls,
    maxTris: MOBILE_BUDGET.maxTris,
    maxDrawCalls: MOBILE_BUDGET.maxDrawCalls,
    withinBudget:
      budgetTracker.triangles <= MOBILE_BUDGET.maxTris &&
      budgetTracker.drawCalls <= MOBILE_BUDGET.maxDrawCalls,
  };
}

export function clearAssetCache() {
  templateCache.clear();
  budgetTracker.triangles = 0;
  budgetTracker.drawCalls = 0;
}
