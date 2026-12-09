---
title: add-id
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: add-id tool reference from mcp.ecgrid.io tools.json - Greg Kolinski | 2026-12-09: Clarify networkId / qualifier nullable-required pattern - Greg Kolinski */}

# add-id

Register a new trading-partner EDI ID (an ISA qualifier + ID value with a description) on an ECGrid mailbox, matching what the web portal does when you add an ID to a mailbox. Use when the caller asks to add / create / register a new EDI identifier for a partner on a mailbox. Give `mailboxId` (required; `0` = the network's root mailbox), the `id` (the wire-level EDI identifier, 1–35 chars), an optional `qualifier` (X12 ISA05/07, e.g. `ZZ`/`01`), a `description` (3–35 chars, a human label — does not affect routing), and an optional `routingGroup` (`ProductionA` default | `Test` | `ManagedFileTransfer`). `networkId` is optional — when omitted it is resolved from `mailboxId`.

Before adding, the tool checks whether an ID with the same (qualifier, id) already exists anywhere on the platform: if a non-Terminated match is found the request is rejected as `VALIDATION_ERROR`. This tool is ADDITIVE ONLY — unlike the portal it never moves or terminates an existing ID, so a live duplicate is reported rather than reclaimed (a previously Terminated ID does not block a re-add). On success it returns the created record in the same shape as `connectivity_ecgrid-id_get-ecgrid-id-by-id`: `ecgridId` (the new internal numeric key), `networkId` + `networkName`, `mailboxId` + `mailboxName`, `qualifier` + `id`, `description`, `dataEmail`, `mailboxDefault`, `status`, `useType`.

`VALIDATION_ERROR` surfaces for a duplicate, a bad payload, `mailboxId < 0`, or a supplied `networkId < 1`. `NOT_FOUND` when `networkId` is omitted and `mailboxId` matches no mailbox. `AUTH_INVALID` when the APIKey is rejected. `BACKEND_ERROR` on 5xx / 429 / 503. `TOOL_TIMEOUT` on wall-clock timeout.

## Tool Name

`connectivity_ecgrid-id_add-id`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.networkId` | integer \| null | Key required | Internal numeric network ID the new ID is added to. Positive integer (>= 1). Example: 7. The `networkId` key MUST be present in the JSON payload — pass `null` to let the tool resolve the network automatically from `mailboxId`. Supply a concrete value to skip the lookup when the network is already known. |
| `request.mailboxId` | integer | Yes | Internal numeric mailbox ID the new ID is added to. Non-negative integer (>= 0). Example: 142. `0` refers to the network's root mailbox (not a sentinel for "all"). Values < 0 are rejected as VALIDATION_ERROR. |
| `request.qualifier` | string \| null | Key required | X12 partner-ID qualifier prefix (ISA05/ISA07). Length 0–4 characters. Typical values: `ZZ` (mutually defined), `01` (DUNS), `12` (phone), `14` (DUNS+suffix). The `qualifier` key MUST be present in the JSON payload — pass `null` to add the ID with no qualifier. |
| `request.id` | string | Yes | The wire-level EDI identifier string to register (X12 ISA06/ISA08, GS02/GS03). 1–35 characters after trim. Example: `7704344400`. Paired with `qualifier` to form the full partner identifier. |
| `request.description` | string | Yes | Human-readable label for the new ID (partner name, business unit, etc.); shown in portals and reports and does NOT affect EDI routing. 3–35 characters after trim. Example: `Ace Hardware`. |
| `request.routingGroup` | string | No | Routing group that controls how interchanges for this ID are processed. One of `ProductionA` (default), `Test`, or `ManagedFileTransfer`. |

## Response

Returns the created ECGrid ID record in the same shape as `get-ecgrid-id-by-id`.

```json
{
  "ecgridId": 240481,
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
| `ecgridId` | integer | New internal numeric ECGrid ID key |
| `networkId` | integer | Network the ID belongs to |
| `networkName` | string | Network display name |
| `mailboxId` | integer | Mailbox the ID was added to |
| `mailboxName` | string | Mailbox display name |
| `qualifier` | string | X12 ISA qualifier (may be empty) |
| `id` | string | Wire-level EDI identifier value |
| `description` | string | Human-readable label |
| `dataEmail` | string | Optional data-email address associated with the ID |
| `mailboxDefault` | boolean | `true` if this is the mailbox's default ID |
| `status` | string | Lifecycle status (see [Status enum](../../../../appendix/enums.md)) |
| `useType` | string | Use type (see [UseType enum](../../../../appendix/enums.md)) |
| `routingGroup` | string | Routing group applied to this ID |
