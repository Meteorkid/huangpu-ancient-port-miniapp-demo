const RESPONSE_SIZE_LIMIT = 32 * 1024;
const REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{8,80}$/;
const CLIENT_REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;
const CONTENT_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
const EVIDENCE_STATUSES = ['supported', 'partially-supported', 'insufficient'];
const SOURCE_TYPES = ['official', 'archive', 'museum', 'publication', 'academic', 'oral_history', 'teaching'];
const SOURCE_LEVELS = ['A', 'B', 'C', 'D'];
const REFUSAL_REASONS = ['insufficient_evidence', 'out_of_scope', 'prompt_injection', 'unsafe_content'];
const SOURCE_FORBIDDEN_FIELDS = [
  'imageUrl',
  'gallery',
  'audioUrl',
  'videoUrl',
  'modelUrl',
  'downloadUrl',
  'attachmentUrl',
  'media',
  'body',
  'content',
  'excerpt'
];

function getTextLength(value) {
  return typeof value === 'string' ? Array.from(value).length : 0;
}

function isPlainText(value, minLength, maxLength) {
  const length = getTextLength(value);
  return length >= minLength
    && length <= maxLength
    && !/<\/?[a-z][^>]*>/i.test(value)
    && !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
}

function getHttpsHost(url) {
  if (typeof url !== 'string') {
    return '';
  }

  const match = url.match(/^https:\/\/([^/:?#]+)(?::\d+)?(?:[/?#]|$)/i);
  return match ? match[1].toLocaleLowerCase() : '';
}

function isAllowedSourceUrl(url, allowlist) {
  if (url === '') {
    return true;
  }

  const host = getHttpsHost(url);
  return Boolean(host) && Array.isArray(allowlist) && allowlist.includes(host);
}

function validateSource(source, allowlist) {
  if (!source || typeof source !== 'object' || Array.isArray(source)) {
    return null;
  }

  if (!CONTENT_ID_PATTERN.test(source.id || '')) {
    return null;
  }
  if (!isPlainText(source.title, 1, 240)) {
    return null;
  }
  if (source.publisher !== undefined && !isPlainText(source.publisher, 1, 160)) {
    return null;
  }
  if (!SOURCE_TYPES.includes(source.sourceType) || !SOURCE_LEVELS.includes(source.sourceLevel)) {
    return null;
  }
  if (source.rightsStatus !== 'citation-only'
    || SOURCE_FORBIDDEN_FIELDS.some((field) => Object.prototype.hasOwnProperty.call(source, field))) {
    return null;
  }
  if (source.url !== undefined && typeof source.url !== 'string') {
    return null;
  }
  if (!isAllowedSourceUrl(source.url || '', allowlist)) {
    return null;
  }

  return {
    id: source.id,
    title: source.title,
    publisher: source.publisher || '',
    sourceType: source.sourceType,
    sourceLevel: source.sourceLevel,
    rightsStatus: source.rightsStatus,
    url: source.url || ''
  };
}

function validateGuideResponse(data, request, options = {}) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, errorCode: 'INVALID_RESPONSE' };
  }

  let responseSize = RESPONSE_SIZE_LIMIT + 1;
  try {
    responseSize = JSON.stringify(data).length;
  } catch (error) {
    return { valid: false, errorCode: 'INVALID_RESPONSE' };
  }
  if (responseSize > RESPONSE_SIZE_LIMIT) {
    return { valid: false, errorCode: 'RESPONSE_TOO_LARGE' };
  }

  if (!REQUEST_ID_PATTERN.test(data.requestId || '')) {
    return { valid: false, errorCode: 'INVALID_REQUEST_ID' };
  }
  if (!CLIENT_REQUEST_ID_PATTERN.test(data.clientRequestId || '') || data.clientRequestId !== request.clientRequestId) {
    return { valid: false, errorCode: 'MISMATCHED_CLIENT_REQUEST_ID' };
  }
  if (data.language !== request.language || data.audienceMode !== request.audienceMode) {
    return { valid: false, errorCode: 'MISMATCHED_CONTEXT' };
  }
  if (!EVIDENCE_STATUSES.includes(data.evidenceStatus)) {
    return { valid: false, errorCode: 'INVALID_EVIDENCE_STATUS' };
  }
  if (!['answered', 'refused'].includes(data.outcome)) {
    return { valid: false, errorCode: 'INVALID_OUTCOME' };
  }

  const sourceRefs = Array.isArray(data.sourceRefs) ? data.sourceRefs : null;
  if (!sourceRefs || sourceRefs.length > 8) {
    return { valid: false, errorCode: 'INVALID_SOURCES' };
  }
  const localizedSources = sourceRefs.map((source) => validateSource(
    source,
    options.sourceHostAllowlist || []
  ));
  if (localizedSources.some((source) => !source)) {
    return { valid: false, errorCode: 'INVALID_SOURCES' };
  }
  const sourceIds = localizedSources.map((source) => source.id);
  if (new Set(sourceIds).size !== sourceIds.length) {
    return { valid: false, errorCode: 'DUPLICATE_SOURCES' };
  }

  const answered = data.outcome === 'answered';
  const safetyNote = data.safetyNote === undefined ? '' : data.safetyNote;
  if (typeof safetyNote !== 'string' || (safetyNote && !isPlainText(safetyNote, 1, 500))) {
    return { valid: false, errorCode: 'INVALID_SAFETY_NOTE' };
  }
  if (answered) {
    if (!['supported', 'partially-supported'].includes(data.evidenceStatus)) {
      return { valid: false, errorCode: 'INVALID_ANSWER_EVIDENCE' };
    }
    if (!isPlainText(data.answer, 1, 2000) || !isPlainText(data.keyPoint, 1, 300)) {
      return { valid: false, errorCode: 'INVALID_ANSWER_TEXT' };
    }
    if (!localizedSources.length) {
      return { valid: false, errorCode: 'MISSING_SOURCES' };
    }
    if (data.evidenceStatus === 'partially-supported' && !safetyNote) {
      return { valid: false, errorCode: 'MISSING_SAFETY_NOTE' };
    }
  } else {
    if (data.evidenceStatus !== 'insufficient' || !REFUSAL_REASONS.includes(data.refusalReason)) {
      return { valid: false, errorCode: 'INVALID_REFUSAL' };
    }
    if (!isPlainText(data.answer, 1, 1000)) {
      return { valid: false, errorCode: 'INVALID_REFUSAL_TEXT' };
    }
  }

  const followUpQuestions = Array.isArray(data.followUpQuestions) ? data.followUpQuestions : null;
  if (!followUpQuestions
    || followUpQuestions.length > 4
    || followUpQuestions.some((question) => !isPlainText(question, 1, 120))) {
    return { valid: false, errorCode: 'INVALID_FOLLOW_UPS' };
  }

  const knownPlaceIds = options.knownPlaceIds || [];
  const relatedPlaceIds = Array.isArray(data.relatedPlaceIds)
    ? data.relatedPlaceIds
      .filter((id) => CONTENT_ID_PATTERN.test(id))
      .filter((id) => !knownPlaceIds.length || knownPlaceIds.includes(id))
      .slice(0, 5)
    : [];

  return {
    valid: true,
    value: {
      requestId: data.requestId,
      clientRequestId: data.clientRequestId,
      language: data.language,
      audienceMode: data.audienceMode,
      outcome: data.outcome,
      answer: data.answer,
      keyPoint: answered ? data.keyPoint : '',
      audienceNote: '',
      sourceRefs: localizedSources,
      relatedPlaceIds,
      followUpQuestions: followUpQuestions.slice(),
      evidenceStatus: data.evidenceStatus,
      refusalReason: answered ? '' : data.refusalReason,
      safetyNote,
      deliveryMode: 'remote',
      fallbackUsed: false
    }
  };
}

module.exports = {
  getHttpsHost,
  isAllowedSourceUrl,
  isPlainText,
  validateGuideResponse
};
