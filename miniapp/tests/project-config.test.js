const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { cleanPackageArtifacts } = require('../scripts/clean-package');

const projectRoot = path.join(__dirname, '..');
const projectConfig = JSON.parse(fs.readFileSync(path.join(projectRoot, 'project.config.json'), 'utf8'));

function listAppleMetadataFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return listAppleMetadataFiles(entryPath);
    }
    return entry.name === '.DS_Store' || entry.name.startsWith('._') ? [entryPath] : [];
  });
}

test('正式配置开启请求域名与 TLS 校验', () => {
  assert.equal(projectConfig.setting.urlCheck, true);
  assert.equal(projectConfig.setting.uploadWithSourceMap, false);
  assert.equal(projectConfig.description, '青砖黛瓦拾旧苔双语文化导览与研学小程序');
  assert.equal(projectConfig.projectname.includes('demo'), false);
});

test('打包规则排除测试、文档与 macOS 元数据', () => {
  const ignoredRules = new Set(projectConfig.packOptions.ignore.map(({ type, value }) => `${type}:${value}`));
  assert.equal(ignoredRules.has('glob:**/._*'), true);
  assert.equal(ignoredRules.has('glob:**/.DS_Store'), true);
  assert.equal(ignoredRules.has('folder:tests'), true);
  assert.equal(ignoredRules.has('folder:docs'), true);
  assert.equal(ignoredRules.has('folder:scripts'), true);
  assert.equal(ignoredRules.has('folder:gateway'), true);
  assert.equal(ignoredRules.has('glob:assets/approved/models/**'), true);
  assert.equal(ignoredRules.has('file:AGENTS.md'), true);
  cleanPackageArtifacts(projectRoot);
  assert.deepEqual(listAppleMetadataFiles(projectRoot), []);
});
