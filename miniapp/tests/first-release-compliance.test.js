const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const contentService = require('../services/content-service');
const guideApiConfig = require('../config/guide-api-config');

const projectRoot = path.join(__dirname, '..');
const appConfig = JSON.parse(fs.readFileSync(path.join(projectRoot, 'app.json'), 'utf8'));
const projectConfig = JSON.parse(fs.readFileSync(path.join(projectRoot, 'project.config.json'), 'utf8'));
const sitemapConfig = JSON.parse(fs.readFileSync(path.join(projectRoot, 'sitemap.json'), 'utf8'));

function collectStrings(value, output = []) {
  if (typeof value === 'string') {
    output.push(value);
    return output;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectStrings(item, output));
    return output;
  }
  if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => collectStrings(item, output));
  }
  return output;
}

function getReleaseContent(language) {
  const heritage = contentService.listHeritage({ language });
  const routes = contentService.listRoutes(language);
  return [
    contentService.getHomeContent(language, 'visitor'),
    contentService.getExplorePage(language, 'all'),
    contentService.getGuidePage(language, 'visitor'),
    contentService.getStudyPage(language, [], 'visitor'),
    contentService.getProfilePage(language),
    ...heritage.map((item) => contentService.getHeritageDetailPage(item.id, language)),
    ...routes.map((route) => contentService.getRouteDetailPage(route.id, language))
  ];
}

function resolveLocalModule(fromFile, request) {
  const base = path.resolve(path.dirname(fromFile), request);
  const candidates = [base, `${base}.js`, `${base}.json`, path.join(base, 'index.js')];
  return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) || null;
}

function buildRuntimeDependencyGraph(entryFiles) {
  const visited = new Set();
  const pending = [...entryFiles];
  const requirePattern = /require\(['"](\.{1,2}\/[^'"]+)['"]\)/g;

  while (pending.length) {
    const file = pending.pop();
    if (!file || visited.has(file)) {
      continue;
    }
    visited.add(file);
    if (path.extname(file) !== '.js') {
      continue;
    }
    const source = fs.readFileSync(file, 'utf8');
    for (const match of source.matchAll(requirePattern)) {
      const resolved = resolveLocalModule(file, match[1]);
      if (resolved) {
        pending.push(resolved);
      }
    }
  }

  return [...visited].map((file) => path.relative(projectRoot, file).split(path.sep).join('/'));
}

test('首发注册页、应用标识和隐私权限与备案描述一致', () => {
  assert.deepEqual(appConfig.pages, [
    'pages/home/index',
    'pages/explore/index',
    'pages/guide/index',
    'pages/route-detail/index',
    'pages/heritage-detail/index',
    'pages/study/index',
    'pages/profile/index'
  ]);
  assert.equal(Object.prototype.hasOwnProperty.call(appConfig, 'permission'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(appConfig, 'requiredPrivateInfos'), false);
  assert.equal(projectConfig.appid, 'wx1e6ae1175917d34d');
  assert.equal(projectConfig.setting.urlCheck, true);
  assert.equal(projectConfig.setting.uploadWithSourceMap, false);
  assert.equal(projectConfig.description, '青砖黛瓦拾旧苔双语文化导览与研学小程序');
  assert.equal(sitemapConfig.desc, '青砖黛瓦拾旧苔双语文化导览与研学小程序');
});

test('首发页面没有未注册路由或位置、罗盘调用', () => {
  const registeredPages = new Set(appConfig.pages);
  const pageSources = appConfig.pages.flatMap((page) => ['js', 'wxml']
    .map((extension) => path.join(projectRoot, `${page}.${extension}`))
    .filter(fs.existsSync)
    .map((file) => fs.readFileSync(file, 'utf8')));
  const source = pageSources.join('\n');
  const routeTargets = [...source.matchAll(/['"](\/pages\/[a-z0-9-/]+)(?:\?[^'"]*)?['"]/g)]
    .map((match) => match[1].replace(/^\//, ''));

  assert.equal(routeTargets.every((target) => registeredPages.has(target)), true);
  assert.doesNotMatch(source, /pages\/(?:landmark-guide|stories)\/index/);
  assert.doesNotMatch(source, /wx\.(?:getLocation|startCompass|onCompassChange|openSetting)\b/);
});

test('首发运行依赖排除现场坐标、3D 和草稿故事模块', () => {
  const entries = [
    path.join(projectRoot, 'app.js'),
    ...appConfig.pages.map((page) => path.join(projectRoot, `${page}.js`))
  ];
  const dependencies = new Set(buildRuntimeDependencyGraph(entries));
  const excluded = [
    'data/field-validation-reports.js',
    'data/landmark-guides.js',
    'data/model-assets.js',
    'data/stories.js',
    'services/field-validation-service.js',
    'services/landmark-guide-service.js',
    'services/landmark-page-content-service.js',
    'services/model-asset-service.js',
    'services/stories-content-service.js',
    'services/wechat-navigation-sensor-service.js'
  ];

  excluded.forEach((file) => assert.equal(dependencies.has(file), false, file));
  assert.equal(guideApiConfig.enabled, false);
});

test('首发打包清单显式排除未上线页面及其未来能力模块', () => {
  const ignoredPaths = projectConfig.packOptions.ignore.map((item) => item.value);
  const futurePaths = [
    'assets/approved/models/**',
    'pages/landmark-guide',
    'pages/stories',
    'data/field-validation-reports.js',
    'data/landmark-guides.js',
    'data/model-assets.js',
    'data/stories.js',
    'services/field-validation-service.js',
    'services/landmark-guide-service.js',
    'services/landmark-navigation-service.js',
    'services/landmark-page-content-service.js',
    'services/model-asset-service.js',
    'services/stories-content-service.js',
    'services/wechat-navigation-sensor-service.js'
  ];

  futurePaths.forEach((file) => assert.ok(ignoredPaths.includes(file), file));
});

test('首发中英文可见内容不包含开发占位或未上线能力宣传', () => {
  const visibleStrings = ['zh', 'en'].flatMap((language) => collectStrings(getReleaseContent(language)));
  const combined = visibleStrings.join('\n');

  assert.doesNotMatch(combined, /演示|样例|待补充|准备中|试验功能/);
  assert.doesNotMatch(combined, /\bdemo\b|\bplaceholder\b|\bBETA\b|being prepared|sample data|demo sample/i);
  assert.doesNotMatch(combined, /3D|定位导览|地标罗盘|remote AI/i);
});

test('隐私说明准确覆盖本机存储、问答处理和清除边界', () => {
  const chinese = contentService.getProfilePage('zh').labels;
  const english = contentService.getProfilePage('en').labels;

  assert.match(chinese.privacyIntro, /不申请.*精确位置/);
  assert.match(chinese.privacyLocalDescription, /仅保存在当前设备/);
  assert.match(chinese.privacyGuideDescription, /内置的审核知识.*内存处理/);
  assert.match(chinese.privacyClearDescription, /收藏.*任务状态.*路线进度.*会保留/);
  assert.match(english.privacyIntro, /does not request.*precise location/i);
  assert.match(english.privacyClearDescription, /are retained/i);
});

test('备案信息在个人页展示并指向工信部备案查询', () => {
  const chinese = contentService.getProfilePage('zh').labels;
  const english = contentService.getProfilePage('en').labels;

  assert.match(chinese.icpNumber, /备案号/);
  assert.match(chinese.icpLink, /beian\.miit\.gov\.cn/);
  assert.match(english.icpNumber, /ICP number/i);
  assert.match(english.icpLink, /beian\.miit\.gov\.cn/);
});
