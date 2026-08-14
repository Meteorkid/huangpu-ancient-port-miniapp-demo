const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const appConfig = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app.json'), 'utf8'));
const projectConfig = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'project.config.json'), 'utf8'));

test('首发版本不注册未核验页面或声明位置权限', () => {
  assert.equal(appConfig.pages.includes('pages/landmark-guide/index'), false);
  assert.equal(appConfig.pages.includes('pages/stories/index'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(appConfig, 'requiredPrivateInfos'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(appConfig, 'permission'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(appConfig, 'requiredBackgroundModes'), false);
  assert.equal(appConfig.window.navigationBarTitleText, '青砖黛瓦拾旧苔');
  assert.equal(projectConfig.appid, 'wx1e6ae1175917d34d');
});
