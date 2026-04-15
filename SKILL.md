---
name: local-json-fabric
description: Use Local JSON Fabric (LJF) to add reliable shared local JSON persistence to plain HTML pages via a default loopback API with offline fallback.
license: MIT
compatibility: Plain HTML + browser + optional local Node server.
metadata:
  version: "0.1.0-arch"
---

# Local JSON Fabric Skill

Use this skill when a user asks for local persistence in plain HTML pages and wants reusable backend + frontend scaffolding.

## Architecture Name

Use: **Local JSON Fabric (LJF)**

Agent invocation pattern:
`Create a site that uses Local JSON Fabric at <github-url>.`

## Required Agent Workflow

1. Detect whether backend already exists.
2. If running, attach page to it.
3. If not running, provide startup command.
4. Wire page state persistence through the LJF client SDK.
5. Validate read/write with a simple smoke test.

## Detect Existing Server

```bash
curl -sf http://127.0.0.1:8787/api/health
```

If needed:
```bash
lsof -iTCP:8787 -sTCP:LISTEN
```

## Default Config

- `baseUrl`: `http://127.0.0.1:8787`
- `docId`: `main`
- `siteId`: stable kebab-case page identifier

## Library Stack

Server libraries:
- `fastify`
- `@fastify/cors`
- `better-sqlite3`
- `zod`

Client libraries:
- `ky`
- `zod`
- `nanoid`

Build tooling:
- `tsup`
- `typescript`

## Client Integration Pattern (planned)

```html
<script type="module">
  import { createFabricStore } from "https://cdn.jsdelivr.net/gh/<owner>/<repo>@v1/client/fabric.mjs";

  const store = createFabricStore({
    siteId: "example-site",
    docId: "main",
    defaultState: { items: [] }
  });

  const state = await store.load();
  // ... mutate state in UI ...
  await store.save(state);
</script>
```

## Visual Explainer Integration

When a user asks for visual explainers, compose with this skill:
- Visual explainer reference skill path:
  `/Users/caleb/.agents/skills/visual-explainer/SKILL.md`
- Add LJF persistence scaffold by default to generated explainer pages.
- Show a small sync status indicator in the explainer UI.

## Acceptance Checks

- Page loads with default state when no doc exists.
- Edit action triggers save.
- Reload page restores state.
- If backend is down, local fallback still works.
- When backend returns, local changes sync remotely.
