---
title: list-flows
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: list-flows tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# list-flows

List the Simplify integration flows belonging to the calling user. Use to answer "what flows do I have", "which of my flows are turned off", or to find a flow by name before asking about it.

Supports paging (`page`, `pageSize`), a name-contains filter, an enabled/disabled filter, a status filter, and sorting (`sortBy`, `sortDesc`). Returns a page of flow summaries plus `totalCount`/`totalPages`.

Only flows the caller created are returned, and only those in `Active` or `WebhookProcessing` status — archived and deleted flows are never included, so do not describe the result as the user's complete flow history. Step detail and trigger configuration are not available from this tool; it reports only how many steps each flow has.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_flow_list-flows`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `FlowRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Rows per page, 1-100. Omit for the Simplify default of 50. |
| `request.name` | string \| null | No | Return only flows whose name contains this text (case-insensitive). |
| `request.enabled` | boolean \| null | No | Return only enabled (`true`) or only disabled (`false`) flows. Omit for both. |
| `request.flowStatus` | string \| null | No | Return only flows in this status. One of `Active`, `WebhookProcessing`. Archived and deleted flows are never returned through this tool. |
| `request.sortBy` | string \| null | No | Column to sort by — `Name`, `FlowStatus`, or `Enabled`. |
| `request.sortDesc` | boolean \| null | No | Sort descending when `true`. |

## Response

Returns a page of flow summaries plus pagination totals.

```json
{
  "totalCount": 12,
  "totalPages": 1,
  "flows": [
    {
      "flowId": "f1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "name": "850 Inbound",
      "description": "Receive 850 from VAN, map to NetSuite SalesOrder",
      "enabled": true,
      "flowStatus": "Active",
      "stepCount": 6
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total matching flows across all pages |
| `totalPages` | integer | Total pages at the requested page size |
| `flows` | array | Page of flow summaries |
| `flows[].flowId` | string (GUID) | GUID id — pass to [get-flow-by-id](./get-flow-by-id.md) |
| `flows[].name` | string | Display name of the flow |
| `flows[].description` | string | Description of the flow |
| `flows[].enabled` | boolean | `true` when the flow is enabled |
| `flows[].flowStatus` | string | `Active` or `WebhookProcessing` |
| `flows[].stepCount` | integer | Number of steps in the flow |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_flow_list-flows",
    "arguments": {
      "request": {
        "enabled": true,
        "sortBy": "Name"
      }
    }
  }
}
```

## Example Prompts

- `What flows do I have?`
- `Which of my flows are turned off?`
- `Find my 850 Inbound flow`

## See Also

- [get-flow-by-id](./get-flow-by-id.md) — step-by-step detail for a single flow
- [count-processed-documents](../document/count-processed-documents.md) — per-flow document totals
