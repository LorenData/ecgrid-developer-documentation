---
title: add-user
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: add-user tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# add-user

Add a new user (a team member) to the calling user's own Simplify account: they get a sign-in with the given email and the permission groups named. Use when the user wants to invite or add a colleague to their Simplify account. Not for adding a trading-partner user in the connectivity tools, not for creating a new customer account under a reseller, not for changing or removing an existing user, and not for setting a password: the server generates one, you never see or supply it. Simplify emails it to the new user, who must choose a new password at first sign-in.

Only an account owner (not a team member) whose role is Reseller or Customer can add users; anyone else is refused before anything is written. The new user gets the same role as the calling account. Give `displayName` and `email`, and optionally `groups`: the names of permission groups the caller can assign. Group names are matched case-insensitively; an unknown or ambiguous name is refused with the names that are available, so do not guess a name. Without `groups` the user is created with no group and has no permissions until one is assigned in the Simplify portal.

Adding a user ALWAYS requires the user's own confirmation and you must never supply it on their behalf. Two things can happen. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to agree, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirm:true`, it is ignored on that path. Otherwise the first call (with `confirm` omitted/false) creates nothing and returns a preview (`created:false`) with a message stating the email and groups; present it and, ONLY after the user explicitly confirms, call again with `confirm:true`.

Not safe to repeat: a second successful call for the same email is refused as a duplicate, and if a call times out or fails with a server error the user may or may not exist — it is not retried; check [list-users](./list-users.md) before trying again. There is no tool to delete the user afterwards. On success it returns `created:true`, `userId`, the `role` and the `groups` the user actually holds, as reported by Simplify; if Simplify did not assign a requested group, `message` says which. A rejected request surfaces as VALIDATION_ERROR — for example when the email is already registered with Simplify. Failures surface as AUTH_INVALID / VALIDATION_ERROR / BACKEND_ERROR / TOOL_TIMEOUT.

## Tool Name

`translation_user_add-user`

## Auth Level Required

Simplify PAT with user write authority — token scope must include `UserEdit`. Only an account owner (Reseller or Customer role) can call this tool.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.displayName` | string | Yes | The new user's display name, 1 to 100 characters. |
| `request.email` | string (email) | Yes | The new user's email address. It becomes their sign-in, and Simplify emails the sign-in details here. Max 254 characters. |
| `request.groups` | array of string \| null | No | Names of the permission groups to give the new user, each different. A name must match a group the caller can assign (case-insensitive); an unknown name is refused with the available names. Omitted or empty creates the user with no group. |
| `request.confirm` | boolean | No | Confirmation flag, used only on a client that cannot ask the user directly. Omit (or `false`) to get a non-destructive PREVIEW. Set `true` to actually create. Ignored on a client that asks the user directly. Default `false`. |

## Response

Returns `created`, the new user's id, role, and the groups actually assigned.

```json
{
  "created": true,
  "userId": "u1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "displayName": "Jane Doe",
  "email": "jane.doe@example.com",
  "role": "Customer",
  "groups": ["Operators", "Viewers"],
  "message": "User created. Sign-in details emailed to jane.doe@example.com."
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `created` | boolean | `true` when Simplify actually created the user; `false` for a preview |
| `userId` | string (GUID) | GUID id of the new user, when created |
| `displayName` | string | The display name as stored |
| `email` | string | The email as stored (the user's sign-in) |
| `role` | string | Role Simplify assigned — the same as the calling account |
| `groups` | array of string | Names of the permission groups the user actually holds, as reported by Simplify |
| `message` | string | Human-readable summary, or preview message when `created` is `false` |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_user_add-user",
    "arguments": {
      "request": {
        "displayName": "Jane Doe",
        "email": "jane.doe@example.com",
        "groups": ["Operators"],
        "confirm": true
      }
    }
  }
}
```

## Example Prompts

- `Add Jane Doe (jane.doe@example.com) to my Simplify account`
- `Invite a new team member in the Operators group`
- `Preview adding a user with email jane.doe@example.com`

## See Also

- [list-users](./list-users.md) — see who is already on the account
