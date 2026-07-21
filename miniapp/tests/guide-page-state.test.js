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
  setNavigationBarTitle() {},
  setTabBarItem() {},
  showToast() {},
  setClipboardData() {}
};
const globalApp = { globalData: {} };
global.getApp = () => globalApp;

let pageDefinition = null;
global.Page = (definition) => {
  pageDefinition = definition;
};
require('../pages/guide/index');

function createPage() {
  const page = {
    ...pageDefinition,
    data: { ...pageDefinition.data },
    setData(patch, callback) {
      Object.assign(this.data, patch);
      if (callback) {
        callback();
      }
    }
  };
  page.renderPage();
  return page;
}

test('页面隐藏会使本地已决回答失效并恢复提交能力', async () => {
  storage.clear();
  const page = createPage();
  page.startQuestion('黄埔古港在哪里？', 'port-location');
  assert.equal(page.data.guideState, 'loading');

  page.onHide();
  await Promise.resolve();
  await Promise.resolve();

  assert.equal(page.data.guideState, 'idle');
  assert.equal(page.data.response, null);
  assert.equal(page.data.canSubmit, true);
});

test('从其他页面改变语言或受众后清除旧回答', () => {
  storage.clear();
  const page = createPage();
  page.data.response = { answer: '旧中文回答' };
  page.data.guideState = 'supported';
  page.lastQuestion = { question: '旧问题' };
  storage.set('huangpu-language', 'en');
  storage.set('huangpu-audience-mode', 'international');

  page.syncPreferences();

  assert.equal(page.data.language, 'en');
  assert.equal(page.data.audienceMode, 'international');
  assert.equal(page.data.response, null);
  assert.equal(page.lastQuestion, null);
});

test('不可重试错误禁止原问题重试，但允许修改后的新问题', () => {
  storage.clear();
  const page = createPage();
  page.data.question = '黄埔古港还有哪些未整理石刻？';
  page.lastQuestion = { question: page.data.question, clientRequestId: 'cq_error_123456789' };
  page.applyErrorState({ retryable: false, retryAfterSeconds: 0 });

  assert.equal(page.data.canRetry, false);
  assert.equal(page.data.canSubmit, false);
  page.onQuestionInput({ detail: { value: page.lastQuestion.question } });
  assert.equal(page.data.canSubmit, false);
  page.onQuestionInput({ detail: { value: '黄埔古港在哪里？' } });
  assert.equal(page.data.canSubmit, true);
});

test('Retry-After 冷却同时阻止重试和重新提交，结束后恢复', () => {
  storage.clear();
  const page = createPage();
  page.data.question = '黄埔古港在哪里？';
  page.lastQuestion = {
    question: page.data.question,
    knowledgeId: 'port-location',
    clientRequestId: 'cq_retry_1234567890'
  };
  page.applyErrorState({ retryable: true, retryAfterSeconds: 999 });

  assert.equal(page.data.canRetry, false);
  assert.equal(page.data.canSubmit, false);
  assert.match(page.data.retryAfterText, /300/);
  assert.equal(page.retryNotBefore <= Date.now() + 300000, true);

  page.retryNotBefore = Date.now() - 1;
  page.resumeRetryCooldown();
  assert.equal(page.data.canRetry, true);
  assert.equal(page.data.canSubmit, true);
  assert.equal(page.data.retryAfterText, '');

  page.onUnload();
  assert.equal(page.retryNotBefore, 0);
  assert.equal(page.retryTimer, null);
});

test('可重试错误后直接点击顶部提交仍复用原请求 ID', () => {
  storage.clear();
  const page = createPage();
  page.data.question = '黄埔古港在哪里？';
  page.lastQuestion = {
    question: page.data.question,
    knowledgeId: 'port-location',
    clientRequestId: 'cq_retry_1234567890'
  };
  page.applyErrorState({ retryable: true, retryAfterSeconds: 0 });
  let capturedArguments = null;
  page.startQuestion = (...args) => {
    capturedArguments = args;
  };

  page.submitQuestion();

  assert.deepEqual(capturedArguments, [
    '黄埔古港在哪里？',
    'port-location',
    'cq_retry_1234567890'
  ]);
});

test('审核知识索引只允许打开当前内容服务返回的问题', () => {
  storage.clear();
  const page = createPage();
  let capturedArguments = null;
  page.startQuestion = (...args) => {
    capturedArguments = args;
  };

  page.openReviewedQuestion({ currentTarget: { dataset: { id: 'export-fans' } } });
  assert.deepEqual(capturedArguments, [
    '为什么外销扇适合用来理解广州贸易？',
    'export-fans'
  ]);

  capturedArguments = null;
  page.openReviewedQuestion({ currentTarget: { dataset: { id: '../unknown' } } });
  assert.equal(capturedArguments, null);
});

test('从景点详情进入时只接收内容服务可识别的点位上下文', () => {
  storage.clear();
  globalApp.globalData.pendingGuideContext = { placeId: 'yuehai-customs' };
  const page = createPage();

  page.onShow();

  assert.equal(page.data.placeId, 'yuehai-customs');
  assert.equal(page.data.contextTitle, '粤海第一关纪念馆');
  assert.equal(globalApp.globalData.pendingGuideContext, undefined);

  globalApp.globalData.pendingGuideContext = { placeId: '../invalid' };
  page.onShow();
  assert.equal(page.data.placeId, 'yuehai-customs');
  assert.equal(globalApp.globalData.pendingGuideContext, undefined);
});

test('知识主题与关键词在页面内组合筛选并可独立清除', () => {
  storage.clear();
  const page = createPage();

  page.onKnowledgeTopicChange({ currentTarget: { dataset: { id: 'trade' } } });
  assert.equal(page.data.activeTopicId, 'trade');
  assert.equal(page.data.reviewedQuestions.every((item) => item.topicId === 'trade'), true);

  page.onKnowledgeSearchInput({ detail: { value: 'fan' } });
  assert.equal(page.data.knowledgeQuery, 'fan');
  assert.equal(page.data.reviewedQuestions.some((item) => item.id === 'export-fans'), true);
  assert.equal(page.data.reviewedQuestions.every((item) => item.topicId === 'trade'), true);

  page.onKnowledgeTopicChange({ currentTarget: { dataset: { id: '../invalid' } } });
  assert.equal(page.data.activeTopicId, 'trade');

  page.clearKnowledgeSearch();
  assert.equal(page.data.knowledgeQuery, '');
  assert.equal(page.data.activeTopicId, 'trade');
  assert.equal(page.data.knowledgeResultCount > 1, true);
});
