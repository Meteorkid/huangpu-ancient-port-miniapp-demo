const assert = require('node:assert/strict');
const test = require('node:test');

const config = require('../config/guide-api-config');
const { validateGuideResponse } = require('../services/guide-response-validator');

const request = {
  clientRequestId: 'cq_1234567890_abcdef',
  question: 'Where is Ancient Huangpu Port?',
  language: 'en',
  audienceMode: 'visitor'
};

function createResponse(overrides = {}) {
  return {
    requestId: 'req_12345678',
    clientRequestId: request.clientRequestId,
    language: 'en',
    audienceMode: 'visitor',
    outcome: 'answered',
    answer: 'Ancient Huangpu Port is in Huangpu Village, Haizhu District.',
    keyPoint: 'It is in Haizhu District, not Huangpu District.',
    sourceRefs: [{
      id: 'source-location',
      title: 'Official heritage inventory',
      publisher: 'Guangzhou authority',
      sourceType: 'official',
      sourceLevel: 'A',
      rightsStatus: 'citation-only',
      url: 'https://wglj.gz.gov.cn/source'
    }],
    relatedPlaceIds: ['ancient-port', 'unknown-place'],
    followUpQuestions: ['Why did ships anchor there?'],
    evidenceStatus: 'supported',
    refusalReason: '',
    safetyNote: '',
    ...overrides
  };
}

const options = {
  sourceHostAllowlist: config.sourceHostAllowlist,
  knownPlaceIds: ['ancient-port']
};

test('有效远端回答通过白名单校验并过滤未知关联点位', () => {
  const result = validateGuideResponse(createResponse(), request, options);
  assert.equal(result.valid, true);
  assert.deepEqual(result.value.relatedPlaceIds, ['ancient-port']);
  assert.equal(result.value.sourceRefs.length, 1);
});

test('有依据回答缺来源、危险 URL 或重复来源时整条拒绝', () => {
  assert.equal(validateGuideResponse(createResponse({ sourceRefs: [] }), request, options).valid, false);
  assert.equal(validateGuideResponse(createResponse({
    sourceRefs: [{
      id: 'source-location',
      title: 'Bad source',
      publisher: 'Bad',
      sourceType: 'official',
      sourceLevel: 'A',
      url: 'javascript:alert(1)'
    }]
  }), request, options).valid, false);
  const source = createResponse().sourceRefs[0];
  assert.equal(validateGuideResponse(createResponse({ sourceRefs: [source, source] }), request, options).valid, false);
});

test('部分支持必须说明边界，资料不足必须是结构化拒答', () => {
  assert.equal(validateGuideResponse(createResponse({
    evidenceStatus: 'partially-supported',
    safetyNote: ''
  }), request, options).valid, false);

  const refused = validateGuideResponse(createResponse({
    outcome: 'refused',
    answer: 'The reviewed sources are not sufficient to confirm this.',
    keyPoint: '',
    sourceRefs: [],
    relatedPlaceIds: [],
    followUpQuestions: [],
    evidenceStatus: 'insufficient',
    refusalReason: 'insufficient_evidence'
  }), request, options);
  assert.equal(refused.valid, true);
  assert.equal(refused.value.outcome, 'refused');
});

test('语言、受众、请求 ID、HTML 和超长数组不匹配时拒绝', () => {
  assert.equal(validateGuideResponse(createResponse({ language: 'zh' }), request, options).valid, false);
  assert.equal(validateGuideResponse(createResponse({ clientRequestId: 'cq_other_1234567890' }), request, options).valid, false);
  assert.equal(validateGuideResponse(createResponse({ answer: '<script>alert(1)</script>' }), request, options).valid, false);
  assert.equal(validateGuideResponse(createResponse({ followUpQuestions: ['1', '2', '3', '4', '5'] }), request, options).valid, false);
});

test('所有状态的安全说明及来源 URL 类型均严格校验', () => {
  assert.equal(validateGuideResponse(createResponse({ safetyNote: '<b>unsafe</b>' }), request, options).valid, false);
  assert.equal(validateGuideResponse(createResponse({ safetyNote: 'x'.repeat(501) }), request, options).valid, false);
  assert.equal(validateGuideResponse(createResponse({ safetyNote: '\u0000bad' }), request, options).valid, false);
  assert.equal(validateGuideResponse(createResponse({
    sourceRefs: [{ ...createResponse().sourceRefs[0], url: 42 }]
  }), request, options).valid, false);
});

test('远端来源必须是 citation-only 且不能夹带媒体字段', () => {
  const source = createResponse().sourceRefs[0];
  assert.equal(validateGuideResponse(createResponse({
    sourceRefs: [{ ...source, rightsStatus: undefined }]
  }), request, options).valid, false);
  assert.equal(validateGuideResponse(createResponse({
    sourceRefs: [{ ...source, imageUrl: 'https://wglj.gz.gov.cn/photo.jpg' }]
  }), request, options).valid, false);
});
