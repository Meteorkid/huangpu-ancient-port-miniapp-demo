const assert = require('node:assert/strict');
const test = require('node:test');

const mediaAssetService = require('../services/media-asset-service');

test('未登记或待审核资源不能解析为可展示媒体', () => {
  const registry = [{
    id: 'pending-photo',
    type: 'image',
    rightsStatus: 'pending-review',
    pathOrUrl: '/assets/approved/pending-photo.webp'
  }];

  assert.equal(mediaAssetService.resolveMediaAsset('missing-photo', {
    expectedType: 'image',
    intendedUse: 'miniapp',
    registry
  }), null);
  assert.equal(mediaAssetService.resolveMediaAsset('pending-photo', {
    expectedType: 'image',
    intendedUse: 'miniapp',
    registry
  }), null);
});

test('只有权利记录完整且用途匹配的原创资源可以解析', () => {
  const original = {
    id: 'original-port-sketch',
    type: 'image',
    rightsStatus: 'approved-original',
    creator: 'Huangpu Mini Program Team',
    rightsOwner: 'Huangpu Mini Program Team',
    sourceReferenceIds: [],
    licenseId: 'internal-original-v1',
    proofReference: 'rights-record-original-port-sketch',
    allowedUses: ['miniapp', 'public-repository'],
    attribution: '© Huangpu Mini Program Team',
    reviewedAt: '2026-07-19',
    pathOrUrl: '/assets/approved/original-port-sketch.webp'
  };

  assert.deepEqual(mediaAssetService.resolveMediaAsset(original.id, {
    expectedType: 'image',
    intendedUse: 'miniapp',
    registry: [original]
  }), {
    id: original.id,
    type: 'image',
    pathOrUrl: original.pathOrUrl,
    attribution: original.attribution
  });
  assert.equal(mediaAssetService.resolveMediaAsset(original.id, {
    expectedType: 'video',
    intendedUse: 'miniapp',
    registry: [original]
  }), null);
  assert.equal(mediaAssetService.resolveMediaAsset(original.id, {
    expectedType: 'image',
    intendedUse: 'commercial-campaign',
    registry: [original]
  }), null);
  assert.equal(mediaAssetService.resolveMediaAsset(original.id, {
    expectedType: 'image',
    intendedUse: 'miniapp',
    registry: [{ ...original, creator: '' }]
  }), null);
});

test('明确授权的远程媒体只接受 HTTPS 主机白名单和匹配类型', () => {
  const licensed = {
    id: 'licensed-port-audio',
    type: 'audio',
    rightsStatus: 'approved-licensed',
    creator: 'Licensed Narrator',
    rightsOwner: 'Licensed Publisher',
    sourceReferenceIds: ['source-license-contract'],
    licenseId: 'license-audio-2026',
    proofReference: 'rights-record-licensed-port-audio',
    allowedUses: ['miniapp'],
    attribution: 'Audio used with permission',
    reviewedAt: '2026-07-19',
    pathOrUrl: 'https://media.example.org/audio/port-introduction.mp3'
  };
  const options = {
    expectedType: 'audio',
    intendedUse: 'miniapp',
    allowedMediaHosts: ['media.example.org'],
    registry: [licensed]
  };

  assert.equal(mediaAssetService.resolveMediaAsset(licensed.id, options).pathOrUrl, licensed.pathOrUrl);
  assert.equal(mediaAssetService.resolveMediaAsset(licensed.id, {
    ...options,
    registry: [{ ...licensed, pathOrUrl: 'http://media.example.org/audio/port-introduction.mp3' }]
  }), null);
  assert.equal(mediaAssetService.resolveMediaAsset(licensed.id, {
    ...options,
    registry: [{ ...licensed, pathOrUrl: 'https://other.example.org/audio/port-introduction.mp3' }]
  }), null);
  assert.equal(mediaAssetService.resolveMediaAsset(licensed.id, {
    ...options,
    registry: [{ ...licensed, pathOrUrl: 'https://media.example.org/audio/port-introduction.webp' }]
  }), null);
});

test('模型可先核验集中权利记录而不暴露母版路径', () => {
  const modelRights = {
    id: 'original-yuehai-model-master',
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

  assert.deepEqual(mediaAssetService.validateMediaRights(modelRights, {
    expectedType: 'model',
    intendedUse: 'miniapp'
  }), {
    valid: true,
    blockers: []
  });
  assert.equal(mediaAssetService.validateMediaRights({
    ...modelRights,
    rightsStatus: 'pending-review'
  }, {
    expectedType: 'model',
    intendedUse: 'miniapp'
  }).valid, false);
});

test('citation-only 资料只允许安全书目信息而不能携带媒体或网页正文', () => {
  const citation = {
    id: 'source-official-port-history',
    title: { zh: '官方港口资料', en: 'Official Port History' },
    publisher: { zh: '广州市有关机构', en: 'Guangzhou authority' },
    sourceType: 'official',
    sourceLevel: 'A',
    titleTranslationStatus: 'project-translation',
    rightsStatus: 'citation-only',
    url: 'https://example.gov.cn/history/content/post_1.html?id=1',
    accessedAt: '2026-07-19'
  };

  assert.equal(mediaAssetService.validateCitationSource(citation).valid, true);
  assert.equal(mediaAssetService.validateCitationSource({
    ...citation,
    imageUrl: 'https://example.gov.cn/history/photo.jpg'
  }).valid, false);
  assert.equal(mediaAssetService.validateCitationSource({
    ...citation,
    body: 'Copied webpage body'
  }).valid, false);
  assert.equal(mediaAssetService.validateCitationSource({
    ...citation,
    rightsStatus: 'approved-licensed'
  }).valid, false);
});

test('公开仓库审计会报告未登记和未批准的媒体文件', () => {
  const approved = {
    id: 'original-approved-image',
    type: 'image',
    rightsStatus: 'approved-original',
    creator: 'Huangpu Mini Program Team',
    rightsOwner: 'Huangpu Mini Program Team',
    sourceReferenceIds: [],
    licenseId: 'internal-original-v1',
    proofReference: 'rights-record-original-approved-image',
    allowedUses: ['miniapp', 'public-repository'],
    attribution: '© Huangpu Mini Program Team',
    reviewedAt: '2026-07-19',
    pathOrUrl: '/assets/approved/original-approved-image.webp'
  };
  const pending = {
    ...approved,
    id: 'pending-image',
    rightsStatus: 'pending-review',
    pathOrUrl: '/assets/approved/pending-image.webp'
  };

  assert.deepEqual(mediaAssetService.auditRepositoryMediaPaths([
    'assets/approved/original-approved-image.webp',
    'assets/approved/pending-image.webp',
    'pages/home/unregistered.jpg',
    'pages/home/index.js'
  ], {
    registry: [approved, pending]
  }), [
    { path: 'assets/approved/pending-image.webp', reason: 'resource-not-approved' },
    { path: 'pages/home/unregistered.jpg', reason: 'unregistered-media' }
  ]);
});
