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
  assert.equal(landmarkGuideService.hasGuideForPlace('yuehai-customs'), false);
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
    release: {
      fieldValidationStatus: 'passed',
      validationReportId: 'yuehai-customs-field-2026-08'
    }
  };

  const validReport = {
    id: 'yuehai-customs-field-2026-08',
    version: 1,
    status: 'passed',
    placeId: 'yuehai-customs',
    coordinateSystem: 'gcj02',
    destination: {
      latitude: source.destination.latitude,
      longitude: source.destination.longitude
    },
    completedAt: '2026-08-05',
    evidenceReference: 'field-evidence/yuehai-customs-2026-08',
    reviewerApproved: true,
    deviceRuns: ['ios', 'android'].map((platform) => ({
      id: `${platform}-device-1`,
      platform,
      scenarios: ['waterfront', 'lane', 'entrance'].map((id) => ({
        id,
        locationAccuracyMeters: 18,
        bearingSectorCorrect: true,
        textLandmarkReached: true,
        turnByTurnClaimAbsent: true
      }))
    })),
    fallbackChecks: {
      permissionDenied: true,
      permissionRevoked: true,
      preciseLocationDisabled: true,
      magneticInterference: true
    }
  };

  assert.equal(landmarkGuideService.isNavigationReady(readyGuide, [validReport]), true);
  assert.equal(landmarkGuideService.isNavigationReady({
    ...readyGuide,
    destination: { ...readyGuide.destination, coordinateSystem: 'wgs84' }
  }, [validReport]), false);
  assert.equal(landmarkGuideService.isNavigationReady({
    ...readyGuide,
    release: { fieldValidationStatus: 'pending' }
  }, [validReport]), false);
  assert.equal(landmarkGuideService.isNavigationReady(readyGuide, []), false);
});
