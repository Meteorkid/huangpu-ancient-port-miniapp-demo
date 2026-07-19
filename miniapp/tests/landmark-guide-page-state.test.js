const assert = require('node:assert/strict');
const test = require('node:test');

const storage = new Map();
let locationCalls = 0;
let compassListener = null;
let removedCompassListener = null;
let stopCompassCalls = 0;
let compassStartCalls = 0;

global.wx = {
  getStorageSync(key) {
    return storage.get(key);
  },
  setStorageSync(key, value) {
    storage.set(key, value);
  },
  setNavigationBarTitle() {},
  setTabBarItem() {},
  showToast() {},
  switchTab() {},
  getLocation(options) {
    locationCalls += 1;
    options.success({ latitude: 23.0919, longitude: 113.3947, accuracy: 12 });
  },
  startCompass(options) {
    compassStartCalls += 1;
    options.success();
  },
  onCompassChange(listener) {
    compassListener = listener;
  },
  offCompassChange(listener) {
    removedCompassListener = listener;
  },
  stopCompass() {
    stopCompassCalls += 1;
  }
};

let pageDefinition = null;
global.Page = (definition) => {
  pageDefinition = definition;
};
require('../pages/landmark-guide/index');

function createPage(options = { placeId: 'yuehai-customs' }) {
  const page = {
    ...pageDefinition,
    data: JSON.parse(JSON.stringify(pageDefinition.data)),
    setData(patch, callback) {
      Object.assign(this.data, patch);
      if (callback) {
        callback();
      }
    }
  };
  page.onLoad(options);
  return page;
}

function enableVerifiedNavigation(page) {
  page.data.destination = {
    latitude: 23.0924,
    longitude: 113.3952,
    coordinateSystem: 'gcj02',
    verificationStatus: 'field-verified',
    navigationReady: true
  };
}

test('页面打开时不自动申请定位，非法参数安全进入空状态', () => {
  locationCalls = 0;
  const validPage = createPage();
  assert.equal(validPage.data.place.id, 'yuehai-customs');
  assert.equal(validPage.data.landmarkGuide.id, 'yuehai-customs-landmark-guide');
  assert.equal(validPage.data.phase, 'blocked');
  assert.equal(locationCalls, 0);

  const invalidPage = createPage({ placeId: '../invalid' });
  assert.equal(invalidPage.data.place, null);
  assert.equal(invalidPage.data.model, null);
  assert.equal(locationCalls, 0);
});

test('用户主动开始后才获取一次位置，隐藏页面会用同一监听器释放罗盘并清除位置', async () => {
  locationCalls = 0;
  compassListener = null;
  removedCompassListener = null;
  stopCompassCalls = 0;
  compassStartCalls = 0;
  const page = createPage();
  enableVerifiedNavigation(page);

  await page.startNavigation();
  assert.equal(locationCalls, 1);
  assert.equal(page.data.phase, 'active');
  assert.equal(typeof compassListener, 'function');
  assert.notEqual(page.currentLocation, null);

  compassListener({ direction: 36, accuracy: 'high' });
  page.onHide();

  assert.equal(page.data.phase, 'paused');
  assert.equal(page.currentLocation, null);
  assert.equal(removedCompassListener, compassListener);
  assert.equal(stopCompassCalls, 1);
});

test('未通过场测的目标即使罗盘稳定也不显示目标方位扇区', async () => {
  locationCalls = 0;
  const page = createPage();
  await page.startNavigation();

  assert.equal(locationCalls, 0);
  assert.equal(page.data.phase, 'blocked');
  assert.equal(page.guidance, null);
  assert.equal(page.data.navigation.showDirection, false);
  assert.match(page.data.navigation.description, /不申请你的位置/);
  page.onUnload();
});

test('页面隐藏后晚到的定位结果不会写回页面或启动罗盘', async () => {
  let resolveLocation;
  compassStartCalls = 0;
  const originalGetLocation = wx.getLocation;
  wx.getLocation = (options) => {
    resolveLocation = options.success;
  };
  const page = createPage();
  enableVerifiedNavigation(page);

  const navigation = page.startNavigation();
  page.onHide();
  resolveLocation({ latitude: 23.0919, longitude: 113.3947, accuracy: 12 });
  await navigation;

  assert.equal(page.currentLocation, null);
  assert.equal(page.data.phase, 'paused');
  assert.equal(compassStartCalls, 0);
  wx.getLocation = originalGetLocation;
});

test('页面卸载后晚到的定位结果不会保留坐标', async () => {
  let resolveLocation;
  const originalGetLocation = wx.getLocation;
  wx.getLocation = (options) => {
    resolveLocation = options.success;
  };
  const page = createPage();
  enableVerifiedNavigation(page);

  const navigation = page.startNavigation();
  page.onUnload();
  resolveLocation({ latitude: 23.0919, longitude: 113.3947, accuracy: 12 });
  await navigation;

  assert.equal(page.currentLocation, null);
  wx.getLocation = originalGetLocation;
});
