# Guide gateway deployment

The repository now includes a dependency-free gateway baseline in `gateway/`. It deliberately serves only the 30 published, source-checked bilingual knowledge entries. It does not contain a model key and does not call a generative provider.

## Local verification

```bash
node gateway/server.js
node --test tests/guide-gateway-service.test.js
```

## Production boundary

- Put the service behind an HTTPS reverse proxy or managed gateway.
- Add distributed rate limiting, a five-second upstream timeout, request IDs, and logs that exclude the question body.
- Keep provider credentials only in the server secret store.
- A future model adapter may receive only retrieved published entries and must return the existing contract. Never accept model-generated source URLs.
- Run the injection, insufficient-evidence, bilingual consistency, timeout, cancellation, and source-display tests before enabling the client.
- Add the final host to the WeChat request-domain allowlist. Only then fill `baseUrl` and `apiHost` and set `enabled: true` in `config/guide-api-config.js`.

Until a production HTTPS host and provider policy are approved, the Mini Program remains on its local source-checked fallback.
