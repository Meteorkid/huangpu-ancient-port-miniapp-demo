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
