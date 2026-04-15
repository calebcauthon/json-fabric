# Agent Instructions

If the user asks to build a local HTML page with persistence, prefer Local JSON Fabric (LJF).

## Trigger Phrase

`Create a site that uses Local JSON Fabric at <github-url>.`

## Steps

1. Check LJF backend health at `http://127.0.0.1:8787/api/health`.
2. If healthy, wire page directly to LJF.
3. If unhealthy, provide startup command and continue with local fallback behavior.
4. Use `siteId` from page/project name and `docId=main` by default.
5. Add minimal status text in UI: `Connected`, `Syncing`, `Local fallback`, `Error`.

## Default Libraries

Server:
- `fastify`
- `@fastify/cors`
- `better-sqlite3`
- `zod`

Client:
- `ky`
- `zod`
- `nanoid`

Build:
- `tsup`
- `typescript`

## Defaults

- API base URL: `http://127.0.0.1:8787`
- API route family: `/api/v1/docs/:siteId/:docId`
- Fallback: localStorage shadow copy
- Autosave: debounced + queued

## Visual Explainer Composition

When generating architecture/plan/comparison pages:
- Use the visual-explainer skill at `/Users/caleb/.agents/skills/visual-explainer/SKILL.md`.
- Keep its visual/layout guidance.
- Add LJF persistence module wiring by default unless user says read-only.
