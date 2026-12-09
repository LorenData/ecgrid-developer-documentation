---
title: update-id-description
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: update-id-description tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# update-id-description

Update the human-readable description (label) of an existing trading-partner EDI ID on an ECGrid mailbox, matching what the web portal does when you edit an ID's description.

Use when the caller asks to rename / relabel / change the description of an existing EDI identifier. Give `ecgridId` (the internal numeric ID from `find-edi-ids` / `list-ecgrid-ids-by-mailbox`) and the new `description` (3–35 chars, a human label — does not affect routing). Setting the same description again is harmless (idempotent). This tool ONLY changes the description; it does not move, terminate, or re-route the ID, and it cannot change the qualifier or id value.

On success it returns the updated record in the same shape as `connectivity_ecgrid-id_get-ecgrid-id-by-id`: `ecgridId`, `networkId` + `networkName`, `mailboxId` + `mailboxName`, `qualifier` + `id`, `description`, `dataEmail`, `mailboxDefault`, `status`, `useType`, `routingGroup`. `VALIDATION_ERROR` surfaces for a bad payload (description outside 3–35 chars) or `ecgridId < 1`. `NOT_FOUND` when no ID matches `ecgridId`. `AUTH_INVALID` when the APIKey is rejected. `BACKEND_ERROR` on 5xx / 429 / 503. `TOOL_TIMEOUT` on wall-clock timeout.

## Tool Name

`connectivity_ecgrid-id_update-id-description`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.ecgridId` | integer | Yes | Internal numeric ECGrid ID of the record to relabel (int primary key, not the wire EDI id). Positive integer (>= 1). Example: 99001. |
| `request.description` | string | Yes | New human-readable label for the ID (partner name, business unit, etc.); shown in portals and reports and does NOT affect EDI routing. 3–35 characters after trim. Example: `Ace Hardware`. |

## Response

Returns the updated ECGrid ID record with its new description.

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
  "routingGroup": "ProductionA"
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
| `description` | string | Updated human-readable label |
| `dataEmail` | string | Optional data-email address |
| `mailboxDefault` | boolean | `true` if this is the mailbox's default ID |
| `status` | string | Lifecycle status (see [Status enum](../../../../appendix/enums.md)) |
| `useType` | string | Use type (see [UseType enum](../../../../appendix/enums.md)) |
| `routingGroup` | string | Routing group in effect |
