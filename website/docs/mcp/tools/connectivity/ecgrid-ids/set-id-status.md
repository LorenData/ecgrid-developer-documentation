---
title: set-id-status
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: set-id-status tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# set-id-status

Suspend or activate an ECGrid ID (EDI address), matching what the web portal does when you suspend or activate an EDI ID from its detail page. Suspending reversibly disables the ID — its inbound interchanges are held rather than routed; activating puts it back in service. This is NOT delete — use `delete-id` to permanently terminate an ID.

Use when the caller asks to suspend / pause / disable an EDI ID, or to activate / reactivate / re-enable one. Identify the target by its internal numeric `ecgridId` (the int primary key, NOT the EDI ID string). Give `ecgridId` (required, positive) and `targetStatus` (`Suspended` or `Active`).

SUSPENDING holds a live ID's traffic, so it ALWAYS requires the user's own confirmation and you must never supply it on their behalf. Two things can happen. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to agree, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirm:true`, it is ignored on that path. Otherwise the first call (with `confirm` omitted/false) suspends nothing and returns a preview (`applied:false`) with a `confirmationPrompt` describing what stops; present it and, ONLY after the user explicitly confirms, call again with `confirm:true`. ACTIVATING is applied immediately (reactivation is benign); `confirm` is ignored and no confirmation is requested.

On an applied change it returns `applied:true` with the ID's `qid`, the `previousStatus` read immediately before the change, and `targetStatus`. The tool does NOT refuse a call that leaves the ID where it already was, so compare `previousStatus` with `targetStatus` to tell a real transition from a no-op. Failures surface as `AUTH_INVALID` / `NOT_FOUND` / `VALIDATION_ERROR` / `BACKEND_ERROR` / `TOOL_TIMEOUT`.

## Tool Name

`connectivity_ecgrid-id_set-id-status`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.ecgridId` | integer | Yes | Internal numeric ECGrid ID to suspend or activate — the int primary key, NOT the EDI ID string. Positive integer (>= 1). Example: 240255. |
| `request.targetStatus` | string | Yes | State to move the ID to: `Suspended` (reversibly disable it) or `Active` (reactivate it). |
| `request.confirm` | boolean | No | Confirmation flag for the `Suspended` direction only. Omit (or false) to get a non-destructive PREVIEW. Set true to actually suspend. Ignored when `targetStatus` is `Active`. Default: `false`. |

## Response

Preview returns `applied:false` with a confirmation prompt. Confirmed call returns `applied:true` with previous and target status.

```json
{
  "applied": true,
  "ecgridId": 240255,
  "qid": "ZZ*7704344400",
  "previousStatus": "Active",
  "targetStatus": "Suspended"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `applied` | boolean | `true` once the status change has actually been applied; `false` on a preview call |
| `ecgridId` | integer | Internal numeric ECGrid ID targeted |
| `qid` | string | Qualifier+id string for the targeted ID |
| `previousStatus` | string | Status read immediately before the change (see [Status enum](../../../../appendix/enums.md)) |
| `targetStatus` | string | Status the ID was moved to |
| `confirmationPrompt` | string | Warning text to present (preview only, suspend path) |
