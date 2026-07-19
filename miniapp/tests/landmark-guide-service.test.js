const assert = require('node:assert/strict');
const test = require('node:test');

const landmarkGuides = require('../data/landmark-guides');
const landmarkGuideService = require('../services/landmark-guide-service');

test('文字地标配置独立于模型资产并完整提供双语内容', () => {
  assert.equal(landmarkGuides.length, 1);
  const guide = landmarkGuideService.getGuideForPlace('yuehai-customs', 'en');

  assert.equal(guide.id, 'yuehai-customs-landmark-guide');
  assert.equal(guide.navigationReady, false);
  assert.equal(guide.destination.coordinateSystem, 'gcj02');
  assert.equal(guide.destination.navigationReady, false);
  assert.match(guide.landmarkHint, /plaque/);
  assert.match(guide.arrivalHint, /Confirm arrival manually/);
  assert.equal(landmarkGuideService.getGuideForPlace('../invalid', 'en'), null);
});

test('只有发布、GCJ-02、现场坐标核验和现场验证全部通过才可定位', () => {
  const source = landmarkGuides[0];
  const readyGuide = {
    ...source,
    status: 'published',
    destination: {
      ...source.destination,
      coordinateSystem: 'gcj02',
      verificationStatus: 'field-verified'
    },
    release: { fieldValidationStatus: 'passed' }
  };

  assert.equal(landmarkGuideService.isNavigationReady(readyGuide), true);
  assert.equal(landmarkGuideService.isNavigationReady({
    ...readyGuide,
    destination: { ...readyGuide.destination, coordinateSystem: 'wgs84' }
  }), false);
  assert.equal(landmarkGuideService.isNavigationReady({
    ...readyGuide,
    release: { fieldValidationStatus: 'pending' }
  }), false);
});
