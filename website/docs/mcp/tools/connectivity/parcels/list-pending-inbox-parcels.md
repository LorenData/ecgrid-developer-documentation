---
title: list-pending-inbox-parcels
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-07-06: list-pending-inbox-parcels stub - Greg Kolinski
2026-12-09: Rewrite from "Coming Soon" stub to full tool reference — tool is live on v2.4.0 MCP server per tools.json spec - Greg Kolinski
*/}

# list-pending-inbox-parcels

List parcels currently PENDING in a mailbox inbox — inbound files that have arrived but are NOT yet downloaded/picked up. A parcel is the physical file container carrying EDI interchanges. Use to answer "what is waiting to be picked up?" / "is anything stuck in the inbox?".

WHEN-NOT: for the historical inbound archive (including already-downloaded parcels) use `connectivity_parcel_list-inbox-parcels`; for outbound parcels use `connectivity_parcel_list-outbox-parcels`.

`networkId` (> 0) and `mailboxId` (>= 0) are REQUIRED to scope to one mailbox; optionally add `ecgridIdFrom` + `ecgridIdTo` + `status` for a compact filtered result. Returns a paginated `parcels` array (parcelId, direction, status, fileName, mailbagControlId, parcelBytes, from/to network+mailbox) plus `pageNumber`/`pageSize`/`count`/`totalRecords`/`totalPages`. An empty array means nothing is pending — a successful outcome, NOT an error. Results are scoped to the caller's APIKey.

## Tool Name

`connectivity_parcel_list-pending-inbox-parcels`

## Auth Level Required

Any (scoped to caller's APIKey)

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.networkId` | integer (nullable) | Yes | ECGrid network ID scoping the query. Must be > 0 (network 0 never occurs). Example: 7. Find the network/mailbox pair from a prior parcel record or `connectivity_mailbox_get-mailbox-by-id`. Key must be present; a `null` value is rejected as VALIDATION_ERROR. |
| `request.mailboxId` | integer (nullable) | Yes | ECGrid mailbox ID scoping the query. Must be >= 0 (0 = network root mailbox). Example: 142. Key must be present; a `null` value is rejected as VALIDATION_ERROR. |
| `request.ecgridIdFrom` | integer (nullable) | No | Sender ECGrid ID filter. -1 = any sender — also the default when omitted. A specific value narrows results to that sender. Example: 6928311. Range -1..2147483647. Default: `null`. |
| `request.ecgridIdTo` | integer (nullable) | No | Recipient ECGrid ID filter. -1 = any recipient — also the default when omitted. Example: 5040122. Range -1..2147483647. Default: `null`. |
| `request.status` | string (nullable) | No | Parcel status filter — a ParcelStatus enum name (e.g. `inBoxReady`, `ftpReceived`, `as2Receive`). When provided, the compact (ExShort) result variant is used. An unrecognised value is rejected by the backend as BACKEND_ERROR. Max length 64. Default: `null`. |

## Response

Returns a paginated list of parcels currently pending in the mailbox inbox.

```json
{
  "parcels": [
    {
      "parcelId": 987656001,
      "parcelDate": "2026-07-06T08:15:00Z",
      "parcelBytes": 2048,
      "fileName": "SUPPLIER_850_20260706.edi",
      "mailbagControlId": "MB-20260706-001",
      "direction": "InBox",
      "status": {
        "code": 200,
        "description": "InBoxReady",
        "statusDate": "2026-07-06T08:15:10Z"
      },
      "from": {
        "networkId": 12,
        "networkName": "Partner Network",
        "mailboxId": 331,
        "mailboxName": "supplier-prod@partner.com"
      },
      "to": {
        "networkId": 7,
        "networkName": "ECGrid Production",
        "mailboxId": 142,
        "mailboxName": "acme-prod@example.com"
      }
    },
    {
      "parcelId": 987656002,
      "parcelDate": "2026-07-06T09:00:42Z",
      "parcelBytes": 6144,
      "fileName": "SUPPLIER_856_20260706.edi",
      "mailbagControlId": "MB-20260706-002",
      "direction": "InBox",
      "status": {
        "code": 205,
        "description": "as2Receive",
        "statusDate": "2026-07-06T09:00:55Z"
      },
      "from": {
        "networkId": 12,
        "networkName": "Partner Network",
        "mailboxId": 331,
        "mailboxName": "supplier-prod@partner.com"
      },
      "to": {
        "networkId": 7,
        "networkName": "ECGrid Production",
        "mailboxId": 142,
        "mailboxName": "acme-prod@example.com"
      }
    }
  ],
  "pageNumber": 1,
  "pageSize": 500,
  "count": 2,
  "totalRecords": 2,
  "totalPages": 1
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `parcels` | array | List of pending inbound parcel records |
| `parcels[].parcelId` | integer (int64) | Unique numeric parcel ID |
| `parcels[].parcelDate` | string | ISO 8601 timestamp when the parcel was received |
| `parcels[].parcelBytes` | integer | Size of the parcel file in bytes |
| `parcels[].fileName` | string | Original file name of the parcel |
| `parcels[].mailbagControlId` | string | Mailbag control ID assigned at submission |
| `parcels[].direction` | string | Parcel direction (`InBox` for inbound parcels) |
| `parcels[].status.code` | integer | Numeric status code |
| `parcels[].status.description` | string | Human-readable status description (ParcelStatus enum name) |
| `parcels[].status.statusDate` | string | ISO 8601 timestamp of the most recent status change |
| `parcels[].from.networkId` | integer | Network ID of the sending party |
| `parcels[].from.networkName` | string | Network name of the sending party |
| `parcels[].from.mailboxId` | integer | Mailbox ID of the sending party |
| `parcels[].from.mailboxName` | string | Mailbox name of the sending party |
| `parcels[].to.networkId` | integer | Network ID of the receiving party |
| `parcels[].to.networkName` | string | Network name of the receiving party |
| `parcels[].to.mailboxId` | integer | Mailbox ID of the receiving party |
| `parcels[].to.mailboxName` | string | Mailbox name of the receiving party |
| `pageNumber` | integer | 1-based page number of the returned page |
| `pageSize` | integer | Records-per-page used for this response |
| `count` | integer | Number of records on this page |
| `totalRecords` | integer | Total matching records across all pages |
| `totalPages` | integer | Total number of pages at the current page size |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "connectivity_parcel_list-pending-inbox-parcels",
    "arguments": {
      "request": {
        "networkId": 7,
        "mailboxId": 142
      }
    }
  }
}
```

## Example Prompts

- `What's waiting to be downloaded in mailbox 142?`
- `Is anything stuck in the inbox for network 7, mailbox 142?`
- `Show pending inbound parcels from ECGrid ID 6928311 with status inBoxReady`

## See Also

- [get-parcel-by-id](./get-parcel-by-id.md) — look up a single parcel's full detail
- [list-inbox-parcels](./list-inbox-parcels.md) — list inbound parcels by date range (archive)
- [list-outbox-parcels](./list-outbox-parcels.md) — list outbound parcels by date range
