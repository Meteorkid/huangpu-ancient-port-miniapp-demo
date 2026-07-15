const assert = require('node:assert/strict');
const test = require('node:test');
const contentService = require('../services/content-service');
const { getLocalized } = require('../utils/i18n');

test('按类别筛选遗产点，并返回当前语言内容', () => {
  const items = contentService.listHeritage({ category: 'merchant', language: 'en' });

  assert.equal(items.length, 1);
  assert.equal(items[0].id, 'merchant-residence');
  assert.equal(items[0].title, 'Merchant Heritage');
});

test('通过 ID 查询不存在的点位时返回空值', () => {
  assert.equal(contentService.getHeritageById('missing-id', 'zh'), null);
});

test('缺少英文内容时会回退到中文', () => {
  assert.equal(getLocalized({ zh: '仅有中文' }, 'en'), '仅有中文');
});

test('首页内容只经由内容服务读取，并包含可替换媒体提示', () => {
  const home = contentService.getHomeContent('zh');

  assert.equal(home.featured.length, 3);
  assert.match(home.notice, /占位/);
});
