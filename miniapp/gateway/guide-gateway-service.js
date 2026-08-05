const heritageItems = require('../data/heritage');
const routes = require('../data/routes');
const guideApiConfig = require('../config/guide-api-config');
const guideService = require('../services/guide-service');

const CLIENT_REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;
const ALLOWED_KEYS = new Set(['clientRequestId', 'question', 'language', 'audienceMode', 'context']);
const ALLOWED_CONTEXT_KEYS = new Set(['placeId', 'routeId']);
const VALID_LANGUAGES = ['zh', 'en'];
const VALID_AUDIENCES = ['visitor', 'study', 'international'];
const knownPlaceIds = new Set(heritageItems.map((item) => item.id));
const knownRouteIds = new Set(routes.map((item) => item.id));

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function validateContext(context) {
  if (context === undefined) {
    return { valid: true, value: undefined };
  }
  if (!isPlainObject(context)
    || Object.keys(context).some((key) => !ALLOWED_CONTEXT_KEYS.has(key))) {
    return { valid: false };
  }
  if (context.placeId !== undefined && !knownPlaceIds.has(context.placeId)) {
    return { valid: false };
  }
  if (context.routeId !== undefined && !knownRouteIds.has(context.routeId)) {
    return { valid: false };
  }
  return {
    valid: true,
    value: {
      ...(context.placeId ? { placeId: context.placeId } : {}),
      ...(context.routeId ? { routeId: context.routeId } : {})
    }
  };
}

function validateGatewayRequest(payload) {
  if (!isPlainObject(payload)
    || Object.keys(payload).some((key) => !ALLOWED_KEYS.has(key))
    || !CLIENT_REQUEST_ID_PATTERN.test(payload.clientRequestId || '')
    || !VALID_LANGUAGES.includes(payload.language)
    || !VALID_AUDIENCES.includes(payload.audienceMode)) {
    return { valid: false, errorCode: 'INVALID_REQUEST' };
  }
  const question = guideService.normalizeQuestionInput(payload.question, guideApiConfig.maxQuestionLength);
  const context = validateContext(payload.context);
  if (!question.valid || !context.valid) {
    return { valid: false, errorCode: 'INVALID_REQUEST' };
  }
  return {
    valid: true,
    value: {
      clientRequestId: payload.clientRequestId,
      question: question.question,
      language: payload.language,
      audienceMode: payload.audienceMode,
      ...(context.value && Object.keys(context.value).length ? { context: context.value } : {})
    }
  };
}

async function answerGuideRequest(payload) {
  const validation = validateGatewayRequest(payload);
  if (!validation.valid) {
    const error = new Error(validation.errorCode);
    error.code = validation.errorCode;
    throw error;
  }
  const request = validation.value;
  const controller = guideService.startGuideRequest({
    clientRequestId: request.clientRequestId,
    question: request.question,
    language: request.language,
    audienceMode: request.audienceMode,
    placeId: request.context && request.context.placeId,
    routeId: request.context && request.context.routeId
  }, {
    // 网关基线只查已审核知识，不允许服务端再次调用远端配置。
    apiConfig: { ...guideApiConfig, enabled: false, baseUrl: '', apiHost: '' }
  });
  const result = await controller.promise;
  if (!result || !['answered', 'refused'].includes(result.outcome)) {
    const error = new Error('INTERNAL_ERROR');
    error.code = 'INTERNAL_ERROR';
    throw error;
  }
  return result;
}

module.exports = {
  answerGuideRequest,
  validateGatewayRequest
};
