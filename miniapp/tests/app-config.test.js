const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const appConfig = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app.json'), 'utf8'));

test('地标罗盘页面只声明单次定位所需的最小权限', () => {
  assert.equal(appConfig.pages.includes('pages/landmark-guide/index'), true);
  assert.deepEqual(appConfig.requiredPrivateInfos, ['getLocation']);
  assert.equal(typeof appConfig.permission['scope.userLocation'].desc, 'string');
  assert.equal(appConfig.permission['scope.userLocation'].desc.length <= 30, true);
  assert.equal(Object.prototype.hasOwnProperty.call(appConfig, 'requiredBackgroundModes'), false);
});
