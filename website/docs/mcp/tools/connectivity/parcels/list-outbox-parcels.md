---
title: list-outbox-parcels
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-07-06: list-outbox-parcels stub - Greg Kolinski
2026-12-09: Rewrite from "Coming Soon" stub to full tool reference — tool is live on v2.4.0 MCP server per tools.json spec - Greg Kolinski
*/}

# list-outbox-parcels

List OUTBOUND parcels sent FROM a mailbox to trading partners. A parcel is the physical file container carrying EDI interchanges. Use for auditing sent EDI, verifying delivery, or investigating transmission failures.

This tool spans three views, selected by whether you supply the sender/recipient ECGrid ID pair:

1. **Archive view** — supply BOTH `ecgridIdFrom` + `ecgridIdTo` to query the sent-parcel ARCHIVE (date-filtered, paginated) for that trading pair. Pass -1 for either to mean "any" (whole-mailbox archive).
2. **Error view** — leave BOTH `ecgridIdFrom` and `ecgridIdTo` unset (null), with `beginDate`/`endDate` → failed deliveries in the window.
3. **In-Process view** — leave BOTH unset AND omit `endDate` → parcels currently transmitting.

WHEN-NOT: for inbound parcels use `connectivity_parcel_list-inbox-parcels` / `connectivity_parcel_list-pending-inbox-parcels`.

`networkId` (> 0), `mailboxId` (>= 0), and `beginDate` are REQUIRED. Interpret dates with `timeZoneId` OR `utcOffsetMinutes` (never both — VALIDATION_ERROR), else UTC. Page with `pageNo`/`recordsPerPage`; order with `desc`. Returns a paginated `parcels` array plus `pageNumber`/`pageSize`/`count`/`totalRecords`/`totalPages`. An empty array means no matches — a successful outcome, NOT an error. Scoped to the caller's APIKey.

## Tool Name

`connectivity_parcel_list-outbox-parcels`

## Auth Level Required

Any (scoped to caller's APIKey)

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.beginDate` | string (date-time) | Yes | Inclusive start of the window, ISO 8601 UTC. Example: `2026-04-01T00:00:00Z`. Interpreted in `timeZoneId` / `utcOffsetMinutes` if supplied, else UTC. |
| `request.networkId` | integer (nullable) | Yes | ECGrid network ID scoping the query. Must be > 0 (network 0 never occurs). Example: 7. Key must be present; a `null` value is rejected as VALIDATION_ERROR. |
| `request.mailboxId` | integer (nullable) | Yes | ECGrid mailbox ID scoping the query. Must be >= 0 (0 = network root mailbox). Example: 142. Key must be present; a `null` value is rejected as VALIDATION_ERROR. |
| `request.endDate` | string (date-time, nullable) | No | Inclusive end of the window, ISO 8601 UTC. Example: `2026-04-30T23:59:59Z`. Drives the Archive/Error variants; omit (with the ecgrid pair also absent) to reach the In-Process view. Default: `null`. |
| `request.timeZoneId` | string (nullable) | No | IANA or Windows time zone ID used to interpret the dates (e.g. `America/New_York`). Max length 64. Mutually exclusive with `utcOffsetMinutes`. Default: `null`. |
| `request.utcOffsetMinutes` | integer (nullable) | No | UTC offset in minutes used to interpret the dates (e.g. -300 for EST). Range -840..840. Mutually exclusive with `timeZoneId`. Default: `null`. |
| `request.ecgridIdFrom` | integer (nullable) | No | Sender ECGrid ID. **ROUTE KEY:** supply BOTH this and `ecgridIdTo` to query the sent-parcel ARCHIVE; leave BOTH unset (null) to query the Error / In-Process views instead. Pass -1 for "any sender" to get the whole mailbox's archive (still the Archive route). Example: 6928311. Default: `null`. |
| `request.ecgridIdTo` | integer (nullable) | No | Recipient ECGrid ID. **ROUTE KEY:** supply BOTH this and `ecgridIdFrom` for the sent-parcel ARCHIVE; leave BOTH unset (null) for Error / In-Process. Pass -1 for "any recipient". Example: 5040122. Default: `null`. |
| `request.mailbagControlId` | string (nullable) | No | Mailbag control ID filter (archive path); empty/omitted = all. Example: `000000123`. Max length 128. Default: `null`. |
| `request.pageNo` | integer (nullable) | No | 1-based page number. Range 1..32767. Defaults to 1 when `null`. |
| `request.recordsPerPage` | integer (nullable) | No | Records per page, 1..1000. Defaults to 500 when `null`. |
| `request.desc` | boolean | No | When true, return results in descending date order (archive path). Default: `false`. |
| `request.compact` | boolean | No | When true, return a compact result set (archive path). Default: `false`. |

## Response

Returns a paginated list of outbound parcels matching the supplied filters. The parcel content reflects the active routing view (Archive, Error, or In-Process).

```json
{
  "parcels": [
    {
      "parcelId": 987655001,
      "parcelDate": "2026-04-16T09:12:00Z",
      "parcelBytes": 3072,
      "fileName": "ACME_855_20260416.edi",
      "mailbagControlId": "MB-OUT-20260416-001",
      "direction": "OutBox",
      "status": {
        "code": 400,
        "description": "OutBoxReady",
        "statusDate": "2026-04-16T09:12:05Z"
      },
      "from": {
        "networkId": 7,
        "networkName": "ECGrid Production",
        "mailboxId": 142,
        "mailboxName": "acme-prod@example.com"
      },
      "to": {
        "networkId": 12,
        "networkName": "Partner Network",
        "mailboxId": 331,
        "mailboxName": "buyer-prod@retailer.com"
      }
    },
    {
      "parcelId": 987655002,
      "parcelDate": "2026-04-16T09:45:17Z",
      "parcelBytes": 5120,
      "fileName": "ACME_856_20260416.edi",
      "mailbagControlId": "MB-OUT-20260416-002",
      "direction": "OutBox",
      "status": {
        "code": 420,
        "description": "as2Sent",
        "statusDate": "2026-04-16T09:45:30Z"
      },
      "from": {
        "networkId": 7,
        "networkName": "ECGrid Production",
        "mailboxId": 142,
        "mailboxName": "acme-prod@example.com"
      },
      "to": {
        "networkId": 12,
        "networkName": "Partner Network",
        "mailboxId": 331,
        "mailboxName": "buyer-prod@retailer.com"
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
| `parcels` | array | List of outbound parcel records matching the query |
| `parcels[].parcelId` | integer (int64) | Unique numeric parcel ID |
| `parcels[].parcelDate` | string | ISO 8601 timestamp when the parcel was submitted |
| `parcels[].parcelBytes` | integer | Size of the parcel file in bytes |
| `parcels[].fileName` | string | Original file name of the parcel |
| `parcels[].mailbagControlId` | string | Mailbag control ID assigned at submission |
| `parcels[].direction` | string | Parcel direction (`OutBox` for outbound parcels) |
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

Archive view — supply both ECGrid IDs to query a trading-pair archive:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "connectivity_parcel_list-outbox-parcels",
    "arguments": {
      "request": {
        "networkId": 7,
        "mailboxId": 142,
        "beginDate": "2026-04-01T00:00:00Z",
        "endDate": "2026-04-30T23:59:59Z",
        "ecgridIdFrom": 6928311,
        "ecgridIdTo": 5040122,
        "desc": true,
        "pageNo": 1,
        "recordsPerPage": 100
      }
    }
  }
}
```

## Example Prompts

- `Show me every outbound parcel mailbox 142 sent to ECGrid ID 5040122 in April`
- `What parcels are currently in-process leaving mailbox 142?`
- `List transmission errors for mailbox 142 in the last 7 days`

## See Also

- [get-parcel-by-id](./get-parcel-by-id.md) — look up a single parcel's full detail
- [list-inbox-parcels](./list-inbox-parcels.md) — list inbound parcels by date range
- [list-pending-inbox-parcels](./list-pending-inbox-parcels.md) — list parcels awaiting download
