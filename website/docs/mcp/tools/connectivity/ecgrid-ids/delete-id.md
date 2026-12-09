---
title: delete-id
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: delete-id tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# delete-id

Delete (permanently terminate) an ECGrid ID, matching what the web portal does when you delete an EDI ID from a mailbox. This is IRREVERSIBLE — the routing address is permanently removed and traffic can no longer route to or from this identifier; it cannot be undone.

Use when the caller asks to delete / remove / terminate an ECGrid ID. Identify the target by its internal numeric `ecgridId` (the int primary key, NOT the EDI ID string). This ALWAYS requires the user's own confirmation, and you must never supply it on their behalf.

Two things can happen when you call it. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to type the QID, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirmQid` filled in, it is ignored on that path. Otherwise the first call (with only `ecgridId`) deletes nothing and returns a preview with `deleted:false`, the ID's current `qid` (`qualifier*id`), and a `confirmationPrompt`; present that warning and, ONLY after the user explicitly confirms, call again with `confirmQid` set to the ID's EXACT current QID. The QID separator may be `*`, `;`, or `/`.

On a successful delete it returns `deleted:true`. A `confirmQid` that does not match the current QID is rejected as `VALIDATION_ERROR` and nothing is deleted; an ID that is already Terminated is also rejected as `VALIDATION_ERROR`. Other failures surface as `AUTH_INVALID` / `NOT_FOUND` / `VALIDATION_ERROR` / `BACKEND_ERROR` / `TOOL_TIMEOUT`.

## Tool Name

`connectivity_ecgrid-id_delete-id`

## Auth Level Required

APIKey with write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.ecgridId` | integer | Yes | Internal numeric ECGrid ID to delete (int primary key, NOT the EDI ID string). Positive integer (>= 1). Example: 240481. |
| `request.confirmQid` | string | No | Confirmation token. Omit for a non-destructive PREVIEW. To actually delete, set to the ID's EXACT current QID in the form `qualifier*id` (e.g. `01*7704344400`). Separator may be `*`, `;`, or `/`. Any mismatch is rejected as VALIDATION_ERROR. Max length 64. |

## Response

Preview call returns `deleted:false` with the current QID and a confirmation prompt. Confirmed call returns `deleted:true`.

```json
{
  "deleted": false,
  "ecgridId": 240481,
  "qid": "01*7704344400",
  "confirmationPrompt": "This will permanently terminate ECGrid ID 240481 (01*7704344400). This cannot be undone. Re-send the request with confirmQid set to \"01*7704344400\" to confirm."
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `deleted` | boolean | `true` once the ID has actually been terminated; `false` on a preview call |
| `ecgridId` | integer | Internal numeric ECGrid ID targeted by the call |
| `qid` | string | Current qualifier+id string (on preview); use as the value for `confirmQid` |
| `confirmationPrompt` | string | Warning text to present to the user before confirming (preview only) |
