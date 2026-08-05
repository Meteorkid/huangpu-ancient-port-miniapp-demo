const assert = require('node:assert/strict');
const test = require('node:test');

const fieldValidationService = require('../services/field-validation-service');

const guide = {
  placeId: 'yuehai-customs',
  destination: {
    coordinateSystem: 'gcj02',
    latitude: 23.0924,
    longitude: 113.3952
  }
};

function buildScenario(id, overrides = {}) {
  return {
    id,
    locationAccuracyMeters: 18,
    bearingSectorCorrect: true,
    textLandmarkReached: true,
    turnByTurnClaimAbsent: true,
    ...overrides
  };
}

function buildRun(platform) {
  return {
    id: `${platform}-device-1`,
    platform,
    scenarios: fieldValidationService.REQUIRED_SCENARIOS.map((id) => buildScenario(id))
  };
}

function buildReport(overrides = {}) {
  return {
    id: 'yuehai-customs-field-2026-08',
    version: 1,
    status: 'passed',
    placeId: 'yuehai-customs',
    coordinateSystem: 'gcj02',
    destination: {
      latitude: 23.0924,
      longitude: 113.3952
    },
    completedAt: '2026-08-05',
    evidenceReference: 'field-evidence/yuehai-customs-2026-08',
    reviewerApproved: true,
    deviceRuns: fieldValidationService.REQUIRED_PLATFORMS.map(buildRun),
    fallbackChecks: Object.fromEntries(
      fieldValidationService.REQUIRED_FALLBACKS.map((key) => [key, true])
    ),
    ...overrides
  };
}

test('现场报告必须同时通过 iOS、Android、三个场景与降级回归', () => {
  assert.deepEqual(fieldValidationService.validateFieldReport(buildReport(), guide), {
    valid: true,
    blockers: []
  });
});

test('坐标不匹配、缺少平台或降级失败时拒绝发布', () => {
  const coordinateMismatch = buildReport({
    destination: { latitude: 23.1, longitude: 113.4 }
  });
  assert.deepEqual(
    fieldValidationService.validateFieldReport(coordinateMismatch, guide).blockers,
    ['coordinate-mismatch']
  );

  const missingAndroid = buildReport({ deviceRuns: [buildRun('ios')] });
  assert.deepEqual(
    fieldValidationService.validateFieldReport(missingAndroid, guide).blockers,
    ['device-regression']
  );

  const fallbackFailed = buildReport({
    fallbackChecks: {
      ...buildReport().fallbackChecks,
      magneticInterference: false
    }
  });
  assert.deepEqual(
    fieldValidationService.validateFieldReport(fallbackFailed, guide).blockers,
    ['fallback-regression']
  );
});

test('定位过粗、缺少文字到达或出现转弯承诺时拒绝真机通过', () => {
  const scenarios = fieldValidationService.REQUIRED_SCENARIOS.map((id) => buildScenario(id));
  scenarios[0] = buildScenario('waterfront', { locationAccuracyMeters: 61 });
  const report = buildReport({
    deviceRuns: [
      { ...buildRun('ios'), scenarios },
      buildRun('android')
    ]
  });
  assert.deepEqual(
    fieldValidationService.validateFieldReport(report, guide).blockers,
    ['device-regression']
  );
});
