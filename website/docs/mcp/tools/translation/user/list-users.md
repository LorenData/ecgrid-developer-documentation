---
title: list-users
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-users tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-users

List the people on the calling user's Simplify account — name, email, role, whether they are active or banned, and the groups they belong to. This is the tool for any question about who has access to the caller's own account; the answer comes from this server, not from the caller's local environment or an identity provider. Use to answer "who is on my account", "which users do I have", "is this person banned", "what role does this user have", or "which customer accounts do I manage".

A user here is a Simplify sign-in, NOT an ECGrid trading-partner user, which lives in the connectivity tools. The calling user is never in the list: it shows everyone else. A customer account owner sees its own team; a team member of a customer account (a sub-user created by an account owner) gets an empty list rather than an error. A reseller, including a reseller staff member, sees the customer accounts of its tenant, but a staff member does not see other staff.

Each row carries `accountRelation`: `TeamMember` is a user created under the calling account, and `Account` is a top-level customer account of the calling reseller, listed because the reseller manages it. Keys and billing details are never returned and cannot be requested. Returns a page of users plus `totalCount`/`totalPages`.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_user_list-users`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `UserRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.displayName` | string \| null | No | Return only users whose display name contains this text (case-insensitive). |
| `request.email` | string \| null | No | Return only users whose email address contains this text (case-insensitive). |
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Rows per page, 1-100. Omit for the default of 50. |
| `request.sortBy` | string \| null | No | Column to sort by — `DisplayName` or `Email`. Omit to sort by display name. |
| `request.sortDesc` | boolean \| null | No | Sort descending instead of ascending. Only read when `sortBy` is set. |

## Response

Returns a page of users plus pagination totals.

```json
{
  "totalCount": 7,
  "totalPages": 1,
  "users": [
    {
      "userId": "u1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "displayName": "Jane Doe",
      "email": "jane.doe@example.com",
      "role": "Customer",
      "isActive": true,
      "isBanned": false,
      "groups": ["Operators"],
      "accountRelation": "TeamMember"
    },
    {
      "userId": "u2b2c3d4-e5f6-7890-abcd-ef1234567890",
      "displayName": "Globex Corp.",
      "email": "owner@globex.example.com",
      "role": "Customer",
      "isActive": true,
      "isBanned": false,
      "groups": [],
      "accountRelation": "Account"
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching users across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `users` | array | Page of users |
| `users[].userId` | string (GUID) | GUID id of the user |
| `users[].displayName` | string | Display name |
| `users[].email` | string | Email address (the sign-in) |
| `users[].role` | string | Role (e.g. `Customer`, `Reseller`) |
| `users[].isActive` | boolean | `true` when the user is active |
| `users[].isBanned` | boolean | `true` when the user is banned |
| `users[].groups` | array of string | Permission groups the user belongs to |
| `users[].accountRelation` | string | `TeamMember` (created under the calling account) or `Account` (a customer account the calling reseller manages) |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_user_list-users",
    "arguments": {
      "request": {
        "sortBy": "DisplayName"
      }
    }
  }
}
```

## Example Prompts

- `Who is on my Simplify account?`
- `Is jane.doe@example.com banned?`
- `Which customer accounts do I manage?`

## See Also

- [add-user](./add-user.md) — invite a new user to the calling account
