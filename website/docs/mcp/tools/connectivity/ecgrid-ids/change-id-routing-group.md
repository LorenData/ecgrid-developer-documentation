---
title: change-id-routing-group
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: change-id-routing-group tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# change-id-routing-group

Change the routing group (processing lane) of an existing trading-partner EDI ID, matching what the web portal does when a NetOps operator edits an ID's routing group. NetOps-only: this tool is only visible and callable to NetOps-and-above connectivity callers.

Use when the caller asks to move / re-route an EDI ID to a different routing group or lane. Give `ecgridId` (the internal numeric ID from `find-edi-ids` / `list-ecgrid-ids-by-mailbox`) and the target `routingGroup`. Customer-facing lanes are `ProductionA` / `Test` / `ManagedFileTransfer`; the operations lanes (`ProductionB` / `Migration1-2` / `NetOpsOnly1-2` / `SuperHub` / `Suspense1-3`) are exposed because this is a NetOps tool. Setting the same lane again is harmless (idempotent). This tool ONLY changes the routing group; it does not move the ID to another mailbox, terminate it, or change its qualifier / id / description.

On success it returns the updated record in the same shape as `connectivity_ecgrid-id_get-ecgrid-id-by-id` (including the new `routingGroup`). `VALIDATION_ERROR` surfaces for a bad payload (`ecgridId < 1` or an unrecognised `routingGroup`). `NOT_FOUND` when no ID matches `ecgridId`. `AUTH_INVALID` when the APIKey is rejected. `BACKEND_ERROR` on 5xx / 429 / 503. `TOOL_TIMEOUT` on wall-clock timeout.

## Tool Name

`connectivity_ecgrid-id_change-id-routing-group`

## Auth Level Required

APIKey with NetOps (or higher) authority on the target network

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.ecgridId` | integer | Yes | Internal numeric ECGrid ID of the record to re-route (int primary key, not the wire EDI id). Positive integer (>= 1). Example: 99001. |
| `request.routingGroup` | string | Yes | Routing group (processing lane) to move the ID to. Customer-facing: `ProductionA`, `Test`, `ManagedFileTransfer`. Operations: `ProductionB`, `Migration1`, `Migration2`, `NetOpsOnly1`, `NetOpsOnly2`, `SuperHub`, `Suspense1`, `Suspense2`, `Suspense3`. Setting the same lane again is harmless. |

## Response

Returns the updated ECGrid ID record with its new routing group applied.

```json
{
  "ecgridId": 99001,
  "networkId": 7,
  "networkName": "ACME Network",
  "mailboxId": 142,
  "mailboxName": "acme-prod@example.com",
  "qualifier": "ZZ",
  "id": "7704344400",
  "description": "Ace Hardware",
  "dataEmail": "",
  "mailboxDefault": false,
  "status": "Active",
  "useType": "Production",
  "routingGroup": "Test"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `ecgridId` | integer | Internal numeric ECGrid ID key |
| `networkId` | integer | Owning network ID |
| `networkName` | string | Network display name |
| `mailboxId` | integer | Owning mailbox ID |
| `mailboxName` | string | Mailbox display name |
| `qualifier` | string | X12 ISA qualifier |
| `id` | string | Wire-level EDI identifier value |
| `description` | string | Human-readable label |
| `dataEmail` | string | Optional data-email address |
| `mailboxDefault` | boolean | `true` if this is the mailbox's default ID |
| `status` | string | Lifecycle status (see [Status enum](../../../../appendix/enums.md)) |
| `useType` | string | Use type (see [UseType enum](../../../../appendix/enums.md)) |
| `routingGroup` | string | New routing group now in effect |
