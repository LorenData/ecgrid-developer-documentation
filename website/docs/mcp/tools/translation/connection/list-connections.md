---
title: list-connections
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-connections tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-connections

List the external systems the calling user's account is linked to — its Simplify integration connections. This is the tool for any question about what a user's own account connects to; the answer comes from this server, not from the caller's local environment or a third-party dashboard. Use to answer "which external systems does my account have links to", "what systems am I connected to", "how does each connection authenticate", "do I have a NetSuite connection", or "which flows use this connection".

A connection is one configured link to an external system — a specific NetSuite account or Shopify store — that flows then reference; it is NOT an EDI trading-partner link, which lives in the connectivity tools. Each row names the connector it uses, its authentication method, and the flows referencing it, so a connection with no flows is a candidate for cleanup. Credentials are never returned and cannot be requested. Returns a page of connections plus `totalCount`/`totalPages`.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_connection_list-connections`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `ConnectionRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.name` | string \| null | No | Return only connections whose name contains this text (case-insensitive). |
| `request.integrationId` | string \| null | No | Return only connections whose connector id contains this text (case-insensitive), e.g. `netsuite` or `shopify`. This is the system being connected TO, not the connection's own name. |
| `request.authType` | string \| null | No | Return only connections using this authentication method. Exact match. One of `ApiKey`, `OAuth2`, `Basic`, `Certificate`, `OAuth1`, `None`. |
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Rows per page, 1-100. Omit for the default of 50. |
| `request.sortBy` | string \| null | No | Column to sort by — `Name` or `IntegrationId`. Omit to let the backend order by its own key. |
| `request.sortDesc` | boolean \| null | No | Sort descending instead of ascending. Only read when `sortBy` is set. |

## Response

Returns a page of connection summaries plus pagination totals.

```json
{
  "totalCount": 6,
  "totalPages": 1,
  "connections": [
    {
      "connectionId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "name": "Prod VAN Mailbox",
      "integrationId": "ecgrid-van",
      "authType": "ApiKey",
      "flowCount": 4
    },
    {
      "connectionId": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
      "name": "NetSuite - Main",
      "integrationId": "netsuite",
      "authType": "OAuth2",
      "flowCount": 2
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching connections across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `connections` | array | Page of connection summaries |
| `connections[].connectionId` | string (GUID) | GUID id — pass to [get-connection-by-id](./get-connection-by-id.md) or [update-connection](./update-connection.md) |
| `connections[].name` | string | Display name of the connection |
| `connections[].integrationId` | string | Connector id this connection uses |
| `connections[].authType` | string | Authentication method |
| `connections[].flowCount` | integer | Number of flows referencing this connection |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_connection_list-connections",
    "arguments": {
      "request": {
        "integrationId": "netsuite"
      }
    }
  }
}
```

## Example Prompts

- `Which external systems does my account connect to?`
- `Do I have a NetSuite connection?`
- `Show me my connections sorted by name`

## See Also

- [get-connection-by-id](./get-connection-by-id.md) — full configuration for one connection
- [update-connection](./update-connection.md) — rename a VAN connection or change its mailbox / network
