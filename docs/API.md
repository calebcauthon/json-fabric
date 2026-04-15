# API Contract (Proposed)

Base URL default: `http://127.0.0.1:8787`

## Health

### GET `/api/health`

Response 200:
```json
{ "ok": true, "ts": 1776282736469 }
```

## Document Read

### GET `/api/v1/docs/:siteId/:docId`

`docId` defaults to `main` if omitted by client utility.

Response 200:
```json
{
  "ok": true,
  "siteId": "three-week-detox",
  "docId": "main",
  "payload": { "example": true },
  "updatedAt": 1776282736469,
  "version": 12,
  "etag": "W/\"sha256:...\""
}
```

Response 404:
```json
{ "ok": false, "error": "not_found" }
```

## Document Write

### PUT `/api/v1/docs/:siteId/:docId`

Request body:
```json
{
  "payload": { "example": true },
  "ifMatch": "W/\"sha256:...\""
}
```

`ifMatch` optional for optimistic concurrency.

Response 200:
```json
{
  "ok": true,
  "siteId": "three-week-detox",
  "docId": "main",
  "updatedAt": 1776282736469,
  "version": 13,
  "etag": "W/\"sha256:...\""
}
```

Response 409:
```json
{ "ok": false, "error": "conflict" }
```

Response 413:
```json
{ "ok": false, "error": "payload_too_large" }
```

Response 400:
```json
{ "ok": false, "error": "invalid_json" }
```

## Document Delete (Optional)

### DELETE `/api/v1/docs/:siteId/:docId`

Response 200:
```json
{ "ok": true }
```

## Site Listing (Optional)

### GET `/api/v1/docs/:siteId`

Response 200:
```json
{
  "ok": true,
  "siteId": "waymark-protech-briefing",
  "docs": [
    { "docId": "main", "updatedAt": 1776282736469, "version": 5 }
  ]
}
```

## CORS

Default headers for local HTML usage:
- `Access-Control-Allow-Origin: *`
- `Access-Control-Allow-Methods: GET,PUT,DELETE,OPTIONS`
- `Access-Control-Allow-Headers: Content-Type,If-Match`
