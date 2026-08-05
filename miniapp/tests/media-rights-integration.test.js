const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const heritageItems = require('../data/heritage');
const mediaAssets = require('../data/media-assets');
const modelAssets = require('../data/model-assets');
const mediaAssetService = require('../services/media-asset-service');

function listFiles(directory, root = directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    // 外置卷（exFAT/SMB）会为每个文件生成 AppleDouble 元数据副本，例如 ._cover.jpg。
    // 它们不是可展示媒体、已被 .gitignore 排除，扫描时跳过以免审计假失败。
    if (entry.name.startsWith('._')) {
      return [];
    }
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return entry.name === 'node_modules' ? [] : listFiles(absolutePath, root);
    }
    return [path.relative(root, absolutePath).split(path.sep).join('/')];
  });
}

test('miniapp 目录不包含未登记或未批准公开的媒体文件', () => {
  const miniappRoot = path.resolve(__dirname, '..');
  const violations = mediaAssetService.auditRepositoryMediaPaths(listFiles(miniappRoot));

  assert.deepEqual(violations, []);
});

test('内容只保存资源 ID，原创低模通过权利审计但未越过发布门槛', () => {
  heritageItems.forEach((item) => {
    assert.equal(typeof item.imageAssetId, 'string');
    assert.equal(Array.isArray(item.galleryAssetIds), true);
    assert.equal(Object.prototype.hasOwnProperty.call(item, 'imageUrl'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(item, 'gallery'), false);
  });

  assert.equal(new Set(mediaAssets.map((item) => item.id)).size, mediaAssets.length);
  const modelRights = mediaAssets.find((item) => item.id === modelAssets[0].source.resourceId);
  assert.equal(modelRights.rightsStatus, 'approved-original');
  assert.equal(mediaAssetService.validateMediaRights(modelRights, {
    expectedType: 'model',
    intendedUse: 'miniapp'
  }).valid, true);
  assert.equal(modelAssets[0].status, 'preparing');
  assert.equal(modelAssets[0].release.runtimeStatus, 'pending-integration');
  assert.equal(modelAssets[0].release.deviceValidationStatus, 'pending');
});

test('运行时代码不硬编码媒体 URL 或静态媒体 src', () => {
  const miniappRoot = path.resolve(__dirname, '..');
  const allowedManifestFiles = new Set(['data/media-assets.js', 'data/model-assets.js']);
  const sourceFiles = listFiles(miniappRoot).filter((filePath) => (
    !filePath.startsWith('tests/')
    && /\.(?:js|json|wxml|wxss)$/.test(filePath)
    && !allowedManifestFiles.has(filePath)
  ));
  const violations = [];

  sourceFiles.forEach((filePath) => {
    const source = fs.readFileSync(path.join(miniappRoot, filePath), 'utf8');
    const hasRemoteMediaUrl = /https:\/\/[^\s'"`<>]+\.(?:png|jpe?g|webp|gif|svg|avif|mp3|m4a|wav|mp4|mov|webm|glb|gltf|obj|fbx|blend|ttf|otf|woff2?)(?:[?#][^\s'"`<>]*)?/i.test(source);
    const hasStaticMediaSource = filePath.endsWith('.wxml')
      && /<(?:image|audio|video|model)[^>]*\bsrc=["'](?!\{\{)[^"']+["']/i.test(source);
    const hasStylesheetAsset = filePath.endsWith('.wxss')
      && /url\(\s*["']?(?!data:)[^"')]+["']?\s*\)/i.test(source);
    if (hasRemoteMediaUrl || hasStaticMediaSource || hasStylesheetAsset) {
      violations.push(filePath);
    }
  });

  assert.deepEqual(violations, []);
});

test('内容引用的图片资源都能通过授权解析且文件存在', () => {
  const miniappRoot = path.resolve(__dirname, '..');
  const referencedIds = heritageItems.flatMap((item) => [item.imageAssetId, ...item.galleryAssetIds])
    .filter(Boolean);
  const unresolved = [];

  assert.notEqual(referencedIds.length, 0);
  referencedIds.forEach((assetId) => {
    const asset = mediaAssetService.resolveMediaAsset(assetId, {
      expectedType: 'image',
      intendedUse: 'miniapp'
    });
    if (!asset) {
      unresolved.push({ assetId, reason: 'not-approved' });
      return;
    }
    if (!fs.existsSync(path.join(miniappRoot, asset.pathOrUrl.replace(/^\//, '')))) {
      unresolved.push({ assetId, reason: 'file-missing' });
    }
  });

  assert.deepEqual(unresolved, []);
});
