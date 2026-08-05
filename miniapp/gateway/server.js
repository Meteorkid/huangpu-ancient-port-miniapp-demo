const http = require('node:http');
const { answerGuideRequest } = require('./guide-gateway-service');

const MAX_BODY_BYTES = 4096;
const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 60_000;

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff'
  });
  response.end(JSON.stringify(body));
}

function createRateLimiter(now = () => Date.now()) {
  const clients = new Map();
  return function allow(clientId) {
    const timestamp = now();
    const current = clients.get(clientId);
    if (!current || timestamp - current.startedAt >= RATE_WINDOW_MS) {
      clients.set(clientId, { startedAt: timestamp, count: 1 });
      return true;
    }
    current.count += 1;
    return current.count <= RATE_LIMIT;
  };
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    let bytes = 0;
    request.setEncoding('utf8');
    request.on('data', (chunk) => {
      bytes += Buffer.byteLength(chunk);
      if (bytes <= MAX_BODY_BYTES) {
        body += chunk;
      }
    });
    request.on('end', () => {
      if (bytes > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('PAYLOAD_TOO_LARGE'), { code: 'PAYLOAD_TOO_LARGE' }));
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(Object.assign(new Error('BAD_JSON'), { code: 'BAD_JSON' }));
      }
    });
    request.on('error', () => {
      reject(Object.assign(new Error('INVALID_REQUEST'), { code: 'INVALID_REQUEST' }));
    });
  });
}

function createServer(options = {}) {
  const answer = options.answer || answerGuideRequest;
  const allowRequest = options.allowRequest || createRateLimiter();
  const server = http.createServer(async (request, response) => {
    if (request.method !== 'POST' || request.url !== '/v1/guide/answer') {
      sendJson(response, 404, { error: { code: 'INVALID_REQUEST', retryable: false } });
      return;
    }
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] || '')) {
      sendJson(response, 415, { error: { code: 'INVALID_REQUEST', retryable: false } });
      return;
    }
    const clientId = request.socket.remoteAddress || 'unknown';
    if (!allowRequest(clientId)) {
      sendJson(response, 429, {
        error: { code: 'RATE_LIMITED', retryable: true, retryAfterSeconds: 60 }
      });
      return;
    }
    try {
      const payload = await readJsonBody(request);
      const result = await answer(payload);
      sendJson(response, 200, result);
    } catch (error) {
      const code = ['BAD_JSON', 'INVALID_REQUEST', 'PAYLOAD_TOO_LARGE'].includes(error && error.code)
        ? error.code
        : 'INTERNAL_ERROR';
      const statusCode = code === 'PAYLOAD_TOO_LARGE' ? 413 : (code === 'BAD_JSON' || code === 'INVALID_REQUEST' ? 400 : 500);
      sendJson(response, statusCode, { error: { code, retryable: code === 'INTERNAL_ERROR' } });
    }
  });
  server.requestTimeout = 5000;
  server.headersTimeout = 5000;
  return server;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 8787;
  const server = createServer();
  server.listen(port, '127.0.0.1', () => {
    process.stdout.write(`Guide gateway listening on 127.0.0.1:${port}\n`);
  });
}

module.exports = {
  createRateLimiter,
  createServer
};
