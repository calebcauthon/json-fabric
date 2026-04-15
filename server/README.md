# server/

Planned service:
- `ljf-server.mjs`

Responsibilities:
- Expose `/api/health` and `/api/v1/docs/...`
- Persist JSON payloads in SQLite
- Return metadata (`updatedAt`, `version`, `etag`)
