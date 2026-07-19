const assert = require('node:assert/strict');
const test = require('node:test');

const guideApiClient = require('../services/guide-api-client');

function createConfig(overrides = {}) {
  return {
    enabled: true,
    baseUrl: 'https://guide.example.test',
    apiHost: 'guide.example.test',
    answerPath: '/v1/guide/answer',
    timeoutMs: 12000,
    ...overrides
  };
}

const payload = {
  clientRequestId: 'cq_1234567890_abcdef',
  question: 'Where is Ancient Huangpu Port?',
  language: 'en',
  audienceMode: 'visitor'
};

test('API 配置拒绝 userinfo、查询串、片段、端口和主机不匹配', () => {
  assert.equal(guideApiClient.isGuideApiAvailable(createConfig()), true);
  [
    'https://trusted.example@evil.example',
    'https://guide.example.test?target=x',
    'https://guide.example.test#fragment',
    'https://guide.example.test:444'
  ].forEach((baseUrl) => {
    assert.equal(guideApiClient.isGuideApiAvailable(createConfig({ baseUrl })), false);
  });
  assert.equal(guideApiClient.isGuideApiAvailable(createConfig({ apiHost: 'other.example.test' })), false);
});

test('API 配置只接受 3 至 20 秒的整数超时', () => {
  [undefined, 0, 2999, 20001, '12000'].forEach((timeoutMs) => {
    assert.equal(guideApiClient.isGuideApiAvailable(createConfig({ timeoutMs })), false);
  });
  assert.equal(guideApiClient.isGuideApiAvailable(createConfig({ timeoutMs: 3000 })), true);
  assert.equal(guideApiClient.isGuideApiAvailable(createConfig({ timeoutMs: 20000 })), true);
});

test('429 错误保留受控错误码和重试时间', async () => {
  const controller = guideApiClient.requestGuideAnswer(payload, {
    config: createConfig(),
    request(options) {
      options.success({
        statusCode: 429,
        data: { error: { code: 'RATE_LIMITED', retryAfterSeconds: 7 } }
      });
      return { abort() {} };
    }
  });

  await assert.rejects(controller.promise, (error) => (
    error.code === 'RATE_LIMITED'
    && error.retryable === true
    && error.retryAfterSeconds === 7
  ));
});

test('Retry-After 只接受有限正数并限制为 300 秒', () => {
  const response = (retryAfterSeconds) => ({ data: { error: { retryAfterSeconds } } });
  assert.equal(guideApiClient.getRetryAfterSeconds(response(-1)), 0);
  assert.equal(guideApiClient.getRetryAfterSeconds(response('invalid')), 0);
  assert.equal(guideApiClient.getRetryAfterSeconds(response(7.9)), 7);
  assert.equal(guideApiClient.getRetryAfterSeconds(response(999)), 300);
});

test('取消后忽略底层迟到成功响应', async () => {
  let requestOptions = null;
  const controller = guideApiClient.requestGuideAnswer(payload, {
    config: createConfig(),
    request(options) {
      requestOptions = options;
      return { abort() {} };
    }
  });
  controller.abort();
  requestOptions.success({ statusCode: 200, data: { answer: 'late' } });

  await assert.rejects(controller.promise, (error) => error.code === 'REQUEST_ABORTED');
});
