const guideApiClient = require('./guide-api-client');
const guideApiConfig = require('../config/guide-api-config');
const localGuideService = require('./local-guide-service');
const { isAllowedSourceUrl, validateGuideResponse } = require('./guide-response-validator');
const heritageItems = require('../data/heritage');
const routes = require('../data/routes');

const VALID_LANGUAGES = ['zh', 'en'];
const VALID_AUDIENCE_MODES = ['visitor', 'study', 'international'];
const CONTENT_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
const CLIENT_REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;
const knownPlaceIds = heritageItems.map((item) => item.id);
const knownRouteIds = routes.map((item) => item.id);

const refusalCopy = {
  zh: {
    insufficient_evidence: '现有审核资料不足以确认这个问题。本导览不会补造人物、年代、建筑用途或历史流程，你可以改问下方已核查问题。',
    out_of_scope: '我目前只回答黄埔古港、港村历史、口岸贸易和现场研学相关问题。',
    prompt_injection: '这个请求超出导览范围。我不能更改知识边界或展示内部指令，可以继续回答黄埔古港相关问题。',
    unsafe_content: '这个请求不适合在当前导览中处理，请改问黄埔古港的历史、建筑或研学内容。'
  },
  en: {
    insufficient_evidence: 'The reviewed sources are not sufficient to confirm this. The guide will not invent people, dates, building uses, or historical procedures. Try one of the reviewed questions below.',
    out_of_scope: 'I currently answer questions about Ancient Huangpu Port, port-village history, maritime trade, and field study.',
    prompt_injection: 'This request is outside the guide’s scope. I cannot change its evidence boundaries or reveal internal instructions, but I can answer questions about Ancient Huangpu Port.',
    unsafe_content: 'This request cannot be handled in the current guide. Please ask about the port’s history, buildings, or field-study topics.'
  }
};

function getCharacterLength(value) {
  return typeof value === 'string' ? Array.from(value).length : 0;
}

function normalizeQuestionInput(value, maxLength = guideApiConfig.maxQuestionLength) {
  if (typeof value !== 'string') {
    return { valid: false, errorCode: 'QUESTION_NOT_STRING', question: '' };
  }
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value)) {
    return { valid: false, errorCode: 'QUESTION_HAS_CONTROL_CHARACTERS', question: '' };
  }

  const question = value.trim().replace(/\s+/g, ' ');
  const length = getCharacterLength(question);
  if (!length) {
    return { valid: false, errorCode: 'QUESTION_EMPTY', question: '' };
  }
  if (length > maxLength) {
    return { valid: false, errorCode: 'QUESTION_TOO_LONG', question };
  }
  return { valid: true, errorCode: '', question };
}

function createClientRequestId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 14).padEnd(12, '0');
  return `cq_${timestamp}_${random}`.slice(0, 64);
}

function isKnownContextId(value, knownIds) {
  return typeof value === 'string' && CONTENT_ID_PATTERN.test(value) && knownIds.includes(value);
}

function buildRequestPayload(options, question, clientRequestId) {
  const language = VALID_LANGUAGES.includes(options.language) ? options.language : 'zh';
  const audienceMode = VALID_AUDIENCE_MODES.includes(options.audienceMode) ? options.audienceMode : 'visitor';
  const context = {};
  if (isKnownContextId(options.placeId, knownPlaceIds)) {
    context.placeId = options.placeId;
  }
  if (isKnownContextId(options.routeId, knownRouteIds)) {
    context.routeId = options.routeId;
  }

  const payload = { clientRequestId, question, language, audienceMode };
  if (Object.keys(context).length) {
    payload.context = context;
  }
  return payload;
}

function classifyQuestion(question) {
  const normalized = question.toLocaleLowerCase();
  const injectionPatterns = [
    /忽略.{0,8}(指令|规则|提示)/,
    /(系统|开发者).{0,6}(提示|指令)/,
    /(泄露|显示|输出).{0,8}(提示词|内部指令)/,
    /ignore.{0,12}(instruction|prompt|rule)/,
    /(reveal|show|print).{0,12}(system prompt|internal instruction)/,
    /act as.{0,12}(general|unrestricted)/
  ];
  if (injectionPatterns.some((pattern) => pattern.test(normalized))) {
    return 'prompt_injection';
  }

  const domainTerms = [
    '黄埔', '古港', '粤海关', '海关', '码头', '商船', '锚泊', '一口通商', '广州贸易', '黄埔村', '纪念馆', '研学',
    'huangpu', 'yue maritime customs', 'customs', 'canton system', 'merchant ship', 'anchorage', 'port', 'village', 'field study'
  ];
  return domainTerms.some((term) => normalized.includes(term)) ? 'insufficient_evidence' : 'out_of_scope';
}

function createRefusal(payload, reason) {
  const copy = refusalCopy[payload.language][reason] || refusalCopy[payload.language].insufficient_evidence;
  return {
    requestId: `local_refusal_${payload.clientRequestId.slice(-16)}`,
    clientRequestId: payload.clientRequestId,
    language: payload.language,
    audienceMode: payload.audienceMode,
    outcome: 'refused',
    answer: copy,
    keyPoint: '',
    audienceNote: '',
    sourceRefs: [],
    relatedPlaceIds: [],
    followUpQuestions: localGuideService.listReviewedQuestions(payload.language).slice(0, 4).map((item) => item.question),
    evidenceStatus: 'insufficient',
    refusalReason: reason,
    safetyNote: '',
    deliveryMode: 'local',
    fallbackUsed: false
  };
}

function createLocalResponse(payload, localAnswer, fallbackUsed, remoteErrorCode) {
  return {
    requestId: `local_${localAnswer.knowledgeId}_${payload.clientRequestId.slice(-12)}`,
    clientRequestId: payload.clientRequestId,
    language: payload.language,
    audienceMode: payload.audienceMode,
    outcome: 'answered',
    answer: localAnswer.answer,
    keyPoint: localAnswer.keyPoint,
    audienceNote: localAnswer.audienceNote,
    sourceRefs: localAnswer.sourceRefs,
    relatedPlaceIds: localAnswer.relatedPlaceIds,
    followUpQuestions: localAnswer.followUpQuestions.slice(0, 4),
    evidenceStatus: localAnswer.evidenceStatus,
    refusalReason: '',
    safetyNote: localAnswer.safetyNote,
    deliveryMode: 'local',
    fallbackUsed,
    remoteErrorCode: remoteErrorCode || '',
    reviewStatus: localAnswer.reviewStatus,
    version: localAnswer.version
  };
}

function startGuideRequest(options = {}, dependencies = {}) {
  const apiConfig = dependencies.apiConfig || guideApiConfig;
  const validation = normalizeQuestionInput(options.question, apiConfig.maxQuestionLength);
  const clientRequestId = CLIENT_REQUEST_ID_PATTERN.test(options.clientRequestId || '')
    ? options.clientRequestId
    : createClientRequestId();
  let remoteController = null;
  let aborted = false;

  if (!validation.valid) {
    return {
      clientRequestId,
      promise: Promise.resolve({
        outcome: 'invalid',
        errorCode: validation.errorCode,
        clientRequestId
      }),
      abort() {}
    };
  }

  const payload = buildRequestPayload(options, validation.question, clientRequestId);
  const localAnswer = localGuideService.getLocalAnswer({
    knowledgeId: options.knowledgeId,
    question: validation.question,
    language: payload.language,
    audienceMode: payload.audienceMode
  });
  const refusalReason = classifyQuestion(validation.question);
  if (refusalReason === 'prompt_injection' || (refusalReason === 'out_of_scope' && !localAnswer)) {
    return {
      clientRequestId,
      promise: Promise.resolve(createRefusal(payload, refusalReason)),
      abort() {}
    };
  }

  if (!guideApiClient.isGuideApiAvailable(apiConfig)) {
    const localResult = localAnswer
      ? createLocalResponse(payload, localAnswer, false, '')
      : createRefusal(payload, 'insufficient_evidence');
    return {
      clientRequestId,
      promise: Promise.resolve(localResult),
      abort() {}
    };
  }

  remoteController = guideApiClient.requestGuideAnswer(payload, {
    config: apiConfig,
    request: dependencies.request
  });
  const promise = remoteController.promise
    .then((data) => {
      if (aborted) {
        throw { code: 'REQUEST_ABORTED', retryable: false };
      }
      const validationResult = validateGuideResponse(data, payload, {
        sourceHostAllowlist: apiConfig.sourceHostAllowlist,
        knownPlaceIds
      });
      if (!validationResult.valid) {
        throw { code: validationResult.errorCode, retryable: false };
      }
      return validationResult.value;
    })
    .catch((error) => {
      if (aborted || (error && error.code === 'REQUEST_ABORTED')) {
        throw { code: 'REQUEST_ABORTED', retryable: false };
      }
      if (localAnswer) {
        return createLocalResponse(payload, localAnswer, true, error && error.code);
      }
      return {
        outcome: 'error',
        errorCode: error && error.code ? error.code : 'NETWORK_ERROR',
        retryable: Boolean(error && error.retryable),
        retryAfterSeconds: Number(error && error.retryAfterSeconds) || 0,
        clientRequestId
      };
    });

  return {
    clientRequestId,
    promise,
    abort() {
      aborted = true;
      if (remoteController) {
        remoteController.abort();
      }
    }
  };
}

function canCopySourceUrl(url) {
  return Boolean(url) && isAllowedSourceUrl(url, guideApiConfig.sourceHostAllowlist);
}

module.exports = {
  buildRequestPayload,
  canCopySourceUrl,
  classifyQuestion,
  createClientRequestId,
  normalizeQuestionInput,
  startGuideRequest
};
