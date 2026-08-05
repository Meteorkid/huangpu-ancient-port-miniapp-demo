const assert = require('node:assert/strict');
const test = require('node:test');

const gatewayService = require('../gateway/guide-gateway-service');
const { createRateLimiter, createServer } = require('../gateway/server');

function buildRequest(overrides = {}) {
  return {
    clientRequestId: 'cq_gateway_test_1234',
    question: '黄埔古港在哪里？',
    language: 'zh',
    audienceMode: 'visitor',
    context: { placeId: 'yuehai-customs' },
    ...overrides
  };
}

test('网关只返回来自已审核知识的有来源回答', async () => {
  const result = await gatewayService.answerGuideRequest(buildRequest());

  assert.equal(result.outcome, 'answered');
  assert.equal(result.clientRequestId, 'cq_gateway_test_1234');
  assert.equal(result.sourceRefs.length > 0, true);
  assert.equal(result.sourceRefs.every((source) => source.rightsStatus === 'citation-only'), true);
});

test('网关拒绝未知字段、非法上下文和身份信息', () => {
  [
    buildRequest({ school: 'example' }),
    buildRequest({ context: { placeId: '../outside' } }),
    buildRequest({ openId: 'sensitive-user-id' })
  ].forEach((payload) => {
    assert.deepEqual(gatewayService.validateGatewayRequest(payload), {
      valid: false,
      errorCode: 'INVALID_REQUEST'
    });
  });
});

test('限流器按时间窗口拒绝超量请求并能恢复', () => {
  let now = 1000;
  const allow = createRateLimiter(() => now);
  for (let index = 0; index < 30; index += 1) {
    assert.equal(allow('client-a'), true);
  }
  assert.equal(allow('client-a'), false);
  now += 60_000;
  assert.equal(allow('client-a'), true);
});

test('HTTP 端点只接受 JSON POST 并返回 no-store 有来源回答', async (context) => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve) => server.close(resolve)));
  const { port } = server.address();

  const response = await fetch(`http://127.0.0.1:${port}/v1/guide/answer`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(buildRequest())
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(body.outcome, 'answered');
  assert.equal(body.sourceRefs.length > 0, true);
});
