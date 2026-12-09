---
title: list-inbox-parcels
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-07-06: list-inbox-parcels stub - Greg Kolinski
2026-12-09: Rewrite from "Coming Soon" stub to full tool reference — tool is live on v2.4.0 MCP server per tools.json spec - Greg Kolinski
*/}

# list-inbox-parcels

List INBOUND parcels from a mailbox's archive within a date window — historical received files, INCLUDING already-downloaded ones. A parcel is the physical file container carrying EDI interchanges. Use for auditing, reconciliation, or troubleshooting past inbound deliveries.

WHEN-NOT: for parcels still awaiting download use `connectivity_parcel_list-pending-inbox-parcels`; for outbound parcels use `connectivity_parcel_list-outbox-parcels`.

`networkId` (> 0), `mailboxId` (>= 0), and `beginDate` are REQUIRED; supply `endDate` too to filter by date range. Optionally filter by sender/recipient ECGrid ID, page with `pageNo`/`recordsPerPage`, and order with `desc`. Interpret dates with `timeZoneId` OR `utcOffsetMinutes` (never both — VALIDATION_ERROR), else UTC. Returns a paginated `parcels` array plus `pageNumber`/`pageSize`/`count`/`totalRecords`/`totalPages`. An empty array means no matches — a successful outcome, NOT an error. Scoped to the caller's APIKey.

## Tool Name

`connectivity_parcel_list-inbox-parcels`

## Auth Level Required

Any (scoped to caller's APIKey)

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.beginDate` | string (date-time) | Yes | Inclusive start of the archive window, ISO 8601 UTC. Example: `2026-04-01T00:00:00Z`. Interpreted in `timeZoneId` / `utcOffsetMinutes` if supplied, else UTC. Supply `endDate` as well to actually filter by date range. |
| `request.networkId` | integer (nullable) | Yes | ECGrid network ID scoping the query. Must be > 0 (network 0 never occurs). Example: 7. Key must be present; a `null` value is rejected as VALIDATION_ERROR. |
| `request.mailboxId` | integer (nullable) | Yes | ECGrid mailbox ID scoping the query. Must be >= 0 (0 = network root mailbox). Example: 142. Key must be present; a `null` value is rejected as VALIDATION_ERROR. |
| `request.endDate` | string (date-time, nullable) | No | Inclusive end of the archive window, ISO 8601 UTC. Supply together with `beginDate` to filter by date range. Example: `2026-04-30T23:59:59Z`. Default: `null`. |
| `request.timeZoneId` | string (nullable) | No | IANA or Windows time zone ID used to interpret `beginDate`/`endDate` (e.g. `America/New_York`, `UTC`). Max length 64. Mutually exclusive with `utcOffsetMinutes`. Default: `null`. |
| `request.utcOffsetMinutes` | integer (nullable) | No | UTC offset in minutes used to interpret the dates (e.g. -300 for EST). Range -840..840. Mutually exclusive with `timeZoneId`. Default: `null`. |
| `request.ecgridIdFrom` | integer (nullable) | No | Sender ECGrid ID filter. -1 = any sender (default). Example: 6928311. Range -1..2147483647. Default: `null`. |
| `request.ecgridIdTo` | integer (nullable) | No | Recipient ECGrid ID filter. -1 = any recipient (default). Example: 5040122. Range -1..2147483647. Default: `null`. |
| `request.mailbagControlId` | string (nullable) | No | Mailbag control ID filter; empty/omitted = all mailbags. Example: `000000123`. Max length 128. Default: `null`. |
| `request.pageNo` | integer (nullable) | No | 1-based page number. Range 1..32767. Defaults to 1 when `null`. |
| `request.recordsPerPage` | integer (nullable) | No | Records per page, 1..1000. Defaults to 500 when `null`. |
| `request.desc` | boolean | No | When true, return results in descending date order. Default: `false`. |
| `request.compact` | boolean | No | When true, return a compact result set (fewer fields per parcel). Default: `false`. |

## Response

Returns a paginated list of inbound parcels in the mailbox's archive matching the supplied filters.

```json
{
  "parcels": [
    {
      "parcelId": 987654321,
      "parcelDate": "2026-04-15T10:30:00Z",
      "parcelBytes": 4096,
      "fileName": "ACME_850_20260415.edi",
      "mailbagControlId": "MB-20260415-001",
      "direction": "InBox",
      "status": {
        "code": 200,
        "description": "InBoxReady",
        "statusDate": "2026-04-15T10:30:15Z"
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
      "parcelId": 987654322,
      "parcelDate": "2026-04-15T11:05:22Z",
      "parcelBytes": 8192,
      "fileName": "ACME_810_20260415.edi",
      "mailbagControlId": "MB-20260415-002",
      "direction": "InBox",
      "status": {
        "code": 210,
        "description": "InBoxTransferred",
        "statusDate": "2026-04-15T11:06:00Z"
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
| `parcels` | array | List of parcel records matching the query |
| `parcels[].parcelId` | integer (int64) | Unique numeric parcel ID |
| `parcels[].parcelDate` | string | ISO 8601 timestamp when the parcel was received |
| `parcels[].parcelBytes` | integer | Size of the parcel file in bytes |
| `parcels[].fileName` | string | Original file name of the parcel |
| `parcels[].mailbagControlId` | string | Mailbag control ID assigned at submission |
| `parcels[].direction` | string | Parcel direction (`InBox` for inbound parcels) |
| `parcels[].status.code` | integer | Numeric status code |
| `parcels[].status.description` | string | Human-readable status description |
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
    "name": "connectivity_parcel_list-inbox-parcels",
    "arguments": {
      "request": {
        "networkId": 7,
        "mailboxId": 142,
        "beginDate": "2026-04-01T00:00:00Z",
        "endDate": "2026-04-30T23:59:59Z",
        "desc": true,
        "pageNo": 1,
        "recordsPerPage": 100
      }
    }
  }
}
```

## Example Prompts

- `Show me all inbound parcels received in mailbox 142 last month`
- `List the inbound archive for network 7, mailbox 142 between April 1 and April 30`
- `Find every parcel we received from ECGrid ID 6928311 in the last 30 days`

## See Also

- [get-parcel-by-id](./get-parcel-by-id.md) — look up a single parcel's full detail
- [list-pending-inbox-parcels](./list-pending-inbox-parcels.md) — list parcels awaiting download
- [list-outbox-parcels](./list-outbox-parcels.md) — list outbound parcels by date range
