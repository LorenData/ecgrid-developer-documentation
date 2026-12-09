---
title: add-mailbox
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: add-mailbox tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# add-mailbox

Create a new ECGrid mailbox and provision an ECGrid-hosted AS2 communication for it, matching what the web portal does when you 'Add Mailbox'.

Use when the caller asks to create / add / provision a mailbox (with hosted AS2). Give `name` (required); optionally `networkId` (defaults to the caller's home network) and `ownerUserId` (defaults to the acting caller — supply it to provision on someone else's behalf). This is a WRITE operation: it creates a mailbox, then a hosted AS2 comm (AS2 id + URL derived from the name), then a private certificate, then a `CertExpireYears` key — in that order, non-transactionally.

Returns a `data` envelope with the new `mailboxId`, the `commId`, the derived `as2Id`, and a per-step completion flag for each of the four steps. If a step AFTER mailbox creation fails, the mailbox is kept, `partial` is true, and `warnings` names the step that failed so you can retry the rest or clean up; a mailbox-creation failure surfaces as a normal tool error (`AUTH_INVALID` / `VALIDATION` / `BACKEND_ERROR`).

## Tool Name

`connectivity_mailbox_add-mailbox`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.name` | string | Yes | Name of the new mailbox (often an email address, e.g. `ops@acme.example`, or a company label, e.g. `Acme Corp`). 1 to 128 characters; control/injection characters rejected. The hosted-AS2 identifier and URL are derived from this name: ASCII alphanumerics only (non-ASCII stripped), spaces become `_`, uppercased and capped at 32 chars for the AS2 id, lowercased for the `*.as2.ecgrid.io` subdomain. Must contain at least one ASCII letter or digit. |
| `request.networkId` | integer | No | ECGrid network ID the mailbox is created in. Positive integer (>= 1) when supplied. Defaults to the caller's own (home) network. |
| `request.ownerUserId` | integer | No | ECGrid user ID that will OWN the new mailbox and its hosted-AS2 communication. Positive integer (>= 1) when supplied. Defaults to the acting caller. |

## Response

Returns a data envelope with the new mailbox and comm identifiers plus per-step completion flags. On partial failure after mailbox creation, `partial` is true and `warnings` names the failed step.

```json
{
  "data": {
    "mailboxId": 142,
    "commId": 5501,
    "as2Id": "ACME_CORP",
    "mailboxCreated": true,
    "commCreated": true,
    "certificateCreated": true,
    "certExpireKeyCreated": true
  },
  "partial": false,
  "warnings": []
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `data.mailboxId` | integer | New ECGrid mailbox ID |
| `data.commId` | integer | New hosted AS2 communication ID |
| `data.as2Id` | string | Derived AS2 identifier (uppercase, alphanumeric, max 32 chars) |
| `data.mailboxCreated` | boolean | `true` if step 1 (mailbox) completed |
| `data.commCreated` | boolean | `true` if step 2 (hosted AS2 comm) completed |
| `data.certificateCreated` | boolean | `true` if step 3 (private certificate) completed |
| `data.certExpireKeyCreated` | boolean | `true` if step 4 (`CertExpireYears` key) completed |
| `partial` | boolean | `true` when the mailbox was created but a later step failed |
| `warnings` | array | Names of any steps that failed after mailbox creation |
