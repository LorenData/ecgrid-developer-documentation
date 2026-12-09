---
title: set-mailbox-status
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: set-mailbox-status tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# set-mailbox-status

Suspend or activate an ECGrid mailbox, matching what the web portal does when you suspend or activate a mailbox. Suspending reversibly disables the mailbox (its EDI trading stops); activating reactivates a suspended mailbox. This is NOT delete — use `delete-mailbox` to permanently terminate a mailbox.

Use when the caller asks to suspend / pause / disable a mailbox, or to activate / reactivate / re-enable one. Give `mailboxId` (required, positive; the network Root mailbox 0 cannot be changed) and `targetStatus` (`Suspended` or `Active`).

SUSPENDING interrupts a live, trading mailbox, so it ALWAYS requires the user's own confirmation and you must never supply it on their behalf. Two things can happen. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to agree, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirm:true`, it is ignored on that path. Otherwise the first call (with `confirm` omitted/false) suspends nothing and returns a preview (`applied:false`) with a `confirmationPrompt`; present it and, ONLY after the user explicitly confirms, call again with `confirm:true`. ACTIVATING is applied immediately (reactivation is benign); `confirm` is ignored and no confirmation is requested.

On an applied change it returns `applied:true` echoing `mailboxId`, `name`, and `targetStatus`. Failures surface as `AUTH_INVALID` / `NOT_FOUND` / `VALIDATION_ERROR` / `BACKEND_ERROR`.

## Tool Name

`connectivity_mailbox_set-mailbox-status`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.mailboxId` | integer | Yes | Numeric ECGrid mailbox ID to suspend or activate. Positive integer (>= 1); the network Root mailbox (0) is rejected. Example: 142. |
| `request.targetStatus` | string | Yes | State to move the mailbox to: `Suspended` (reversibly disable, interrupting its trading) or `Active` (reactivate a suspended mailbox). |
| `request.confirm` | boolean | No | Confirmation flag for the `Suspended` direction only. Omit (or false) for a non-destructive PREVIEW. Set true to actually suspend. Ignored when `targetStatus` is `Active`. Default: `false`. |

## Response

Preview returns `applied:false` with a confirmation prompt. Confirmed call returns `applied:true` with the new status.

```json
{
  "applied": true,
  "mailboxId": 142,
  "name": "acme-prod@example.com",
  "targetStatus": "Suspended"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `applied` | boolean | `true` once the status change has been applied; `false` on a preview call |
| `mailboxId` | integer | Mailbox that was targeted |
| `name` | string | Mailbox display name |
| `targetStatus` | string | Status the mailbox was moved to (see [Status enum](../../../../appendix/enums.md)) |
| `confirmationPrompt` | string | Warning text to present to the user (preview only, suspend path) |
