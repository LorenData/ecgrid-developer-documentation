---
title: complete-partner
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: complete-partner tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# complete-partner

Complete (approve / mark complete) a pending trading partnership — an ECGrid interconnect — matching what the web portal does when an operator completes a partnership. Completing moves a pending partnership to the `Completed` state so EDI interchange routing between its two ECGrid IDs becomes active. This is NOT cancelling (use `cancel-partner`) and NOT creating a partnership (use `add-partner`).

Use when the caller asks to complete / approve / confirm / activate a pending trading partnership (interconnect). Give `interconnectId` (required, positive; the partnership's own id, NOT an ECGrid ID). Only a partnership that is currently pending or awaiting authorization can be completed; any other status is rejected. This is a NetOps operation.

On success it returns the completed interconnect in the same shape as `connectivity_partner_get-partner-by-id` (its status will read `Completed`). Use the `modified` timestamp to confirm the action occurred — it is reliably updated on every status change. The `completed` timestamp may remain at its zero-date value after this call; do not use it to verify the action. `VALIDATION_ERROR` when the partnership's current status cannot be completed, or on a bad id. `NOT_FOUND` when no interconnect matches `interconnectId`. `AUTH_INVALID` when the APIKey is rejected. `BACKEND_ERROR` on 5xx / 429 / 503, or when the backend accepts the change but the partnership does not actually reach `Completed`. `TOOL_TIMEOUT` on wall-clock timeout.

## Tool Name

`connectivity_partner_complete-partner`

## Auth Level Required

APIKey with NetOps (or higher) authority on the target network

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.interconnectId` | integer | Yes | Interconnect ID of the pending partnership to complete/approve (positive integer, >= 1). Returned by `get-partner-by-id` / `list-partners` as `interconnectId`. Example: 77001. This is NOT an ECGrid ID — it identifies the partnership itself. Only a partnership that is pending or awaiting authorization can be completed. |

## Response

Returns the now-completed interconnect in the same shape as `get-partner-by-id`.

```json
{
  "interconnectId": 77001,
  "status": "Completed",
  "tp1EcgridId": 285941,
  "tp1Qualifier": "ZZ",
  "tp1Id": "7704344400",
  "tp1Description": "Ace Hardware",
  "tp2EcgridId": 292801,
  "tp2Qualifier": "ZZ",
  "tp2Id": "9999999999",
  "tp2Description": "Widget Co",
  "modified": "2026-12-07T15:25:00Z",
  "completed": "0001-01-01T00:00:00Z"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `interconnectId` | integer | Partnership ID that was completed |
| `status` | string | Lifecycle status — reads `Completed` on success |
| `tp1EcgridId` | integer | ECGrid ID of the TP1 side |
| `tp1Qualifier` | string | TP1 ISA qualifier |
| `tp1Id` | string | TP1 wire-level ID value |
| `tp1Description` | string | TP1 label |
| `tp2EcgridId` | integer | ECGrid ID of the TP2 side |
| `tp2Qualifier` | string | TP2 ISA qualifier |
| `tp2Id` | string | TP2 wire-level ID value |
| `tp2Description` | string | TP2 label |
| `modified` | string | ISO 8601 timestamp of the status change — authoritative confirmation that completion was applied |
| `completed` | string | ISO 8601 timestamp — may remain at zero-date (`0001-01-01T00:00:00Z`); do not use to verify the action |
