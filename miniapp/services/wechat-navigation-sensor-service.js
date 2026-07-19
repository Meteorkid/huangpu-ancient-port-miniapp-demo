function createSensorError(code, detail = '') {
  const error = new Error(code);
  error.code = code;
  error.detail = detail;
  return error;
}

function mapLocationError(error) {
  const message = String(error && error.errMsg ? error.errMsg : '').toLowerCase();
  if (message.includes('privacy')) {
    return 'privacy-required';
  }
  if (message.includes('auth deny') || message.includes('authorize:fail') || message.includes('permission denied')) {
    return message.includes('system') ? 'system-location-disabled' : 'permission-denied';
  }
  if (message.includes('not support') || message.includes('not available')) {
    return 'location-unsupported';
  }
  return 'location-unavailable';
}

function createNavigationSensor(wxApi = typeof wx === 'undefined' ? {} : wx, now = Date.now) {
  let compassListener = null;
  let compassActive = false;
  let compassStarting = false;
  let operationVersion = 0;
  let pendingStart = null;

  function stopCompassOnce() {
    if (typeof wxApi.stopCompass === 'function') {
      wxApi.stopCompass({ fail() {} });
    }
  }

  function getLocationOnce() {
    if (typeof wxApi.getLocation !== 'function') {
      return Promise.reject(createSensorError('location-unsupported'));
    }

    return new Promise((resolve, reject) => {
      wxApi.getLocation({
        type: 'gcj02',
        isHighAccuracy: true,
        highAccuracyExpireTime: 5000,
        success(result) {
          const location = {
            latitude: Number(result.latitude),
            longitude: Number(result.longitude),
            accuracy: Number(result.accuracy),
            timestamp: now()
          };
          if (!Number.isFinite(location.latitude)
            || !Number.isFinite(location.longitude)
            || !Number.isFinite(location.accuracy)
            || location.accuracy < 0) {
            reject(createSensorError('location-invalid'));
            return;
          }
          resolve(location);
        },
        fail(error) {
          reject(createSensorError(mapLocationError(error), error && error.errMsg));
        }
      });
    });
  }

  function startCompass(onSample) {
    if (typeof onSample !== 'function'
      || typeof wxApi.startCompass !== 'function'
      || typeof wxApi.onCompassChange !== 'function'
      || typeof wxApi.offCompassChange !== 'function'
      || typeof wxApi.stopCompass !== 'function') {
      return Promise.reject(createSensorError('compass-unsupported'));
    }

    const startVersion = operationVersion + 1;
    operationVersion = startVersion;
    compassStarting = true;
    const startContext = { version: startVersion, stopIssued: false };
    pendingStart = startContext;

    return new Promise((resolve, reject) => {
      wxApi.startCompass({
        interval: 'ui',
        success() {
          if (operationVersion !== startVersion) {
            compassStarting = false;
            // 启动成功可能晚于页面停止；此时再次停止，避免首次停止早于传感器真正启动。
            startContext.stopIssued = true;
            stopCompassOnce();
            if (pendingStart === startContext) {
              pendingStart = null;
            }
            reject(createSensorError('cancelled'));
            return;
          }

          compassListener = (result) => {
            const direction = Number(result.direction);
            if (!Number.isFinite(direction)) {
              return;
            }
            onSample({
              direction,
              accuracy: result.accuracy,
              timestamp: now()
            });
          };
          wxApi.onCompassChange(compassListener);
          compassStarting = false;
          compassActive = true;
          pendingStart = null;
          resolve();
        },
        fail(error) {
          if (operationVersion !== startVersion) {
            reject(createSensorError('cancelled'));
            return;
          }
          compassStarting = false;
          pendingStart = null;
          reject(createSensorError('compass-unavailable', error && error.errMsg));
        }
      });
    });
  }

  function stop() {
    const shouldStop = compassActive || compassStarting;
    operationVersion += 1;
    compassStarting = false;

    if (compassListener && typeof wxApi.offCompassChange === 'function') {
      wxApi.offCompassChange(compassListener);
    }
    compassListener = null;
    compassActive = false;

    if (pendingStart && !pendingStart.stopIssued) {
      pendingStart.stopIssued = true;
      stopCompassOnce();
    } else if (shouldStop) {
      stopCompassOnce();
    }
  }

  function openSettings() {
    if (typeof wxApi.openSetting !== 'function') {
      return Promise.reject(createSensorError('settings-unsupported'));
    }
    return new Promise((resolve, reject) => {
      wxApi.openSetting({
        success: resolve,
        fail(error) {
          reject(createSensorError('settings-unavailable', error && error.errMsg));
        }
      });
    });
  }

  return {
    getLocationOnce,
    openSettings,
    startCompass,
    stop
  };
}

module.exports = {
  createNavigationSensor
};
