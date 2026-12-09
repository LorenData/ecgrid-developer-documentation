---
title: delete-mailbox
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: delete-mailbox tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# delete-mailbox

Delete (permanently terminate) an ECGrid mailbox, matching what the web portal does when you delete a mailbox. This is IRREVERSIBLE — all EDI IDs, trading-partner connections, carbon copies, users, and portal access on the mailbox are instantly and permanently removed, and it cannot be undone.

Use when the caller asks to delete / remove / terminate a mailbox. This ALWAYS requires the user's own confirmation, and you must never supply it on their behalf.

Two things can happen when you call it. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to type the mailbox name, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirmName` filled in, it is ignored on that path. Otherwise the first call (with only `mailboxId`) deletes nothing and returns a preview with `deleted:false`, the mailbox's current `name`, and a `confirmationPrompt` describing what will be removed; present that warning and, ONLY after the user explicitly confirms, call again with `confirmName` set to the mailbox's EXACT current name (case-sensitive).

On a successful delete it returns `deleted:true`. A `confirmName` that does not exactly match the current name is rejected as `VALIDATION_ERROR` and nothing is deleted; other failures surface as `AUTH_INVALID` / `NOT_FOUND` / `VALIDATION_ERROR` / `BACKEND_ERROR`. The Root mailbox (id 0) cannot be deleted.

## Tool Name

`connectivity_mailbox_delete-mailbox`

## Auth Level Required

APIKey with write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.mailboxId` | integer | Yes | Numeric ECGrid mailbox ID to delete. Positive integer (>= 1); the network Root mailbox (0) cannot be deleted. Example: 142. |
| `request.confirmName` | string | No | Confirmation token. Omit for a non-destructive PREVIEW. To actually delete, set to the mailbox's EXACT current name (case-sensitive). Max length 128. Any mismatch is rejected as VALIDATION_ERROR. |

## Response

Preview call returns `deleted:false` with the mailbox name and a confirmation prompt. Confirmed call returns `deleted:true`.

```json
{
  "deleted": false,
  "mailboxId": 142,
  "name": "acme-prod@example.com",
  "confirmationPrompt": "This will permanently delete mailbox 142 (acme-prod@example.com) and all its EDI IDs, partnerships, carbon copies, and users. This cannot be undone. Re-send with confirmName set to \"acme-prod@example.com\" to confirm."
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `deleted` | boolean | `true` once the mailbox has been terminated; `false` on a preview call |
| `mailboxId` | integer | Mailbox ID targeted by the call |
| `name` | string | Current mailbox name (on preview); use as the value for `confirmName` |
| `confirmationPrompt` | string | Warning text to present to the user (preview only) |
