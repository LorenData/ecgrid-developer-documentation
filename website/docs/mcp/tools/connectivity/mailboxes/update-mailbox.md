---
title: update-mailbox
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: update-mailbox tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# update-mailbox

Update an existing ECGrid mailbox's name, description, and/or data path, matching what the web portal does when you edit a mailbox.

Use when the caller asks to rename a mailbox, change its description, or change its data path. Give `mailboxId` (required) plus at least one of `name` (more than 3 chars), `description` (up to 255 chars), or `dataPath` (`Mailbox` or `Root`). This is a WRITE operation performed over two independent, non-transactional backend calls: name and description are applied together in one call, the data path in a second call.

Returns a `data` envelope echoing `mailboxId` plus a per-field flag (`nameUpdated`, `descriptionUpdated`, `dataPathUpdated`) reporting exactly what was applied. If one group succeeds and the other fails, `partial` is true and `warnings` names the failed group so you can retry it; if every attempted change fails the call surfaces as a normal tool error (`AUTH_INVALID` / `VALIDATION_ERROR` / `NOT_FOUND` / `BACKEND_ERROR`). Note: name and description share one outcome because they are sent together — if that call fails after the description was already applied, both are reported not-updated; re-sending the unchanged description on retry is harmless.

## Tool Name

`connectivity_mailbox_update-mailbox`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.mailboxId` | integer | Yes | Numeric ECGrid mailbox ID to update. Positive integer (>= 1). Example: 142. |
| `request.name` | string | No | New display name for the mailbox. When supplied, 3 or more characters and at most 128; control/injection characters rejected. Omit to leave unchanged. |
| `request.description` | string | No | New free-form description / notes for the mailbox, up to 255 characters; control/injection characters rejected. Omit to leave unchanged. |
| `request.dataPath` | string | No | Mailbox 'Data Path': `Mailbox` (data delivered at the individual mailbox level) or `Root` (handled up at the network Root). Omit to leave unchanged. `Root` requires backend support that may not be deployed yet. |

## Response

Returns a data envelope with per-field update flags. Partial failures are reported via `partial` + `warnings`.

```json
{
  "data": {
    "mailboxId": 142,
    "nameUpdated": true,
    "descriptionUpdated": true,
    "dataPathUpdated": false
  },
  "partial": true,
  "warnings": ["dataPath"]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `data.mailboxId` | integer | Mailbox that was targeted |
| `data.nameUpdated` | boolean | `true` if the name change was applied |
| `data.descriptionUpdated` | boolean | `true` if the description change was applied |
| `data.dataPathUpdated` | boolean | `true` if the data-path change was applied |
| `partial` | boolean | `true` when one backend group succeeded but the other failed |
| `warnings` | array | Names of any field groups that failed |
