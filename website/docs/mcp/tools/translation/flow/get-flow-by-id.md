---
title: get-flow-by-id
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: get-flow-by-id tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# get-flow-by-id

Read ONE of the calling user's Simplify flows step by step, by its id. Use to answer "what does this flow do", "which connection does step 2 use", "which document type and map does it apply", or "in what order do the steps run".

Takes the `flowId` returned by [list-flows](./list-flows.md) — call that first when you only know the flow's name. Returns the flow's name, description, enabled state and status, plus every step in execution order with its action, the connection it uses, the document type it handles, the maps assigned to it, and whether it is conditional. Built-in steps (mapping, validation, extraction) are listed too and flagged `isBuiltIn`. Step configuration and condition expressions are not returned. Returns NOT_FOUND when no active flow on the caller's account has that id; archived and deleted flows are not visible.

> ℹ️ **Interactive UI Component:** When the host renders this result in an interactive UI panel, the user already sees every row. Do NOT reproduce the data as a table or bullet list, even when answering a question about it — reply in prose only.

## Tool Name

`translation_flow_get-flow-by-id`

## Auth Level Required

Simplify PAT (scoped to caller's connections) — token scope must include `FlowRead`

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.flowId` | string (GUID) | Yes | GUID id of the flow to read, as returned in `flowId` by [list-flows](./list-flows.md). |

## Response

Returns the flow's header plus its steps in execution order.

```json
{
  "flowId": "f1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name": "850 Inbound",
  "description": "Receive 850 from VAN, map to NetSuite SalesOrder",
  "enabled": true,
  "flowStatus": "Active",
  "steps": [
    {
      "stepId": "s1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "order": 1,
      "action": "Receive",
      "isBuiltIn": false,
      "isConditional": false,
      "connectionId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "connectionName": "Prod VAN Mailbox",
      "docType": "850",
      "maps": []
    },
    {
      "stepId": "s2b2c3d4-e5f6-7890-abcd-ef1234567890",
      "order": 2,
      "action": "Map",
      "isBuiltIn": true,
      "isConditional": false,
      "connectionId": null,
      "connectionName": null,
      "docType": "850",
      "maps": [
        { "mapId": "m1b2c3d4-e5f6-7890-abcd-ef1234567890", "description": "850 to NetSuite SalesOrder" }
      ]
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `flowId` | string (GUID) | GUID id of the flow |
| `name` | string | Display name of the flow |
| `description` | string | Description of the flow |
| `enabled` | boolean | `true` when the flow is enabled |
| `flowStatus` | string | Flow status — `Active` or `WebhookProcessing` |
| `steps` | array | Steps in execution order |
| `steps[].stepId` | string (GUID) | GUID id of the step |
| `steps[].order` | integer | 1-based execution order |
| `steps[].action` | string | The step's action (e.g. `Receive`, `Map`, `Send`) |
| `steps[].isBuiltIn` | boolean | `true` for built-in steps (mapping, validation, extraction) |
| `steps[].isConditional` | boolean | `true` when the step only runs on a condition |
| `steps[].connectionId` | string (GUID) \| null | Connection the step uses, when applicable |
| `steps[].connectionName` | string \| null | Connection name, when applicable |
| `steps[].docType` | string \| null | Document type the step handles, when applicable |
| `steps[].maps` | array | Maps assigned to the step; each with `mapId` and `description` |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "translation_flow_get-flow-by-id",
    "arguments": {
      "request": {
        "flowId": "f1b2c3d4-e5f6-7890-abcd-ef1234567890"
      }
    }
  }
}
```

## Example Prompts

- `What does my 850 Inbound flow do?`
- `Which connection does step 2 of this flow use?`
- `List the steps in flow f1b2c3d4-... in execution order`

## See Also

- [list-flows](./list-flows.md) — find the flow id when you only know the name
- [get-connection-by-id](../connection/get-connection-by-id.md) — look up a connection a step uses
