const assert = require('node:assert/strict');
const test = require('node:test');
const contentService = require('../services/content-service');
const landmarkPageContentService = require('../services/landmark-page-content-service');
const storiesContentService = require('../services/stories-content-service');
const heritageItems = require('../data/heritage');
const mediaAssets = require('../data/media-assets');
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

test('首页内容只经由内容服务读取，主图取自已登记的授权资源', () => {
  const home = contentService.getHomeContent('zh', 'study');

  assert.equal(home.featured.length, 3);
  assert.equal(home.audiences.length, 3);
  assert.equal(home.activeAudience.id, 'study');
  assert.match(home.activeAudience.guidance, /研学/);
  assert.equal(home.hero.brand, '青砖黛瓦拾旧苔');
  assert.deepEqual(home.quickActions.map((item) => item.id), ['explore', 'study', 'guide']);
  // 解析失败时 resolveMediaPath 返回空串，因此这个断言同时守住授权门禁
  assert.match(home.hero.imageUrl, /^\/assets\/approved\/[a-z0-9-]+\.jpg$/);
  assert.match(home.notice, /自摄/);
  assert.equal(home.route.durationMinutes, 60);
});

test('首页按用户模式推荐不同时间路线', () => {
  assert.equal(contentService.getHomeContent('zh', 'visitor').route.durationMinutes, 30);
  assert.equal(contentService.getHomeContent('zh', 'study').route.durationMinutes, 60);
  assert.equal(contentService.getHomeContent('en', 'international').route.durationMinutes, 90);
});

test('遗产详情对暂无授权图片使用中性说明并保留研学提示', () => {
  const item = contentService.getHeritageById('ancient-wharf', 'en');

  assert.equal(item.imageUrl, '');
  assert.equal(item.imageFallbackText, 'No public image');
  assert.equal(item.gallery.length, 0);
  assert.equal(item.mediaNote, '');
  assert.match(item.learningTips[0], /wharf/);
});

test('研学页输出受众与任务分层信息', () => {
  const studyPage = contentService.getStudyPage('zh', ['canton-system'], 'international');

  assert.equal(studyPage.audiences.length, 3);
  assert.equal(studyPage.audiences.find((item) => item.active).id, 'international');
  assert.match(studyPage.media.imageUrl, /^\/assets\/approved\/[a-z0-9-]+\.jpg$/);
  assert.match(studyPage.media.caption, /自摄/);
  assert.equal(studyPage.tasks[0].completed, true);
  assert.equal(studyPage.tasks[0].indexLabel, '任务');
  assert.match(studyPage.tasks[0].audience, /留学生/);
});

test('页面标签和空状态文案由内容服务统一双语输出', () => {
  const explorePage = contentService.getExplorePage('en', 'wharf');
  const detailPage = contentService.getHeritageDetailPage('ancient-wharf', 'en');
  const storiesPage = storiesContentService.getStoriesPage('story', 'en');

  assert.equal(explorePage.labels.title, 'Explore the Ancient Port');
  assert.equal(explorePage.labels.emptySeal, 'HP');
  assert.equal(explorePage.heritageList.length, 2);
  assert.equal(detailPage.labels.favorite, 'Save');
  assert.equal(Object.prototype.hasOwnProperty.call(detailPage, 'landmarkGuideAvailable'), false);
  assert.equal(detailPage.heritage.id, 'ancient-wharf');
  assert.equal(storiesPage.labels.close, 'Close');
  assert.equal(storiesPage.items.length, 2);
});

test('未注册地标页使用独立内容服务并保持现场门禁', () => {
  const detailPage = contentService.getHeritageDetailPage('yuehai-customs', 'en');
  const guidePage = landmarkPageContentService.getLandmarkGuidePage('yuehai-customs', 'en');

  assert.equal(Object.prototype.hasOwnProperty.call(detailPage, 'landmarkGuideAvailable'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(detailPage.labels, 'openLandmarkGuide'), false);
  assert.equal(guidePage.place.title, 'Yuehai First Customs Memorial Hall');
  assert.equal(guidePage.landmarkGuide.navigationReady, false);
  assert.equal(guidePage.model.modelReady, false);
  assert.equal(guidePage.model.hotspots.length, 6);
  assert.match(guidePage.labels.modelPreparingDescription, /CDN hosting.*runtime integration.*device performance/);
  assert.equal(guidePage.navigation.showDirection, false);
  assert.match(guidePage.navigation.description, /not requested/i);

  const missingPage = landmarkPageContentService.getLandmarkGuidePage('../invalid', 'en');
  assert.equal(missingPage.place, null);
  assert.equal(missingPage.model, null);
  assert.equal(missingPage.labels.missingTitle, 'Landmark guide unavailable');
});

test('导航状态只在技术门槛满足时生成双语约略方位展示', () => {
  const ready = contentService.getLandmarkNavigationView({
    phase: 'active',
    guidance: {
      directionMode: 'sector',
      directionBucket: 'slight-right',
      distanceAvailable: true,
      distanceMeters: 126,
      heading: 45,
      relativeDirection: 36,
      manualReason: ''
    }
  }, 'en');
  assert.equal(ready.showDirection, true);
  assert.equal(ready.distanceText, 'about 130 m');
  assert.equal(ready.headingText, '45° · NE');
  assert.equal(ready.directionText, 'Roughly ahead-right');

  const degraded = contentService.getLandmarkNavigationView({
    phase: 'active',
    guidance: {
      directionMode: 'manual',
      distanceAvailable: true,
      distanceMeters: 82,
      heading: 180,
      relativeDirection: null,
      manualReason: 'field-unverified'
    }
  }, 'zh');
  assert.equal(degraded.showDirection, false);
  assert.equal(degraded.distanceText, '当前不显示');
  assert.match(degraded.description, /尚未完成现场步行核验/);

  const denied = contentService.getLandmarkNavigationView({
    phase: 'error',
    errorCode: 'permission-denied'
  }, 'en');
  assert.equal(denied.showSettings, true);
  assert.match(denied.description, /permission was denied/i);
});

test('Explore 列表与地图标记同源并安全回退非法分类', () => {
  const page = contentService.getExplorePage('en', 'unknown-category');
  const markerPlaceIds = page.map.markers.map((item) => item.heritageId);
  const mappablePlaceIds = page.heritageList
    .filter((item) => item.coordinates.length === 2)
    .map((item) => item.id);

  assert.equal(page.activeCategory, 'all');
  assert.deepEqual(markerPlaceIds, mappablePlaceIds);
  assert.equal(page.map.markers.every((item) => Number.isFinite(item.longitude) && Number.isFinite(item.latitude)), true);
  assert.equal(page.map.coordinateSystem, 'gcj02');
  assert.match(page.labels.mapFailed, /Showing the list/);
  assert.equal(page.heritageList.some((item) => item.id === 'trade-route'), false);
  assert.match(page.labels.mapHint, /no location permission/i);
});

test('智慧导览公开本地知识边界并提供可靠的双语入口', () => {
  const page = contentService.getGuidePage('en', 'international');

  assert.equal(page.activeAudience.id, 'international');
  assert.equal(page.prompts.length, 5);
  assert.equal(page.prompts[0].target, 'why-ships-anchored');
  assert.equal(page.prompts[0].action, 'question');
  assert.equal(page.prompts[0].ariaLabel.includes(page.prompts[0].description), true);
  assert.equal(page.reviewedQuestionCount, 30);
  assert.equal(page.glossary.length, 8);
  assert.equal(page.glossary[0].id, 'canton-system');
  assert.match(page.labels.glossaryTitle, /Key terms/i);
  assert.equal(page.reviewedQuestions.length, 30);
  assert.equal(page.reviewedQuestions.every((item) => item.id && item.question), true);
  assert.match(page.labels.libraryTitle, /Reviewed question library/i);
  assert.equal(page.maxQuestionLength, 300);
  assert.match(page.labels.statusDescription, /30 bilingual, locally reviewed knowledge entries/i);
  assert.match(page.labels.statusDescription, /exact reviewed match/i);
  assert.match(page.labels.composerStatus, /does not upload the question/i);
  assert.match(page.labels.composerStatus, /name, school, location, or chat history/i);
});

test('智慧导览知识发现可组合主题与关键词且非法条件安全回退', () => {
  const filtered = contentService.getGuideKnowledgeDiscovery('en', {
    topicId: 'trade',
    query: 'fan'
  });
  const fallback = contentService.getGuideKnowledgeDiscovery('zh', {
    topicId: '../invalid',
    query: 42
  });

  assert.equal(filtered.activeTopicId, 'trade');
  assert.equal(filtered.reviewedQuestions.some((item) => item.id === 'export-fans'), true);
  assert.equal(filtered.reviewedQuestions.every((item) => item.topicId === 'trade'), true);
  assert.match(filtered.knowledgeResultCountLabel, /results/i);
  assert.equal(fallback.activeTopicId, 'all');
  assert.equal(fallback.knowledgeQuery, '');
  assert.equal(fallback.reviewedQuestions.length, 30);
});

test('路线详情根据进度标记当前、完成与锁定检查点', () => {
  const routeId = 'port-introduction-route';
  const routePage = contentService.getRouteDetailPage(routeId, 'en', {
    routeId,
    reachedCheckpointIds: ['port-introduction-waterfront'],
    reachedCount: 1,
    totalCount: 3,
    nextCheckpointId: 'port-introduction-wharf',
    completed: false
  });

  assert.equal(routePage.progress.percent, 33);
  assert.equal(routePage.route.steps[0].reached, true);
  assert.equal(routePage.route.steps[1].current, true);
  assert.equal(routePage.route.steps[2].locked, true);
  assert.equal(Object.prototype.hasOwnProperty.call(routePage.route.steps[2], 'landmarkGuideAvailable'), false);
  assert.equal(contentService.getRouteDetailPage('../invalid', 'en').route, null);
});

test('研学进度只统计真实任务，不被损坏或未知 ID 放大', () => {
  const page = contentService.getStudyPage('en', ['canton-system', 'fake-task', 42, 'canton-system']);

  assert.equal(page.tasks.filter((item) => item.completed).length, 1);
  assert.equal(page.progress, '1/3 tasks completed');
});

test('个人页输出已保存内容并校验用户模式', () => {
  const profilePage = contentService.getProfilePage('en', {
    audienceMode: 'unknown',
    completedIds: ['canton-system'],
    favoriteIds: ['ancient-wharf'],
    reducedMotion: true
  });

  assert.equal(profilePage.audienceMode, 'visitor');
  assert.equal(profilePage.audiences.find((item) => item.active).id, 'visitor');
  assert.equal(profilePage.favoriteItems[0].title, 'Ancient Wharf Site');
  assert.equal(profilePage.completedTasks[0].id, 'canton-system');
  assert.equal(profilePage.labels.audienceTitle, 'My experience mode');
  assert.equal(profilePage.reducedMotion, true);
  assert.equal(profilePage.labels.motionOn, 'Reduced');
  assert.match(profilePage.labels.privacyIntro, /does not request an account.*precise location/i);
  assert.match(profilePage.labels.privacyLocalDescription, /stay only on this device/i);
  assert.match(profilePage.labels.privacyGuideDescription, /processed in memory/i);
  assert.match(profilePage.labels.privacyClearDescription, /are retained/i);
  assert.equal(profilePage.labels.clear, 'Clear local activity data');
});

test('内容服务只解析已批准资源 ID 并忽略数据中的任意媒体 URL', () => {
  const item = heritageItems[0];
  const originalFields = {
    imageUrl: item.imageUrl,
    gallery: item.gallery,
    imageAssetId: item.imageAssetId,
    galleryAssetIds: item.galleryAssetIds
  };
  const approved = {
    id: 'original-test-sketch',
    type: 'image',
    rightsStatus: 'approved-original',
    creator: 'Huangpu Mini Program Team',
    rightsOwner: 'Huangpu Mini Program Team',
    sourceReferenceIds: [],
    licenseId: 'internal-original-v1',
    proofReference: 'rights-record-original-test-sketch',
    allowedUses: ['miniapp', 'public-repository'],
    attribution: '© Huangpu Mini Program Team',
    reviewedAt: '2026-07-19',
    pathOrUrl: '/assets/approved/original-test-sketch.webp'
  };

  mediaAssets.push(approved);
  item.imageUrl = 'https://unregistered.example/image.jpg';
  item.gallery = ['https://unregistered.example/gallery.jpg'];
  item.imageAssetId = approved.id;
  item.galleryAssetIds = [approved.id, 'missing-image'];
  try {
    const view = contentService.getHeritageById(item.id, 'zh');
    assert.equal(view.imageUrl, approved.pathOrUrl);
    assert.deepEqual(view.gallery, [approved.pathOrUrl]);
    assert.equal(view.imageUrl.includes('unregistered.example'), false);
  } finally {
    mediaAssets.pop();
    Object.assign(item, originalFields);
  }
});
