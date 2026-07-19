const assert = require('node:assert/strict');
const test = require('node:test');

const appliedItems = [];
const appliedTitles = [];

global.wx = {
  setTabBarItem(item) {
    appliedItems.push(item);
  },
  setNavigationBarTitle(item) {
    appliedTitles.push(item);
  }
};

const navigationService = require('../services/app-shell-navigation-service');

test('底部导航返回五个中英文标签并对非法语言回退中文', () => {
  assert.deepEqual(
    navigationService.getTabBarItems('en').map((item) => item.text),
    ['Home', 'Explore', 'Guide', 'Study', 'Profile']
  );
  assert.deepEqual(
    navigationService.getTabBarItems('fr').map((item) => item.text),
    ['首页', '游古港', '智慧导览', '研学行', '我的']
  );
});

test('底部导航语言可一次同步全部入口', () => {
  appliedItems.length = 0;

  assert.equal(navigationService.applyTabBarLanguage('en'), true);
  assert.deepEqual(appliedItems, [
    { index: 0, text: 'Home' },
    { index: 1, text: 'Explore' },
    { index: 2, text: 'Guide' },
    { index: 3, text: 'Study' },
    { index: 4, text: 'Profile' }
  ]);
});

test('导航语言同步页面标题并对非法语言回退中文', () => {
  appliedItems.length = 0;
  appliedTitles.length = 0;

  assert.equal(navigationService.applyNavigationLanguage('en', 'study'), true);
  assert.deepEqual(appliedTitles, [{ title: 'Study Walk' }]);
  assert.equal(navigationService.getNavigationBarTitle('unknown', 'profile'), '我的');
  assert.equal(navigationService.getNavigationBarTitle('en', 'landmark'), 'Landmark Compass');
  assert.equal(navigationService.getNavigationBarTitle('en', 'unknown'), 'Ancient Huangpu Port');
});
