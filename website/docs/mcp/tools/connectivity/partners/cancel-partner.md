---
title: cancel-partner
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: cancel-partner tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# cancel-partner

Cancel an existing trading partnership (an ECGrid interconnect), matching what the web portal does when you cancel a partnership. Cancelling stops the partnership: a cancelled interconnect no longer authorises EDI routing between its two ECGrid IDs and cannot be re-completed — a new partnership must be added to restore routing. This is NOT the same as completing/approving a pending partnership (use `complete-partner` for that).

Use when the caller asks to cancel / reject / tear down a trading partnership (interconnect). Give `interconnectId` (required, positive; the partnership's own id, NOT an ECGrid ID).

Cancelling can sever a live, traffic-carrying partnership, so it ALWAYS requires the user's own confirmation and you must never supply it on their behalf. Two things can happen when you call it. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to agree, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirm:true`, it is ignored on that path. Otherwise the first call (with `confirm` omitted/false) cancels nothing and returns a prompt describing what will be cancelled; present it, and ONLY after the user explicitly confirms call again with `confirm:true`.

On success it returns the cancelled interconnect in the same shape as `connectivity_partner_get-partner-by-id` (its status will read `Canceled`). `VALIDATION_ERROR` when `confirm` is not set, when the partnership's current status cannot be cancelled, or on a bad id. `NOT_FOUND` when no interconnect matches `interconnectId`. `AUTH_INVALID` when the APIKey is rejected. `BACKEND_ERROR` on 5xx / 429 / 503. `TOOL_TIMEOUT` on wall-clock timeout.

## Tool Name

`connectivity_partner_cancel-partner`

## Auth Level Required

APIKey with write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.interconnectId` | integer | Yes | Interconnect ID of the trading partnership to cancel (positive integer, >= 1). Returned by `get-partner-by-id` / `list-partners` as `interconnectId`. Example: 77001. This is NOT an ECGrid ID — it identifies the partnership itself. |
| `request.confirm` | boolean | No | Explicit confirmation that the partnership should be cancelled. Call first with `confirm` omitted/false to get a preview, then call again with `confirm:true` only after the user explicitly agrees. Default: `false`. A cancelled partnership cannot be re-completed. |

## Response

Preview call returns a confirmation prompt without cancelling. Confirmed call returns the cancelled interconnect in `get-partner-by-id` shape.

```json
{
  "interconnectId": 77001,
  "status": "Canceled",
  "tp1EcgridId": 285941,
  "tp1Qualifier": "ZZ",
  "tp1Id": "7704344400",
  "tp1Description": "Ace Hardware",
  "tp2EcgridId": 292801,
  "tp2Qualifier": "ZZ",
  "tp2Id": "9999999999",
  "tp2Description": "Widget Co",
  "modified": "2026-12-07T15:20:00Z"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `interconnectId` | integer | Partnership ID that was cancelled |
| `status` | string | Lifecycle status after cancellation — reads `Canceled` |
| `tp1EcgridId` | integer | ECGrid ID of the TP1 side |
| `tp1Qualifier` | string | TP1 ISA qualifier |
| `tp1Id` | string | TP1 wire-level ID value |
| `tp1Description` | string | TP1 label |
| `tp2EcgridId` | integer | ECGrid ID of the TP2 side |
| `tp2Qualifier` | string | TP2 ISA qualifier |
| `tp2Id` | string | TP2 wire-level ID value |
| `tp2Description` | string | TP2 label |
| `modified` | string | ISO 8601 timestamp when cancellation was applied |
| `confirmationPrompt` | string | Warning text to present to the user (preview only) |
