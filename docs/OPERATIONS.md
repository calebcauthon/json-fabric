# Operations

## Default Ports

- LJF API: `8787`
- Example static server (optional): `8888`

## Install Dependencies

From repo root:
```bash
npm install
```

## Quick Checks

Check health:
```bash
curl -sf http://127.0.0.1:8787/api/health
```

Check listener:
```bash
lsof -iTCP:8787 -sTCP:LISTEN
```

## Startup Pattern

```bash
npm run dev:server
```

Or explicit:
```bash
node server/ljf-server.mjs --host=127.0.0.1 --port=8787 --db-file=./data/ljf.sqlite
```

## Build Client SDK

```bash
npm run build:client
```

Output target:
- `client/dist/fabric.mjs` (ESM)
- `client/dist/fabric.global.js` (IIFE global)

## Page Integration Defaults

- Default API base URL in client SDK: `http://127.0.0.1:8787`
- Default `docId`: `main`
- Recommended `siteId`: kebab-case stable name (`waymark-protech-briefing`)

## Runtime Status Modes

- `connected`: backend healthy, writes remote.
- `syncing`: pending remote write.
- `local-fallback`: backend unavailable, writes local shadow.
- `error`: unexpected persistent failure.

## Troubleshooting

1. Health check fails
- Start server process.
- Verify port availability.
- Verify host binding is loopback.

2. Saves not persisting remotely
- Inspect browser network for `PUT /api/v1/docs/...`.
- Confirm `Content-Type: application/json`.
- Check backend logs for `invalid_json` or `payload_too_large`.

3. CORS issues
- Ensure `OPTIONS` and CORS headers are enabled.
- Confirm client points at correct base URL.

4. Multiple tabs diverge
- Enable/require `ifMatch` etag strategy for write conflict handling.
