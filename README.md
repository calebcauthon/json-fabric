# Local JSON Fabric (LJF)

Local JSON Fabric is a reusable persistence architecture for plain HTML sites.

Goals:
- One shared local backend for many sites.
- JSON document storage per site/document key.
- Tiny client module importable from CDN/GitHub.
- Agent-friendly docs so AI can wire new pages quickly.

Status:
- Architecture defined.
- Library stack selected.
- Initial scaffold files created.

## Proposed Prompt For Agents

`Create a site that uses Local JSON Fabric at <github-url>.`

## Repository Layout

- `docs/ARCHITECTURE.md` System design and decisions.
- `docs/API.md` HTTP contract.
- `docs/OPERATIONS.md` Runbooks and troubleshooting.
- `docs/LIBRARIES.md` Concrete JS library choices.
- `SKILL.md` Codex-oriented workflow instructions.
- `AGENTS.md` Generic agent guidance.
- `client/` Client SDK package scaffold.
- `server/` Backend service scaffold.
- `examples/` Planned examples and templates.

## Selected Libraries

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

## Non-Goals (for v1 architecture)

- No multi-user auth model (local trusted machine assumption).
- No cloud deployment complexity as baseline requirement.
- No framework dependency; plain HTML-first.
