---
title: get-connection-by-id
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: get-connection-by-id tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# get-connection-by-id

Read the configuration of ONE of the calling user's Simplify integration connections by its id. Use to answer "which ECGrid mailbox does this connection use", "what SFTP host and folder does it point at", "how does it authenticate", or "which flows use it".

Takes the `connectionId` returned by [list-connections](./list-connections.md) — call that first when you only know the connection's name. Returns the connector id, authentication method, environment, the flows using it, and the connector-specific settings this server is allowed to show: mailbox and network id for VAN, host/port/folder/user for SFTP and FTP, ECGrid ids for ECGrid MFT. For any other connector `settingsSupported` is `false` and the settings are withheld — say so rather than reporting the connection as unconfigured. Credentials are never returned and cannot be requested. Returns NOT_FOUND when no connection on the caller's account has that id.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_connection_get-connection-by-id`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `ConnectionRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.connectionId` | string (GUID) | Yes | GUID id of the connection to read, as returned in `connectionId` by [list-connections](./list-connections.md). |

## Response

Returns the connection's connector id, auth method, environment, the flows using it, and connector-specific settings where the server is allowed to show them.

```json
{
  "connectionId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name": "Prod VAN Mailbox",
  "integrationId": "ecgrid-van",
  "authType": "ApiKey",
  "environment": "Production",
  "settingsSupported": true,
  "settings": {
    "mailboxId": 142,
    "networkId": 7
  },
  "flows": [
    { "flowId": "f1b2c3d4-e5f6-7890-abcd-ef1234567890", "name": "850 Inbound" }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `connectionId` | string (GUID) | GUID id of the connection |
| `name` | string | Display name of the connection |
| `integrationId` | string | Connector id this connection uses (e.g. `ecgrid-van`, `sftp`, `netsuite`) |
| `authType` | string | Authentication method — `ApiKey`, `OAuth2`, `Basic`, `Certificate`, `OAuth1`, or `None` |
| `environment` | string | Environment the connection points at (e.g. `Production`, `Sandbox`) |
| `settingsSupported` | boolean | `true` when connector-specific settings are included; `false` when withheld |
| `settings` | object \| null | Connector-specific settings when supported — `mailboxId`/`networkId` for VAN, host/port/folder/user for SFTP and FTP, ECGrid ids for ECGrid MFT |
| `flows` | array | Flows that reference this connection; each with `flowId` and `name` |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_connection_get-connection-by-id",
    "arguments": {
      "request": {
        "connectionId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
      }
    }
  }
}
```

## Example Prompts

- `Which ECGrid mailbox does my Prod VAN connection use?`
- `What SFTP host and folder is the Orders connection pointing at?`
- `Which flows use connection a1b2c3d4-...?`

## See Also

- [list-connections](./list-connections.md) — find the connection id when you only know the name
- [update-connection](./update-connection.md) — rename a VAN connection or change its mailbox / network
