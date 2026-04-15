# Architecture

## Objective

Provide a stable local persistence layer for plain HTML pages with minimal setup.

Each page should be able to:
- Load JSON state by key.
- Save JSON state with debounce and retry.
- Work when backend is offline (local fallback).
- Re-sync when backend returns.

## High-Level Components

1. `ljf-server` (single local process)
- Listens on `127.0.0.1:8787` by default.
- Serves API only (static serving optional in v1).
- Persists JSON docs in one shared SQLite database.

2. `ljf-client` (browser module)
- Importable via CDN / GitHub release URL.
- Defaults to local backend URL.
- Exposes simple store API for load/save/status.

3. HTML sites (many)
- Each site configures `siteId` and optional `docId`.
- Site owns state schema and UI.
- Site delegates persistence to `ljf-client`.

## Canonical Data Model

Document identity:
- `siteId` (required): stable app namespace.
- `docId` (default: `main`): logical document under site.

Stored row fields:
- `site_id TEXT`
- `doc_id TEXT`
- `payload_json TEXT` (JSON blob)
- `updated_at_ms INTEGER`
- `version INTEGER` (monotonic)
- `etag TEXT` (optional hash)

Primary key: `(site_id, doc_id)`

## Backend Responsibilities

- Validate JSON body size and parse safely.
- Enforce namespace/path sanitation.
- Upsert documents atomically.
- Return metadata (`updatedAt`, `version`, optional `etag`).
- Basic CORS support for local HTML use cases.
- Health endpoint for availability checks.

## Client Responsibilities

- Default base URL: `http://127.0.0.1:8787`.
- Attempt health check before active sync.
- Debounced autosave and serialized save queue.
- `beforeunload` keepalive flush.
- localStorage shadow copy for offline safety.
- Optional periodic retry when in fallback mode.

## Failure Strategy

1. Backend reachable:
- read/write server is source of truth
- local shadow updated

2. Backend unreachable:
- continue local writes to shadow
- mark status `local-fallback`
- retry background sync

3. Backend restored:
- push most recent local state if needed
- switch status to `connected`

## Versioning Strategy

- API prefix: `/api/v1/...`
- Client package semantic versioning.
- Skill docs reference major version behavior.

## Security/Trust Assumptions (v1)

- Local workstation trust boundary.
- Loopback bind (`127.0.0.1`) by default.
- No auth by default for local-only use.

## Compatibility Target

- Plain static pages (including `python -m http.server`).
- Works whether page served from:
  - same origin as API
  - another local port
  - a remote host configured to point at local/private endpoint (advanced).

## Open Decisions (to resolve before build)

1. Static serving included in `ljf-server` or API-only by default.
2. Conflict semantics when two tabs modify same `siteId/docId`.
3. Optional JSON export/import endpoints in v1 vs v1.1.
