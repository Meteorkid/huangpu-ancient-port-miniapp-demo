const defaultConfig = require('../config/guide-api-config');

const RETRYABLE_STATUS_CODES = [429, 500, 502, 503, 504];
const ALLOWED_SERVER_ERROR_CODES = [
  'BAD_JSON',
  'INVALID_REQUEST',
  'PAYLOAD_TOO_LARGE',
  'RATE_LIMITED',
  'INTERNAL_ERROR',
  'UPSTREAM_INVALID_RESPONSE',
  'SERVICE_UNAVAILABLE',
  'GUIDE_TIMEOUT'
];

function getConfiguredApiHost(baseUrl) {
  if (typeof baseUrl !== 'string' || /[@?#]/.test(baseUrl)) {
    return '';
  }
  const match = baseUrl.match(/^https:\/\/([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(?:\/([A-Za-z0-9._~!$&'()*+,;=:%/-]*))?$/i);
  if (!match || match[1].includes('..') || (match[2] || '').includes('..')) {
    return '';
  }
  return match[1].toLocaleLowerCase();
}

function isGuideApiAvailable(config = defaultConfig) {
  const apiHost = getConfiguredApiHost(config.baseUrl);
  return config.enabled === true
    && Boolean(apiHost)
    && typeof config.apiHost === 'string'
    && apiHost === config.apiHost.toLocaleLowerCase()
    && typeof config.answerPath === 'string'
    && /^\/[A-Za-z0-9/_-]+$/.test(config.answerPath)
    && !config.answerPath.includes('..')
    && Number.isInteger(config.timeoutMs)
    && config.timeoutMs >= 3000
    && config.timeoutMs <= 20000;
}

function getErrorCode(response) {
  const serverCode = response
    && response.data
    && response.data.error
    && response.data.error.code;
  if (ALLOWED_SERVER_ERROR_CODES.includes(serverCode)) {
    return serverCode;
  }
  return `HTTP_${response.statusCode || 0}`;
}

function getRetryAfterSeconds(response) {
  const value = Number(response && response.data && response.data.error && response.data.error.retryAfterSeconds);
  if (!Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return Math.min(300, Math.floor(value));
}

function requestGuideAnswer(payload, options = {}) {
  const config = options.config || defaultConfig;
  let requestTask = null;
  let rejectRequest = null;
  let settled = false;

  const promise = new Promise((resolve, reject) => {
    rejectRequest = reject;
    if (!isGuideApiAvailable(config)) {
      settled = true;
      reject({ code: 'API_NOT_CONFIGURED', retryable: false });
      return;
    }

    let requestBody = '';
    try {
      requestBody = JSON.stringify(payload);
    } catch (error) {
      settled = true;
      reject({ code: 'INVALID_REQUEST', retryable: false });
      return;
    }
    if (requestBody.length > 4096) {
      settled = true;
      reject({ code: 'PAYLOAD_TOO_LARGE', retryable: false });
      return;
    }

    const request = options.request
      || (typeof wx !== 'undefined' && typeof wx.request === 'function' ? wx.request.bind(wx) : null);
    if (!request) {
      settled = true;
      reject({ code: 'NETWORK_UNAVAILABLE', retryable: true });
      return;
    }

    const baseUrl = config.baseUrl.replace(/\/+$/, '');
    try {
      requestTask = request({
        url: `${baseUrl}${config.answerPath}`,
        method: 'POST',
        timeout: config.timeoutMs,
        header: {
          'content-type': 'application/json',
          accept: 'application/json'
        },
        data: payload,
        success(response) {
          if (settled) {
            return;
          }
          settled = true;
          if (response.statusCode >= 200 && response.statusCode < 300) {
            resolve(response.data);
            return;
          }
          reject({
            code: getErrorCode(response),
            retryable: RETRYABLE_STATUS_CODES.includes(response.statusCode),
            retryAfterSeconds: getRetryAfterSeconds(response)
          });
        },
        fail(error) {
          if (settled) {
            return;
          }
          settled = true;
          const message = error && typeof error.errMsg === 'string' ? error.errMsg : '';
          reject({
            code: /abort/i.test(message) ? 'REQUEST_ABORTED' : (/timeout/i.test(message) ? 'CLIENT_TIMEOUT' : 'NETWORK_ERROR'),
            retryable: !/abort/i.test(message)
          });
        }
      });
    } catch (error) {
      settled = true;
      reject({ code: 'NETWORK_ERROR', retryable: true });
    }
  });

  return {
    promise,
    abort() {
      if (settled) {
        return;
      }
      settled = true;
      if (requestTask && typeof requestTask.abort === 'function') {
        requestTask.abort();
      }
      if (rejectRequest) {
        rejectRequest({ code: 'REQUEST_ABORTED', retryable: false });
      }
    }
  };
}

module.exports = {
  getConfiguredApiHost,
  getRetryAfterSeconds,
  isGuideApiAvailable,
  requestGuideAnswer
};
