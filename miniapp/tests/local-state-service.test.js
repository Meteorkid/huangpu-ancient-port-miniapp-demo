const assert = require('node:assert/strict');
const test = require('node:test');

const storage = new Map();

global.wx = {
  getStorageSync(key) {
    return storage.get(key);
  },
  setStorageSync(key, value) {
    storage.set(key, value);
  },
  removeStorageSync(key) {
    storage.delete(key);
  }
};

const localStateService = require('../services/local-state-service');

test('收藏与任务完成状态可切换并清除', () => {
  localStateService.clearDemoState();

  const favorite = localStateService.toggleFavorite('ancient-wharf');
  const task = localStateService.toggleTaskCompleted('canton-system');

  assert.equal(favorite.active, true);
  assert.deepEqual(localStateService.getFavoriteIds(), ['ancient-wharf']);
  assert.equal(task.active, true);
  assert.deepEqual(localStateService.getCompletedTaskIds(), ['canton-system']);

  localStateService.clearDemoState();

  assert.deepEqual(localStateService.getFavoriteIds(), []);
  assert.deepEqual(localStateService.getCompletedTaskIds(), []);
});

test('语言和用户模式只保存允许值', () => {
  storage.clear();

  assert.equal(localStateService.getLanguage(), 'zh');
  assert.equal(localStateService.getAudienceMode(), 'visitor');
  assert.equal(localStateService.getReducedMotion(), false);
  assert.equal(localStateService.saveLanguage('en'), true);
  assert.equal(localStateService.saveAudienceMode('international'), true);
  assert.equal(localStateService.saveReducedMotion(true), true);
  assert.equal(localStateService.getLanguage(), 'en');
  assert.equal(localStateService.getAudienceMode(), 'international');
  assert.equal(localStateService.getReducedMotion(), true);

  assert.equal(localStateService.saveLanguage('fr'), false);
  assert.equal(localStateService.saveAudienceMode('teacher'), false);
  assert.equal(localStateService.saveReducedMotion('yes'), false);
  assert.equal(localStateService.getLanguage(), 'en');
  assert.equal(localStateService.getAudienceMode(), 'international');
  assert.equal(localStateService.getReducedMotion(), true);

  localStateService.clearDemoState();
  assert.equal(localStateService.getLanguage(), 'en');
  assert.equal(localStateService.getAudienceMode(), 'international');
  assert.equal(localStateService.getReducedMotion(), true);
});

test('损坏的偏好值会安全回退且不影响收藏和任务', () => {
  storage.clear();
  storage.set('huangpu-language', { value: 'en' });
  storage.set('huangpu-audience-mode', 'unknown');
  storage.set('huangpu-favorite-ids', ['ancient-wharf']);

  assert.equal(localStateService.getLanguage(), 'zh');
  assert.equal(localStateService.getAudienceMode(), 'visitor');
  assert.deepEqual(localStateService.getFavoriteIds(), ['ancient-wharf']);
});

test('收藏和任务 ID 会去重、过滤损坏元素并拒绝非法写入', () => {
  storage.clear();
  storage.set('huangpu-completed-task-ids', ['canton-system', 'fake-task', 42, 'canton-system', '../bad']);
  storage.set('huangpu-favorite-ids', ['ancient-wharf', '', 'ancient-wharf', { id: 'bad' }]);

  assert.deepEqual(localStateService.getCompletedTaskIds(), ['canton-system', 'fake-task']);
  assert.deepEqual(localStateService.getFavoriteIds(), ['ancient-wharf']);
  assert.equal(localStateService.toggleFavorite('../bad').saved, false);
  assert.equal(localStateService.toggleTaskCompleted({ id: 'bad' }).saved, false);
});

test('路线检查点进度使用版本化结构保存并可单独清除', () => {
  storage.clear();

  assert.deepEqual(localStateService.getRouteCheckpointIds('trade-route'), []);
  assert.equal(localStateService.saveRouteCheckpointIds('trade-route', [
    'trade-route-wharf',
    'trade-route-customs'
  ]), true);
  assert.deepEqual(localStateService.getRouteCheckpointIds('trade-route'), [
    'trade-route-wharf',
    'trade-route-customs'
  ]);
  assert.deepEqual(storage.get('huangpu-route-progress'), {
    version: 1,
    routes: {
      'trade-route': ['trade-route-wharf', 'trade-route-customs']
    }
  });

  assert.equal(localStateService.clearRouteProgress('trade-route'), true);
  assert.deepEqual(localStateService.getRouteCheckpointIds('trade-route'), []);
});

test('路线进度拒绝非法参数和重复检查点', () => {
  storage.clear();

  assert.equal(localStateService.saveRouteCheckpointIds('', []), false);
  assert.equal(localStateService.saveRouteCheckpointIds('trade route', []), false);
  assert.equal(localStateService.saveRouteCheckpointIds('trade-route', 'checkpoint'), false);
  assert.equal(localStateService.saveRouteCheckpointIds('trade-route', ['valid', 'valid']), false);
  assert.equal(localStateService.saveRouteCheckpointIds('trade-route', ['valid', { id: 'invalid' }]), false);
  assert.deepEqual(localStateService.getRouteCheckpointIds('../trade-route'), []);
  assert.equal(localStateService.clearRouteProgress('../trade-route'), false);
  assert.equal(storage.has('huangpu-route-progress'), false);
});

test('损坏和旧版路线进度会安全清洗', () => {
  storage.clear();
  storage.set('huangpu-route-progress', {
    progressByRoute: {
      'trade-route': {
        reachedCheckpointIds: ['trade-route-wharf', '', 'trade-route-wharf', 2]
      },
      '../invalid-route': ['checkpoint']
    }
  });

  assert.deepEqual(localStateService.getRouteCheckpointIds('trade-route'), ['trade-route-wharf']);

  storage.set('huangpu-route-progress', 'broken');
  assert.deepEqual(localStateService.getRouteCheckpointIds('trade-route'), []);

  storage.set('huangpu-route-progress', {
    version: 1,
    routes: null
  });
  assert.deepEqual(localStateService.getRouteCheckpointIds('trade-route'), []);

  storage.set('huangpu-route-progress', {
    version: 99,
    routes: {
      'trade-route': ['trade-route-wharf']
    }
  });
  assert.deepEqual(localStateService.getRouteCheckpointIds('trade-route'), []);
});

test('清除演示数据会清除路线进度但保留偏好', () => {
  storage.clear();
  localStateService.saveLanguage('en');
  localStateService.saveAudienceMode('study');
  localStateService.saveRouteCheckpointIds('trade-route', ['trade-route-wharf']);

  assert.equal(localStateService.clearDemoState(), true);
  assert.deepEqual(localStateService.getRouteCheckpointIds('trade-route'), []);
  assert.equal(localStateService.getLanguage(), 'en');
  assert.equal(localStateService.getAudienceMode(), 'study');
});
