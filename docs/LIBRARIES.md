# JavaScript Library Stack

## Server (`server/`)

- `fastify`
  - HTTP framework for the LJF API.
  - Reason: fast startup, low overhead, good plugin ecosystem.

- `@fastify/cors`
  - CORS support for local static pages on different ports.

- `better-sqlite3`
  - SQLite driver for synchronous, reliable local persistence.
  - Reason: simple deployment (single file DB), strong local performance.

- `zod`
  - Runtime validation for config and request payloads.

## Client (`client/`)

- `ky`
  - Tiny fetch wrapper for consistent HTTP behavior and retries.

- `zod`
  - Runtime validation for client config and persisted payload shapes.

- `nanoid`
  - Stable lightweight IDs for request/session tags and local entries.

## Build Tooling (`client/`)

- `tsup`
  - Bundle client SDK to ESM + IIFE for CDN/browser usage.

- `typescript`
  - Type safety and declaration output for SDK consumers.

## Why This Stack

- Keeps runtime small for plain HTML pages.
- Keeps server deployment simple for local usage.
- Supports CDN import path for the client SDK.
- Preserves ability to scale from architecture docs into production code.
