---
title: update-connection
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: update-connection tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# update-connection

Change the name, the ECGrid mailbox id or the ECGrid network id of one of the caller's Simplify VAN (ECGrid) connections; whatever is not given stays as it is. Use when the user wants to rename a connection or point it at a different ECGrid mailbox or network. Not for reading a connection (use [get-connection-by-id](./get-connection-by-id.md)), not for creating or deleting one, not for changing its ECGrid API key, and not for any connection that is not VAN — SFTP, FTP, ECGrid MFT and other connectors are refused with the connector named.

Needs the connection's GUID id from [list-connections](./list-connections.md) (call that first when the user names a connection). Give `connectionId` and at least one of `name` (1 to 50 characters, unique among the caller's connections), `mailboxId` or `networkId` (positive integers). `networkId` can only be changed together with a different `mailboxId` (Simplify keeps the stored network otherwise), and a mailbox that another of the caller's connections already uses is refused. Safe to repeat with the same input: a call that would change nothing returns `applied:false` and writes nothing.

A rename is applied immediately and needs no confirmation. Changing `mailboxId` or `networkId` is different: Simplify re-checks the ECGrid credentials against the new mailbox and re-registers the connection's webhooks, which affects every flow using it. It therefore ALWAYS requires the user's own confirmation and you must never supply it on their behalf. Two things can happen. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to agree, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirm:true`, it is ignored on that path. Otherwise the first call (with `confirm` omitted/false) changes nothing and returns a preview (`applied:false`) with a message stating the old and new mailbox and network and how many flows use the connection; present it and, ONLY after the user explicitly confirms, call again with `confirm:true`.

On success it returns `applied:true`, `changedFields` and the connection as it now stands, read back from Simplify; if Simplify did not store a requested value, `message` says which. A rejected change surfaces as VALIDATION_ERROR — for example when the ECGrid credentials are not valid for the new mailbox, or the name is already used by another of the caller's connections. Failures surface as AUTH_INVALID / NOT_FOUND / VALIDATION_ERROR / BACKEND_ERROR.

## Tool Name

`translation_connection_update-connection`

## Auth Level Required

Simplify PAT with connection write authority — token scope must include `ConnectionEdit` (and `ConnectionRead`)

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.connectionId` | string (GUID) | Yes | GUID id of the connection to change, as returned by [list-connections](./list-connections.md). Only a VAN (ECGrid) connection can be changed. |
| `request.name` | string \| null | No | The connection's new display name, 1 to 50 characters. Must differ from the name of every other connection the caller owns. Omit to keep the current name. |
| `request.mailboxId` | integer \| null | No | The ECGrid mailbox id the connection should use from now on. Positive integer. Omit to keep the current mailbox. Changing it needs the user's confirmation. |
| `request.networkId` | integer \| null | No | The ECGrid network id the connection should use from now on. Positive integer. Only accepted together with a `mailboxId` that differs from the current one. Needs the user's confirmation. |
| `request.confirm` | boolean | No | Confirmation flag, used only when `mailboxId` or `networkId` changes. Omit (or `false`) to get a non-destructive PREVIEW (nothing is changed). Set `true` to actually apply. Ignored for a rename, and ignored on a client that asks the user directly. Default `false`. |

## Response

Returns `applied`, the fields Simplify actually changed, and the connection as it now stands.

```json
{
  "applied": true,
  "changedFields": ["mailboxId", "networkId"],
  "message": "Mailbox changed from 142 to 215; network changed from 7 to 12. 4 flow(s) affected.",
  "connection": {
    "connectionId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Prod VAN Mailbox",
    "integrationId": "ecgrid-van",
    "authType": "ApiKey",
    "settings": {
      "mailboxId": 215,
      "networkId": 12
    }
  }
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `applied` | boolean | `true` when Simplify wrote the change; `false` for a no-op or a preview |
| `changedFields` | array of string | Names of the fields Simplify actually changed |
| `message` | string | Human-readable summary of what changed, or a preview message when `applied` is `false` |
| `connection` | object | The connection as it now stands, read back from Simplify |
| `connection.connectionId` | string (GUID) | GUID id of the connection |
| `connection.name` | string | Current display name |
| `connection.integrationId` | string | Connector id (always an ECGrid/VAN connector for this tool) |
| `connection.authType` | string | Authentication method |
| `connection.settings` | object | Current connector settings — `mailboxId` and `networkId` for VAN |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_connection_update-connection",
    "arguments": {
      "request": {
        "connectionId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
        "mailboxId": 215,
        "networkId": 12,
        "confirm": true
      }
    }
  }
}
```

## Example Prompts

- `Rename my VAN connection to "Prod VAN Mailbox"`
- `Point the Orders VAN connection at mailbox 215 on network 12`
- `Preview changing this connection's mailbox to 500`

## See Also

- [list-connections](./list-connections.md) — find the connection id
- [get-connection-by-id](./get-connection-by-id.md) — read the current configuration
