const assert = require('node:assert/strict');
const test = require('node:test');

const storage = new Map();
let failWrites = false;

global.wx = {
  getStorageSync(key) {
    return storage.get(key);
  },
  setStorageSync(key, value) {
    if (failWrites) {
      throw new Error('storage unavailable');
    }
    storage.set(key, value);
  },
  removeStorageSync(key) {
    storage.delete(key);
  }
};

const routeService = require('../services/route-service');
const heritageItems = require('../data/heritage');
const sourceRoutes = require('../data/routes');

test('源路线数据具备唯一 ID、有效景点引用、连续顺序和完整双语字段', () => {
  const heritageIds = new Set(heritageItems.map((item) => item.id));
  const routeIds = sourceRoutes.map((route) => route.id);
  const checkpointIds = sourceRoutes.flatMap((route) => route.steps.map((checkpoint) => checkpoint.id));

  assert.equal(new Set(routeIds).size, routeIds.length);
  assert.equal(new Set(checkpointIds).size, checkpointIds.length);

  sourceRoutes.forEach((route) => {
    [route.title, route.summary, route.theme, route.duration].forEach((field) => {
      assert.equal(typeof field.zh, 'string');
      assert.equal(field.zh.length > 0, true);
      assert.equal(typeof field.en, 'string');
      assert.equal(field.en.length > 0, true);
    });

    route.steps.forEach((checkpoint, index) => {
      assert.equal(checkpoint.sequence, index + 1);
      assert.equal(heritageIds.has(checkpoint.heritageId), true);
      [checkpoint.title, checkpoint.description, checkpoint.landmark, checkpoint.arrivalHint]
        .forEach((field) => {
          assert.equal(typeof field.zh, 'string');
          assert.equal(field.zh.length > 0, true);
          assert.equal(typeof field.en, 'string');
          assert.equal(field.en.length > 0, true);
        });
    });
  });
});

test('提供 30、60、90 分钟三条完整双语路线', () => {
  const chineseRoutes = routeService.listRoutes('zh');
  const englishRoutes = routeService.listRoutes('en');

  assert.deepEqual(chineseRoutes.map((route) => route.durationMinutes), [30, 60, 90]);
  assert.deepEqual(englishRoutes.map((route) => route.durationMinutes), [30, 60, 90]);
  assert.equal(chineseRoutes.length, 3);

  chineseRoutes.forEach((route, routeIndex) => {
    assert.equal(route.title.length > 0, true);
    assert.equal(englishRoutes[routeIndex].title.length > 0, true);
    assert.equal(route.theme.length > 0, true);
    assert.equal(route.audiences.length > 0, true);
    assert.equal(route.distanceMeters > 0, true);
    assert.equal(route.distanceText.length > 0, true);
    assert.equal(route.checkpointCount, route.steps.length);
    assert.equal(route.actionText, '开始路线');
    route.steps.forEach((checkpoint, checkpointIndex) => {
      assert.equal(checkpoint.sequence, checkpointIndex + 1);
      assert.equal(checkpoint.id.length > 0, true);
      assert.equal(checkpoint.heritageId.length > 0, true);
      assert.equal(checkpoint.landmark.length > 0, true);
      assert.equal(checkpoint.arrivalHint.length > 0, true);
      assert.equal(checkpoint.actionText, '手动确认到达');
    });
  });

  assert.equal(englishRoutes[0].distanceText, '600 m');
  assert.equal(englishRoutes[1].distanceText, '1.2 km');
  assert.equal(englishRoutes[0].actionText, 'Start route');
  assert.equal(englishRoutes[0].steps[0].actionText, 'Mark as arrived');
});

test('非法路线和语言参数安全回退', () => {
  assert.equal(routeService.getRouteById('', 'en'), null);
  assert.equal(routeService.getRouteById('missing-route', 'en'), null);
  assert.equal(routeService.getRouteById(null, 'en'), null);
  assert.equal(routeService.getRouteProgress('missing-route'), null);

  const route = routeService.getRouteById('port-introduction-route', 'fr');
  assert.equal(route.title, '古港初见 · 水岸精华线');
  assert.equal(route.distanceText, '600 米');
});

test('按用户模式推荐对应时长路线', () => {
  assert.equal(routeService.getRecommendedRoute('visitor', 'zh').durationMinutes, 30);
  assert.equal(routeService.getRecommendedRoute('study', 'zh').durationMinutes, 60);
  assert.equal(routeService.getRecommendedRoute('international', 'en').durationMinutes, 90);
  assert.equal(routeService.getRecommendedRoute('unknown', 'en').durationMinutes, 30);
});

test('检查点必须按顺序手动到达且重复确认保持幂等', () => {
  storage.clear();
  failWrites = false;
  const route = routeService.getRouteById('port-introduction-route', 'zh');
  const [firstCheckpoint, secondCheckpoint] = route.steps;

  assert.deepEqual(routeService.getRouteProgress(route.id), {
    routeId: route.id,
    reachedCheckpointIds: [],
    reachedCount: 0,
    totalCount: 3,
    nextCheckpointId: firstCheckpoint.id,
    completed: false
  });

  const skipped = routeService.markCheckpointArrived(route.id, secondCheckpoint.id);
  assert.equal(skipped.saved, false);
  assert.equal(skipped.status, 'out-of-order');
  assert.equal(skipped.progress.reachedCount, 0);

  const firstArrival = routeService.markCheckpointArrived(route.id, firstCheckpoint.id);
  assert.equal(firstArrival.saved, true);
  assert.equal(firstArrival.status, 'arrived');
  assert.equal(firstArrival.progress.nextCheckpointId, secondCheckpoint.id);

  const repeatedArrival = routeService.markCheckpointArrived(route.id, firstCheckpoint.id);
  assert.equal(repeatedArrival.saved, true);
  assert.equal(repeatedArrival.status, 'already-arrived');
  assert.equal(repeatedArrival.progress.reachedCount, 1);
});

test('完成路线、重置进度及存储失败均返回明确状态', () => {
  storage.clear();
  failWrites = false;
  const route = routeService.getRouteById('port-introduction-route', 'en');

  route.steps.forEach((checkpoint) => {
    assert.equal(routeService.markCheckpointArrived(route.id, checkpoint.id).saved, true);
  });

  const completedProgress = routeService.getRouteProgress(route.id);
  assert.equal(completedProgress.completed, true);
  assert.equal(completedProgress.nextCheckpointId, '');
  assert.equal(completedProgress.reachedCount, route.steps.length);

  assert.equal(routeService.resetRouteProgress('missing-route'), false);
  assert.equal(routeService.resetRouteProgress(route.id), true);
  assert.equal(routeService.getRouteProgress(route.id).reachedCount, 0);

  failWrites = true;
  const failed = routeService.markCheckpointArrived(route.id, route.steps[0].id);
  failWrites = false;
  assert.equal(failed.saved, false);
  assert.equal(failed.status, 'save-failed');
  assert.equal(failed.progress.reachedCount, 0);
});

test('损坏、未知或乱序的存储内容只恢复最长有效前缀', () => {
  storage.clear();
  const route = routeService.getRouteById('trade-route', 'zh');
  const [firstCheckpoint, secondCheckpoint, thirdCheckpoint] = route.steps;

  storage.set('huangpu-route-progress', {
    version: 1,
    routes: {
      'trade-route': [firstCheckpoint.id, 'unknown-checkpoint', thirdCheckpoint.id]
    }
  });
  assert.deepEqual(routeService.getRouteProgress(route.id).reachedCheckpointIds, [firstCheckpoint.id]);

  storage.set('huangpu-route-progress', {
    version: 1,
    routes: {
      'trade-route': [secondCheckpoint.id, firstCheckpoint.id]
    }
  });
  assert.deepEqual(routeService.getRouteProgress(route.id).reachedCheckpointIds, []);

  const invalidCheckpoint = routeService.markCheckpointArrived(route.id, 'unknown-checkpoint');
  assert.equal(invalidCheckpoint.saved, false);
  assert.equal(invalidCheckpoint.status, 'invalid-checkpoint');
});
