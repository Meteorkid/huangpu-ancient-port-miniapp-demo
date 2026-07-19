const mediaAssets = require('../data/media-assets');
const mediaAssetConfig = require('../config/media-asset-config');

const ID_PATTERN = /^[a-z0-9-]{1,80}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const APPROVED_RIGHTS_STATUSES = ['approved-original', 'approved-licensed'];
const MEDIA_TYPES = ['image', 'audio', 'video', 'model', 'font', 'texture', 'icon'];
const ALLOWED_USES = ['miniapp', 'public-repository'];
const TYPE_EXTENSIONS = {
  image: ['.png', '.jpg', '.jpeg', '.webp', '.gif'],
  audio: ['.mp3', '.m4a', '.wav'],
  video: ['.mp4', '.webm'],
  model: ['.glb'],
  font: ['.ttf', '.otf', '.woff2'],
  texture: ['.png', '.jpg', '.jpeg', '.webp'],
  icon: ['.png', '.webp']
};
const REPOSITORY_MEDIA_EXTENSIONS = [
  '.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif',
  '.mp3', '.m4a', '.wav', '.aac', '.flac',
  '.mp4', '.mov', '.webm', '.mkv',
  '.glb', '.gltf', '.obj', '.fbx', '.blend', '.dae', '.stl', '.usd', '.usdz',
  '.hdr', '.exr', '.ttf', '.otf', '.woff', '.woff2'
];
const CITATION_FORBIDDEN_FIELDS = [
  'imageUrl',
  'gallery',
  'audioUrl',
  'videoUrl',
  'modelUrl',
  'downloadUrl',
  'attachmentUrl',
  'media',
  'body',
  'content',
  'excerpt'
];

function isNonEmptyString(value, maxLength = 200) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

function isValidIdList(value) {
  return Array.isArray(value)
    && new Set(value).size === value.length
    && value.every((item) => typeof item === 'string' && ID_PATTERN.test(item));
}

function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function hasLocalizedText(value) {
  return value
    && typeof value === 'object'
    && !Array.isArray(value)
    && isNonEmptyString(value.zh, 300)
    && isNonEmptyString(value.en, 300);
}

function isSafeCitationUrl(url) {
  if (typeof url !== 'string'
    || url.length > 1000
    || /[\s\u0000-\u001F@#\\]/.test(url)
    || url.includes('../')) {
    return false;
  }
  const match = url.match(/^https:\/\/([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(\/[^\s#]*)$/i);
  return Boolean(match) && !match[1].includes('..');
}

function isSafeLocalPath(path, allowedPrefixes = mediaAssetConfig.allowedLocalPrefixes) {
  return typeof path === 'string'
    && path.length <= 500
    && /^\/[A-Za-z0-9._/-]+$/.test(path)
    && !path.includes('..')
    && !path.includes('//')
    && Array.isArray(allowedPrefixes)
    && allowedPrefixes.some((prefix) => path.startsWith(prefix));
}

function isSafeHttpsUrl(url, allowedHosts = mediaAssetConfig.allowedMediaHosts) {
  if (typeof url !== 'string' || url.length > 1000 || /[@?#]/.test(url)) {
    return false;
  }
  const match = url.match(/^https:\/\/([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)\/[A-Za-z0-9._~!$&'()*+,;=:%/-]+$/i);
  if (!match || match[1].includes('..') || url.includes('../') || url.includes('//', 8)) {
    return false;
  }
  const host = match[1].toLocaleLowerCase();
  return Array.isArray(allowedHosts)
    && allowedHosts.map((item) => String(item).toLocaleLowerCase()).includes(host);
}

function hasExpectedExtension(pathOrUrl, type) {
  const extensions = TYPE_EXTENSIONS[type];
  const normalized = typeof pathOrUrl === 'string' ? pathOrUrl.toLocaleLowerCase() : '';
  return Array.isArray(extensions) && extensions.some((extension) => normalized.endsWith(extension));
}

function isSafeAssetLocation(asset, options) {
  return hasExpectedExtension(asset.pathOrUrl, asset.type)
    && (isSafeLocalPath(asset.pathOrUrl, options.allowedLocalPrefixes)
      || isSafeHttpsUrl(asset.pathOrUrl, options.allowedMediaHosts));
}

function validateMediaRights(asset, options = {}) {
  const blockers = [];
  const expectedType = options.expectedType;
  const intendedUse = options.intendedUse;
  if (!asset || typeof asset !== 'object' || Array.isArray(asset)) {
    return { valid: false, blockers: ['invalid-manifest'] };
  }
  if (!ID_PATTERN.test(asset.id || '')
    || !MEDIA_TYPES.includes(asset.type)
    || (expectedType && asset.type !== expectedType)
    || !isValidIdList(asset.sourceReferenceIds)) {
    blockers.push('invalid-manifest');
  }
  if (!APPROVED_RIGHTS_STATUSES.includes(asset.rightsStatus)) {
    blockers.push('rights-status');
  }
  if (!isNonEmptyString(asset.creator)
    || !isNonEmptyString(asset.rightsOwner)
    || !isNonEmptyString(asset.licenseId)
    || !isNonEmptyString(asset.proofReference)
    || !isNonEmptyString(asset.attribution, 500)
    || !isValidDate(asset.reviewedAt)) {
    blockers.push('rights-metadata');
  }
  if (!Array.isArray(asset.allowedUses)
    || new Set(asset.allowedUses).size !== asset.allowedUses.length
    || asset.allowedUses.some((item) => !ALLOWED_USES.includes(item))
    || !ALLOWED_USES.includes(intendedUse)
    || !asset.allowedUses.includes(intendedUse)) {
    blockers.push('use-not-approved');
  }
  return { valid: blockers.length === 0, blockers };
}

function validateCitationSource(source) {
  const blockers = [];
  if (!source || typeof source !== 'object' || Array.isArray(source)) {
    return { valid: false, blockers: ['invalid-citation'] };
  }
  if (!ID_PATTERN.test(source.id || '')
    || !hasLocalizedText(source.title)
    || !hasLocalizedText(source.publisher)
    || !ID_PATTERN.test(source.sourceType || '')
    || !isNonEmptyString(source.sourceLevel, 20)
    || source.titleTranslationStatus !== 'project-translation'
    || !isSafeCitationUrl(source.url)
    || !isValidDate(source.accessedAt)) {
    blockers.push('invalid-citation');
  }
  if (source.rightsStatus !== 'citation-only') {
    blockers.push('citation-rights-status');
  }
  if (CITATION_FORBIDDEN_FIELDS.some((field) => Object.prototype.hasOwnProperty.call(source, field))) {
    blockers.push('citation-content');
  }
  return { valid: blockers.length === 0, blockers };
}

function auditRepositoryMediaPaths(filePaths, options = {}) {
  if (!Array.isArray(filePaths)) {
    return [{ path: '', reason: 'invalid-file-list' }];
  }
  const registry = Array.isArray(options.registry) ? options.registry : mediaAssets;
  const violations = [];
  filePaths.forEach((filePath) => {
    if (typeof filePath !== 'string'
      || filePath.length > 500
      || filePath.includes('..')
      || filePath.includes('\\')) {
      violations.push({ path: typeof filePath === 'string' ? filePath : '', reason: 'invalid-file-path' });
      return;
    }
    const normalizedPath = filePath.replace(/^\/+/, '').replace(/^miniapp\//, '');
    const lowerPath = normalizedPath.toLocaleLowerCase();
    if (!REPOSITORY_MEDIA_EXTENSIONS.some((extension) => lowerPath.endsWith(extension))) {
      return;
    }
    const asset = registry.find((item) => item && item.pathOrUrl === `/${normalizedPath}`);
    if (!asset) {
      violations.push({ path: filePath, reason: 'unregistered-media' });
      return;
    }
    if (!resolveMediaAsset(asset.id, {
      expectedType: asset.type,
      intendedUse: 'public-repository',
      registry,
      allowedLocalPrefixes: options.allowedLocalPrefixes
    })) {
      violations.push({ path: filePath, reason: 'resource-not-approved' });
    }
  });
  return violations;
}

function resolveMediaAsset(assetId, options = {}) {
  if (typeof assetId !== 'string' || !ID_PATTERN.test(assetId)) {
    return null;
  }

  const registry = Array.isArray(options.registry) ? options.registry : mediaAssets;
  const asset = registry.find((item) => item && item.id === assetId);
  const rights = validateMediaRights(asset, options);
  if (!rights.valid
    || !isSafeAssetLocation(asset, options)) {
    return null;
  }

  return {
    id: asset.id,
    type: asset.type,
    pathOrUrl: asset.pathOrUrl,
    attribution: asset.attribution
  };
}

module.exports = {
  auditRepositoryMediaPaths,
  resolveMediaAsset,
  validateCitationSource,
  validateMediaRights
};
