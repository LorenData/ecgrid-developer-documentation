---
title: add-partner
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: add-partner tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# add-partner

Create (request) a trading partnership — an ECGrid interconnect — between two existing ECGrid IDs, matching what the web portal does when you set up a trading partnership. A partnership authorises EDI interchange routing between the two IDs; without it the platform rejects traffic between them.

Use when the caller asks to add / request / set up a trading partnership (interconnect) between their ID and a partner's ID. Give `ecgridId1` (your side) and `ecgridId2` (the partner) as internal numeric ECGrid IDs (both required, >= 1); both IDs must already exist — this tool does NOT create a new partner ID. Optionally give a `note` (free-text setup note). `notifyContact` (default false) emails the partner contact only when set true; `preconfirm` (default false) activates the interconnect immediately instead of leaving it pending. A bare call therefore creates a pending partnership request with no partner email.

On success it returns the created interconnect in the same shape as `connectivity_partner_get-partner-by-id`: `interconnectId`, `status`, TP1/TP2 ECGrid-ID summaries, contacts, and user references. `VALIDATION_ERROR` when a partnership between the two IDs already exists, on a bad payload, or an id < 1. `NOT_FOUND` when `ecgridId2` matches no ECGrid ID. `AUTH_INVALID` when the APIKey is rejected. `BACKEND_ERROR` on 5xx / 429 / 503. `TOOL_TIMEOUT` on wall-clock timeout. Note: ECGridOS may auto-fill an internal `reference1` field from the partner's name — MCP does not send this field and relies on that auto-fill behavior.

## Tool Name

`connectivity_partner_add-partner`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.ecgridId1` | integer | Yes | Internal numeric ECGrid ID on your side of the partnership (the TP1 endpoint). Positive integer (>= 1). Example: 285941. |
| `request.ecgridId2` | integer | Yes | Internal numeric ECGrid ID of the trading partner (the TP2 endpoint). Positive integer (>= 1). Example: 292801. Partner ID must already exist. |
| `request.note` | string | No | Free-text setup note recorded on the new partnership. Max 255 characters. Does not affect routing. |
| `request.notifyContact` | boolean | No | When true, sends a notification email to the partner contact when the partnership is created. Default: `false`. |
| `request.preconfirm` | boolean | No | When true, bypasses the confirmation step and activates the partnership immediately. Default: `false` (creates a pending partnership request). |

## Response

Returns the created interconnect record in the same shape as `get-partner-by-id`.

```json
{
  "interconnectId": 77001,
  "status": "Pending",
  "tp1EcgridId": 285941,
  "tp1Qualifier": "ZZ",
  "tp1Id": "7704344400",
  "tp1Description": "Ace Hardware",
  "tp2EcgridId": 292801,
  "tp2Qualifier": "ZZ",
  "tp2Id": "9999999999",
  "tp2Description": "Widget Co",
  "requestingUserId": 501,
  "created": "2026-12-07T15:12:00Z",
  "modified": "2026-12-07T15:12:00Z"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `interconnectId` | integer | Partnership (interconnect) ID of the new record |
| `status` | string | Lifecycle status — typically `Pending` for a bare call, or `Completed` when `preconfirm` is true |
| `tp1EcgridId` | integer | ECGrid ID of the TP1 side |
| `tp1Qualifier` | string | TP1 ISA qualifier |
| `tp1Id` | string | TP1 wire-level ID value |
| `tp1Description` | string | TP1 label |
| `tp2EcgridId` | integer | ECGrid ID of the TP2 (partner) side |
| `tp2Qualifier` | string | TP2 ISA qualifier |
| `tp2Id` | string | TP2 wire-level ID value |
| `tp2Description` | string | TP2 label |
| `requestingUserId` | integer | User ID that requested the partnership |
| `created` | string | ISO 8601 timestamp when the partnership was created |
| `modified` | string | ISO 8601 timestamp of last change |
