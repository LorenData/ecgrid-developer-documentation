---
title: change-mailbox-contacts
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: change-mailbox-contacts tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# change-mailbox-contacts

Assign a user to one of an ECGrid mailbox's contact roles, matching what the web portal does when you change a mailbox contact. A mailbox has seven contact roles — `Owner`, `Errors`, `Interconnects`, `Notices`, `Reports`, `Accounting`, `CustomerService` — and this sets which user fills one of them.

Use when the caller asks to set / change / reassign a mailbox's owner or any of its notification contacts. Give `mailboxId` (required, positive; the network Root mailbox 0 cannot be changed), `contactType` (which role), and `userId` (the ECGrid user to assign; must belong to the mailbox's network). This changes ONE role per call — to change several roles, call the tool once per role. It does not remove/clear a contact.

The change is applied immediately (it is reversible by assigning a different user), and returns `applied:true` echoing `mailboxId`, `contactType`, and `userId`. Failures surface as `AUTH_INVALID` / `NOT_FOUND` / `VALIDATION_ERROR` / `BACKEND_ERROR`.

## Tool Name

`connectivity_mailbox_change-mailbox-contacts`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.mailboxId` | integer | Yes | Numeric ECGrid mailbox ID whose contact to change. Positive integer (>= 1); the network Root mailbox (0) is rejected. Example: 142. |
| `request.contactType` | string | Yes | Which contact role to assign the user to: `Owner`, `Errors`, `Interconnects`, `Notices`, `Reports`, `Accounting`, or `CustomerService`. |
| `request.userId` | integer | Yes | Numeric ECGrid user ID to assign to the contact role. Positive integer (>= 1). The user must belong to the mailbox's network. Example: 501. |

## Response

Returns an acknowledgement echoing the applied assignment.

```json
{
  "applied": true,
  "mailboxId": 142,
  "contactType": "Errors",
  "userId": 501
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `applied` | boolean | `true` once the contact assignment is in effect |
| `mailboxId` | integer | Mailbox that was updated |
| `contactType` | string | Role that was assigned (see [NetworkContactType enum](../../../../appendix/enums.md)) |
| `userId` | integer | User ID now filling the role |
