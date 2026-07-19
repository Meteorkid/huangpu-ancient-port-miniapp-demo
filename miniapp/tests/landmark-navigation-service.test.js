const assert = require('node:assert/strict');
const test = require('node:test');

const navigationService = require('../services/landmark-navigation-service');

const NOW = 1_800_000_000_000;
const verifiedDestination = {
  latitude: 23.0924,
  longitude: 113.3952,
  coordinateSystem: 'gcj02',
  verificationStatus: 'field-verified',
  navigationReady: true
};

function buildLocation(overrides = {}) {
  return {
    latitude: 23.0919,
    longitude: 113.3947,
    accuracy: 12,
    timestamp: NOW - 1000,
    ...overrides
  };
}

function buildCompassSamples(direction = 42, accuracy = 'high') {
  return [-2, -1, 0, 1, 2].map((offset, index) => ({
    direction: direction + offset,
    accuracy,
    timestamp: NOW - (4 - index) * 200
  }));
}

test('计算直线距离、初始方位和跨 0 度角度时保持有限结果', () => {
  const distance = navigationService.calculateDistanceMeters(
    { latitude: 23.0922, longitude: 113.3949 },
    { latitude: 23.0922, longitude: 113.3949 }
  );
  assert.equal(distance, 0);

  const northBearing = navigationService.calculateBearingDegrees(
    { latitude: 23, longitude: 113 },
    { latitude: 24, longitude: 113 }
  );
  assert.equal(Math.round(northBearing), 0);
  assert.equal(navigationService.normalizeSignedAngle(1 - 359), 2);
  assert.equal(navigationService.normalizeSignedAngle(359 - 1), -2);
});

test('完成场测且位置与罗盘均可靠时才输出约略方位扇区', () => {
  const guidance = navigationService.buildGuidance({
    destination: verifiedDestination,
    location: buildLocation(),
    compassSamples: buildCompassSamples(42),
    now: NOW
  });

  assert.equal(guidance.locationQuality, 'precise');
  assert.equal(guidance.compassQuality, 'stable');
  assert.equal(guidance.directionMode, 'sector');
  assert.equal(guidance.manualReason, '');
  assert.equal(Number.isFinite(guidance.relativeDirection), true);
  assert.equal(guidance.distanceMeters > 40, true);
  assert.equal(typeof guidance.directionBucket, 'string');
});

test('样例坐标未现场核验时同时隐藏距离与目标方向', () => {
  const guidance = navigationService.buildGuidance({
    destination: { ...verifiedDestination, verificationStatus: 'sample-unverified' },
    location: buildLocation(),
    compassSamples: buildCompassSamples(),
    now: NOW
  });

  assert.equal(guidance.directionMode, 'manual');
  assert.equal(guidance.manualReason, 'field-unverified');
  assert.equal(guidance.distanceAvailable, false);
  assert.equal(guidance.distanceMeters, null);
  assert.equal(guidance.relativeDirection, null);
});

test('坐标虽已标记核验但发布验证未完成时仍隐藏距离与方向', () => {
  const guidance = navigationService.buildGuidance({
    destination: { ...verifiedDestination, navigationReady: false },
    location: buildLocation(),
    compassSamples: buildCompassSamples(),
    now: NOW
  });

  assert.equal(guidance.distanceAvailable, false);
  assert.equal(guidance.directionMode, 'manual');
  assert.equal(guidance.manualReason, 'navigation-not-ready');
});

test('目标坐标系不匹配时绝不输出方向', () => {
  const guidance = navigationService.buildGuidance({
    destination: { ...verifiedDestination, coordinateSystem: 'wgs84' },
    location: buildLocation(),
    compassSamples: buildCompassSamples(),
    now: NOW
  });

  assert.equal(guidance.directionMode, 'manual');
  assert.equal(guidance.manualReason, 'coordinate-system-mismatch');
});

test('低精度、过期位置、距离过近和远离景区均不显示方向', () => {
  const cases = [
    [buildLocation({ accuracy: 45 }), 'location-approximate'],
    [buildLocation({ accuracy: 90 }), 'location-poor'],
    [buildLocation({ timestamp: NOW - 20_000 }), 'location-stale'],
    [buildLocation({ latitude: 23.09239, longitude: 113.39519 }), 'target-nearby'],
    [buildLocation({ latitude: 22.5, longitude: 113.2 }), 'outside-site']
  ];

  cases.forEach(([location, reason]) => {
    const guidance = navigationService.buildGuidance({
      destination: verifiedDestination,
      location,
      compassSamples: buildCompassSamples(),
      now: NOW
    });
    assert.equal(guidance.directionMode, 'manual');
    assert.equal(guidance.manualReason, reason);
  });
});

test('罗盘样本不足、质量差或抖动时退回文字地标', () => {
  const cases = [
    [buildCompassSamples().slice(0, 2), 'compass-warming'],
    [buildCompassSamples(42, 'low'), 'compass-unreliable'],
    [[0, 80, 170, 250, 330].map((direction) => ({ direction, accuracy: 'high', timestamp: NOW })), 'compass-unstable'],
    [buildCompassSamples().map((sample) => ({ ...sample, timestamp: NOW - 5000 })), 'compass-missing']
  ];

  cases.forEach(([compassSamples, reason]) => {
    const guidance = navigationService.buildGuidance({
      destination: verifiedDestination,
      location: buildLocation(),
      compassSamples,
      now: NOW
    });
    assert.equal(guidance.directionMode, 'manual');
    assert.equal(guidance.manualReason, reason);
  });
});

test('数值型罗盘精度在完成 iOS 真机规则前一律关闭方位扇区', () => {
  [0, 20, 45, 90].forEach((accuracy) => {
    const guidance = navigationService.buildGuidance({
      destination: verifiedDestination,
      location: buildLocation(),
      compassSamples: buildCompassSamples(42, accuracy),
      now: NOW
    });
    assert.equal(guidance.directionMode, 'manual');
    assert.equal(guidance.manualReason, 'compass-unreliable');
  });
});

test('非法坐标、精度或时间戳一律按不可用处理', () => {
  [
    buildLocation({ latitude: 91 }),
    buildLocation({ longitude: Number.NaN }),
    buildLocation({ accuracy: -1 }),
    buildLocation({ timestamp: 0 })
  ].forEach((location) => {
    const guidance = navigationService.buildGuidance({
      destination: verifiedDestination,
      location,
      compassSamples: buildCompassSamples(),
      now: NOW
    });
    assert.equal(guidance.locationQuality, 'invalid');
    assert.equal(guidance.directionMode, 'manual');
    assert.equal(guidance.distanceAvailable, false);
  });
});
