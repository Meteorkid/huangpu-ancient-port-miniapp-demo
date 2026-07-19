const assert = require('node:assert/strict');
const test = require('node:test');

const { createNavigationSensor } = require('../services/wechat-navigation-sensor-service');

test('单次定位仅请求 GCJ-02 高精度结果并返回内存快照', async () => {
  let capturedOptions;
  const sensor = createNavigationSensor({
    getLocation(options) {
      capturedOptions = options;
      options.success({ latitude: 23.09, longitude: 113.39, accuracy: 18 });
    }
  }, () => 123456);

  const location = await sensor.getLocationOnce();
  assert.equal(capturedOptions.type, 'gcj02');
  assert.equal(capturedOptions.isHighAccuracy, true);
  assert.equal(capturedOptions.highAccuracyExpireTime, 5000);
  assert.deepEqual(location, {
    latitude: 23.09,
    longitude: 113.39,
    accuracy: 18,
    timestamp: 123456
  });
});

test('罗盘监听使用同一函数移除，停止操作保持幂等', async () => {
  let listener;
  let removedListener;
  let stopCount = 0;
  const received = [];
  const sensor = createNavigationSensor({
    startCompass(options) {
      options.success();
    },
    onCompassChange(callback) {
      listener = callback;
    },
    offCompassChange(callback) {
      removedListener = callback;
    },
    stopCompass() {
      stopCount += 1;
    }
  }, () => 654321);

  await sensor.startCompass((sample) => received.push(sample));
  listener({ direction: 38, accuracy: 'high' });
  listener({ direction: Number.NaN, accuracy: 'high' });
  sensor.stop();
  sensor.stop();

  assert.equal(received.length, 1);
  assert.equal(received[0].timestamp, 654321);
  assert.equal(removedListener, listener);
  assert.equal(stopCount, 1);
});

test('页面在罗盘启动完成前停止时不会遗留监听', async () => {
  let resolveStart;
  let attachCount = 0;
  let stopCount = 0;
  const sensor = createNavigationSensor({
    startCompass(options) {
      resolveStart = options.success;
    },
    onCompassChange() {
      attachCount += 1;
    },
    offCompassChange() {},
    stopCompass() {
      stopCount += 1;
    }
  });

  const starting = sensor.startCompass(() => {});
  sensor.stop();
  resolveStart();
  await assert.rejects(starting, (error) => error.code === 'cancelled');
  assert.equal(attachCount, 0);
  assert.equal(stopCount, 2);
});

test('权限拒绝、隐私未同意和接口缺失映射为稳定错误码', async () => {
  const denied = createNavigationSensor({
    getLocation(options) {
      options.fail({ errMsg: 'getLocation:fail auth deny' });
    }
  });
  await assert.rejects(denied.getLocationOnce(), (error) => error.code === 'permission-denied');

  const privacy = createNavigationSensor({
    getLocation(options) {
      options.fail({ errMsg: 'getLocation:fail privacy permission is not authorized' });
    }
  });
  await assert.rejects(privacy.getLocationOnce(), (error) => error.code === 'privacy-required');

  const unsupported = createNavigationSensor({});
  await assert.rejects(unsupported.getLocationOnce(), (error) => error.code === 'location-unsupported');
  await assert.rejects(unsupported.startCompass(() => {}), (error) => error.code === 'compass-unsupported');

  let startCalls = 0;
  const missingReleaseApi = createNavigationSensor({
    startCompass() {
      startCalls += 1;
    },
    onCompassChange() {},
    offCompassChange() {}
  });
  await assert.rejects(
    missingReleaseApi.startCompass(() => {}),
    (error) => error.code === 'compass-unsupported'
  );
  assert.equal(startCalls, 0);
});

test('打开设置只由显式方法触发，不在定位失败时自动调用', async () => {
  let openCount = 0;
  const sensor = createNavigationSensor({
    openSetting(options) {
      openCount += 1;
      options.success({ authSetting: { 'scope.userLocation': true } });
    }
  });

  assert.equal(openCount, 0);
  const result = await sensor.openSettings();
  assert.equal(openCount, 1);
  assert.equal(result.authSetting['scope.userLocation'], true);
});
