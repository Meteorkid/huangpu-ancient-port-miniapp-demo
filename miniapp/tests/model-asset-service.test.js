const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const mediaAssets = require('../data/media-assets');
const modelAssets = require('../data/model-assets');
const modelAssetService = require('../services/model-asset-service');

function readGlbJson(filePath) {
  const buffer = fs.readFileSync(filePath);
  assert.equal(buffer.readUInt32LE(0), 0x46546C67);
  assert.equal(buffer.readUInt32LE(4), 2);
  const jsonLength = buffer.readUInt32LE(12);
  assert.equal(buffer.readUInt32LE(16), 0x4E4F534A);
  return JSON.parse(buffer.subarray(20, 20 + jsonLength).toString('utf8').trim());
}

test('粤海第一关模型清单包含双语热点、来源状态和移动端预算', () => {
  assert.equal(modelAssets.length, 1);

  const [asset] = modelAssets;
  assert.equal(asset.placeId, 'yuehai-customs');
  assert.equal(asset.hotspots.length, 6);
  assert.equal(asset.lods.map((lod) => lod.id).join(','), 'low,standard');
  assert.equal(asset.lods[0].maxBytes, 2 * 1024 * 1024);
  assert.equal(asset.lods[1].maxBytes, 5 * 1024 * 1024);
  assert.equal(asset.source.resourceId, 'yuehai-customs-low-model-01');
  assert.equal(asset.source.rightsStatus, 'approved');
  assert.equal(asset.source.provenanceStatus, 'approved');
  assert.equal(asset.lods[0].status, 'validated-local');
  assert.equal(asset.lods[0].byteSize <= asset.lods[0].maxBytes, true);

  asset.hotspots.forEach((hotspot) => {
    assert.equal(typeof hotspot.title.zh, 'string');
    assert.equal(typeof hotspot.title.en, 'string');
    assert.equal(hotspot.title.zh.length > 0, true);
    assert.equal(hotspot.title.en.length > 0, true);
  });
});

test('原创 Low GLB 的哈希、预算与六个热点节点可重复审计', () => {
  const asset = modelAssets[0];
  const lowLod = asset.lods.find((lod) => lod.id === 'low');
  const rights = mediaAssets.find((item) => item.id === asset.source.resourceId);
  const modelPath = path.resolve(__dirname, '..', rights.pathOrUrl.replace(/^\//, ''));
  const metricsPath = modelPath.replace(/\.glb$/, '.metrics.json');
  const buffer = fs.readFileSync(modelPath);
  const metrics = JSON.parse(fs.readFileSync(metricsPath, 'utf8'));
  const glb = readGlbJson(modelPath);
  const nodeNames = new Set((glb.nodes || []).map((node) => node.name));

  assert.equal(buffer.length, lowLod.byteSize);
  assert.equal(crypto.createHash('sha256').update(buffer).digest('hex'), lowLod.sha256);
  ['byteSize', 'triangleCount', 'drawCallCount', 'materialCount', 'maxTextureDimension', 'sha256']
    .forEach((key) => assert.equal(metrics[key], lowLod[key]));
  asset.hotspots.forEach((hotspot) => assert.equal(nodeNames.has(hotspot.nodeName), true));
});

test('未发布模型只返回诚实降级状态，不暴露可加载 URL', () => {
  const asset = modelAssetService.getAssetForPlace('yuehai-customs', 'en');

  assert.equal(asset.title, 'Yuehai First Customs mobile model');
  assert.equal(asset.modelReady, false);
  assert.equal(asset.activeLod, null);
  assert.equal(asset.blockers.includes('publication-status'), true);
  assert.equal(asset.blockers.includes('mobile-export'), true);
  assert.equal(asset.blockers.includes('runtime-integration'), true);
  assert.equal(asset.blockers.includes('device-validation'), true);
  assert.equal(asset.blockers.includes('rights-review'), false);
  assert.equal(asset.blockers.includes('resource-rights'), false);
  assert.equal(asset.blockers.includes('provenance-review'), false);
  assert.equal(asset.blockers.includes('hotspot-anchors'), false);
  assert.equal(asset.lods.every((lod) => lod.loadable === false), true);
  assert.equal(asset.hotspots[0].title, 'Main plaque');
  assert.equal(modelAssetService.getAssetForPlace('../invalid', 'en'), null);
  assert.equal(modelAssetService.getAssetForPlace('missing-place', 'en'), null);
});

test('只有 HTTPS GLB、有效校验值和预算内体积才可标记为可加载', () => {
  const baseLod = {
    id: 'low',
    version: 1,
    format: 'glb',
    status: 'published',
    url: 'https://assets.example.org/models/yuehai-low.glb',
    byteSize: 1024 * 1024,
    maxBytes: 2 * 1024 * 1024,
    maxTriangles: 35000,
    maxDrawCalls: 20,
    maxMaterials: 4,
    maxTextureSize: 1024,
    triangleCount: 12000,
    drawCallCount: 8,
    materialCount: 4,
    maxTextureDimension: 1024,
    sha256: 'a'.repeat(64)
  };

  const allowedHosts = ['assets.example.org'];
  assert.equal(modelAssetService.isPublicLod(baseLod, allowedHosts), true);
  assert.equal(modelAssetService.isPublicLod({ ...baseLod, url: 'http://assets.example.org/model.glb' }, allowedHosts), false);
  assert.equal(modelAssetService.isPublicLod({ ...baseLod, url: 'https://assets.example.org/model.blend' }, allowedHosts), false);
  assert.equal(modelAssetService.isPublicLod({ ...baseLod, url: 'https://evil.example/model.glb' }, allowedHosts), false);
  assert.equal(modelAssetService.isPublicLod({ ...baseLod, byteSize: 3 * 1024 * 1024 }, allowedHosts), false);
  assert.equal(modelAssetService.isPublicLod({ ...baseLod, maxBytes: 100 * 1024 * 1024 }, allowedHosts), false);
  assert.equal(modelAssetService.isPublicLod({ ...baseLod, triangleCount: 40000 }, allowedHosts), false);
  assert.equal(modelAssetService.isPublicLod({ ...baseLod, drawCallCount: 21 }, allowedHosts), false);
  assert.equal(modelAssetService.isPublicLod({ ...baseLod, sha256: '../bad' }, allowedHosts), false);
});

test('资产级授权、来源、运行时、真机与热点门槛全部通过后才暴露 Low LOD', () => {
  const asset = JSON.parse(JSON.stringify(modelAssets[0]));
  asset.status = 'published';
  asset.source = {
    ...asset.source,
    resourceId: 'original-yuehai-model-master',
    rightsStatus: 'approved',
    provenanceStatus: 'approved',
    licenseId: 'huangpu-public-demo-license',
    attribution: 'Huangpu project reviewed reconstruction'
  };
  asset.release = {
    runtimeStatus: 'ready',
    deviceValidationStatus: 'passed'
  };
  asset.lods[0] = {
    ...asset.lods[0],
    status: 'published',
    url: 'https://assets.example.org/models/yuehai-low.glb',
    byteSize: 1024 * 1024,
    triangleCount: 12000,
    drawCallCount: 12,
    materialCount: 4,
    maxTextureDimension: 1024,
    sha256: 'b'.repeat(64)
  };
  asset.hotspots = asset.hotspots.map((hotspot) => ({
    ...hotspot,
    nodeName: `hotspot_${hotspot.id.replace(/-/g, '_')}`
  }));
  const allowedHosts = ['assets.example.org'];
  const approvedRights = {
    id: asset.source.resourceId,
    type: 'model',
    rightsStatus: 'approved-original',
    creator: 'Huangpu Mini Program Team',
    rightsOwner: 'Huangpu Mini Program Team',
    sourceReferenceIds: [],
    licenseId: 'internal-original-v1',
    proofReference: 'rights-record-yuehai-model-master',
    allowedUses: ['miniapp', 'public-repository'],
    attribution: '© Huangpu Mini Program Team',
    reviewedAt: '2026-07-19',
    pathOrUrl: ''
  };

  assert.deepEqual(modelAssetService.validatePublishedAsset(asset, allowedHosts, [approvedRights]), {
    valid: true,
    blockers: []
  });
  const view = modelAssetService.buildAssetView(asset, 'en', allowedHosts, [approvedRights]);
  assert.equal(view.modelReady, true);
  assert.equal(view.activeLod.url, asset.lods[0].url);
  assert.equal(view.lods.find((lod) => lod.id === 'low').loadable, true);

  const rightsBlocked = modelAssetService.buildAssetView(asset, 'en', allowedHosts, [{
    ...approvedRights,
    rightsStatus: 'pending-review'
  }]);
  assert.equal(rightsBlocked.modelReady, false);
  assert.equal(rightsBlocked.blockers.includes('resource-rights'), true);
  assert.equal(rightsBlocked.activeLod, null);

  asset.source.rightsStatus = 'pending-review';
  const blockedView = modelAssetService.buildAssetView(asset, 'en', allowedHosts, [approvedRights]);
  assert.equal(blockedView.modelReady, false);
  assert.equal(blockedView.activeLod, null);
  assert.equal(blockedView.lods.every((lod) => lod.loadable === false), true);
});
