const modelAssets = require('../data/model-assets');
const mediaAssets = require('../data/media-assets');
const modelAssetConfig = require('../config/model-asset-config');
const mediaAssetService = require('./media-asset-service');
const { getLocalized } = require('../utils/i18n');

const ID_PATTERN = /^[a-z0-9-]{1,80}$/;
const SHA256_PATTERN = /^[a-f0-9]{64}$/;
const VALID_LANGUAGES = ['zh', 'en'];
const LOD_BUDGETS = {
  low: {
    maxBytes: 2 * 1024 * 1024,
    maxTriangles: 35000,
    maxDrawCalls: 20,
    maxMaterials: 4,
    maxTextureSize: 1024
  },
  standard: {
    maxBytes: 5 * 1024 * 1024,
    maxTriangles: 80000,
    maxDrawCalls: 40,
    maxMaterials: 8,
    maxTextureSize: 2048
  }
};

function normalizeLanguage(language) {
  return VALID_LANGUAGES.includes(language) ? language : 'zh';
}

function isSafeHttpsGlb(url) {
  if (typeof url !== 'string' || url.length > 1000 || /[@?#]/.test(url)) {
    return false;
  }
  const match = url.match(/^https:\/\/([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)\/(?:[A-Za-z0-9._~!$&'()*+,;=:%/-]*\/)?[A-Za-z0-9._~-]+\.glb$/i);
  return Boolean(match) && !match[1].includes('..') && !url.includes('../');
}

function isPublicLod(lod, allowedHosts = modelAssetConfig.allowedModelHosts) {
  const budget = lod ? LOD_BUDGETS[lod.id] : null;
  const hostMatch = lod && typeof lod.url === 'string'
    ? lod.url.match(/^https:\/\/([^/:?#]+)(?:\/|$)/i)
    : null;
  const host = hostMatch ? hostMatch[1].toLocaleLowerCase() : '';
  return Boolean(
    lod
    && budget
    && lod.format === 'glb'
    && lod.status === 'published'
    && isSafeHttpsGlb(lod.url)
    && Array.isArray(allowedHosts)
    && allowedHosts.map((item) => String(item).toLocaleLowerCase()).includes(host)
    && Number.isSafeInteger(lod.version)
    && lod.version > 0
    && Number.isSafeInteger(lod.byteSize)
    && lod.byteSize > 0
    && lod.maxBytes === budget.maxBytes
    && lod.maxTriangles === budget.maxTriangles
    && lod.maxDrawCalls === budget.maxDrawCalls
    && lod.maxMaterials === budget.maxMaterials
    && lod.maxTextureSize === budget.maxTextureSize
    && lod.byteSize <= budget.maxBytes
    && Number.isSafeInteger(lod.triangleCount)
    && lod.triangleCount > 0
    && lod.triangleCount <= budget.maxTriangles
    && Number.isSafeInteger(lod.drawCallCount)
    && lod.drawCallCount > 0
    && lod.drawCallCount <= budget.maxDrawCalls
    && Number.isSafeInteger(lod.materialCount)
    && lod.materialCount > 0
    && lod.materialCount <= budget.maxMaterials
    && Number.isSafeInteger(lod.maxTextureDimension)
    && lod.maxTextureDimension >= 0
    && lod.maxTextureDimension <= budget.maxTextureSize
    && SHA256_PATTERN.test(lod.sha256)
  );
}

function validatePublishedAsset(
  asset,
  allowedHosts = modelAssetConfig.allowedModelHosts,
  rightsRegistry = mediaAssets
) {
  const blockers = [];
  if (!asset || typeof asset !== 'object' || Array.isArray(asset)) {
    return { valid: false, blockers: ['invalid-manifest'] };
  }
  const source = asset.source && typeof asset.source === 'object' ? asset.source : {};
  const release = asset.release && typeof asset.release === 'object' ? asset.release : {};
  const lods = Array.isArray(asset.lods) ? asset.lods : [];
  if (asset.status !== 'published') {
    blockers.push('publication-status');
  }
  if (!ID_PATTERN.test(asset.id || '')
    || !ID_PATTERN.test(asset.placeId || '')
    || !Number.isSafeInteger(asset.version)
    || asset.version <= 0
    || !Array.isArray(asset.lods)
    || new Set(lods.map((lod) => lod.id)).size !== lods.length
    || lods.some((lod) => !LOD_BUDGETS[lod.id])) {
    blockers.push('invalid-manifest');
  }
  if (source.rightsStatus !== 'approved') {
    blockers.push('rights-review');
  }
  const rightsRecord = Array.isArray(rightsRegistry)
    ? rightsRegistry.find((item) => item && item.id === source.resourceId)
    : null;
  if (!mediaAssetService.validateMediaRights(rightsRecord, {
    expectedType: 'model',
    intendedUse: 'miniapp'
  }).valid) {
    blockers.push('resource-rights');
  }
  if (!ID_PATTERN.test(source.sourceAssetId || '')
    || !Number.isSafeInteger(source.manifestVersion)
    || source.manifestVersion <= 0
    || source.provenanceStatus !== 'approved'
    || typeof source.licenseId !== 'string'
    || !source.licenseId.trim()
    || typeof source.attribution !== 'string'
    || !source.attribution.trim()) {
    blockers.push('provenance-review');
  }
  if (!lods.some((lod) => lod.id === 'low' && isPublicLod(lod, allowedHosts))) {
    blockers.push('mobile-export');
  }
  if (release.runtimeStatus !== 'ready') {
    blockers.push('runtime-integration');
  }
  if (release.deviceValidationStatus !== 'passed') {
    blockers.push('device-validation');
  }
  const hotspots = Array.isArray(asset.hotspots) ? asset.hotspots : [];
  const hotspotIds = hotspots.map((hotspot) => hotspot.id);
  const nodeNames = hotspots.map((hotspot) => hotspot.nodeName);
  if (!hotspots.length
    || new Set(hotspotIds).size !== hotspotIds.length
    || new Set(nodeNames).size !== nodeNames.length
    || hotspots.some((hotspot) => !ID_PATTERN.test(hotspot.id || '')
      || !/^[A-Za-z0-9_.-]{1,120}$/.test(hotspot.nodeName || ''))) {
    blockers.push('hotspot-anchors');
  }
  return { valid: blockers.length === 0, blockers };
}

function localizeHotspot(hotspot, language) {
  return {
    id: hotspot.id,
    title: getLocalized(hotspot.title, language),
    prompt: getLocalized(hotspot.prompt, language)
  };
}

function buildAssetView(
  asset,
  language = 'zh',
  allowedHosts = modelAssetConfig.allowedModelHosts,
  rightsRegistry = mediaAssets
) {
  if (!asset || typeof asset !== 'object' || Array.isArray(asset)) {
    return null;
  }
  const safeLanguage = normalizeLanguage(language);
  const validation = validatePublishedAsset(asset, allowedHosts, rightsRegistry);
  const lods = Array.isArray(asset.lods) ? asset.lods : [];
  const hotspots = Array.isArray(asset.hotspots) ? asset.hotspots : [];
  const publicLods = validation.valid
    ? lods.filter((lod) => isPublicLod(lod, allowedHosts))
    : [];
  const publicLowLod = publicLods.find((lod) => lod.id === 'low') || null;

  return {
    id: asset.id,
    version: asset.version,
    placeId: asset.placeId,
    status: asset.status,
    title: getLocalized(asset.title, safeLanguage),
    accuracyStatement: getLocalized(asset.accuracyStatement, safeLanguage),
    sourceStatus: asset.source && asset.source.rightsStatus ? asset.source.rightsStatus : 'unknown',
    modelReady: validation.valid,
    activeLod: publicLowLod ? {
      id: publicLowLod.id,
      version: publicLowLod.version,
      url: publicLowLod.url,
      byteSize: publicLowLod.byteSize,
      sha256: publicLowLod.sha256
    } : null,
    lods: lods.map((lod) => ({
      id: lod.id,
      version: lod.version,
      status: lod.status,
      maxBytes: lod.maxBytes,
      maxTriangles: lod.maxTriangles,
      maxDrawCalls: lod.maxDrawCalls,
      maxMaterials: lod.maxMaterials,
      maxTextureSize: lod.maxTextureSize,
      loadable: validation.valid && isPublicLod(lod, allowedHosts)
    })),
    blockers: validation.blockers,
    hotspots: hotspots.map((hotspot) => localizeHotspot(hotspot, safeLanguage))
  };
}

function getAssetForPlace(placeId, language = 'zh') {
  if (typeof placeId !== 'string' || !ID_PATTERN.test(placeId)) {
    return null;
  }

  const asset = modelAssets.find((item) => item.placeId === placeId);
  return asset ? buildAssetView(asset, language) : null;
}

module.exports = {
  buildAssetView,
  getAssetForPlace,
  isPublicLod,
  validatePublishedAsset
};
