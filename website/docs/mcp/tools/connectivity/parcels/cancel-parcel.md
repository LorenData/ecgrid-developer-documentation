---
title: cancel-parcel
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: cancel-parcel tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# cancel-parcel

Cancel a parcel's pending download, matching what the web portal does when you cancel a parcel. A parcel is the physical file container carrying one or more EDI interchanges through a mailbox. Cancelling stops delivery of the parcel and cannot be undone — the sender must resend it if delivery is still needed. Only works while the parcel is still pending in the recipient's in-box (status M6000); a parcel that has already been delivered, downloaded, or errored cannot be cancelled.

Use when the caller asks to cancel / stop / withdraw a parcel or file. Give `parcelId` (required, positive; the numeric parcel id from `get-parcel-by-id` / `list-inbox-parcels` / `list-outbox-parcels`).

Cancelling can stop a real, in-flight delivery, so it ALWAYS requires the user's own confirmation and you must never supply it on their behalf. Two things can happen when you call it. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to agree, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirm:true`, it is ignored on that path. Otherwise the first call (with `confirm` omitted/false) cancels nothing and returns a prompt describing what will be cancelled; present it, and ONLY after the user explicitly confirms call again with `confirm:true`.

On success it returns the cancelled parcel in the same shape as `connectivity_parcel_get-parcel-by-id`. `VALIDATION_ERROR` when `confirm` is not set, when the parcel's current status cannot be cancelled, or on a bad id. `NOT_FOUND` when no parcel matches `parcelId`. `AUTH_INVALID` when the APIKey is rejected. `BACKEND_ERROR` on 5xx / 429 / 503. `TOOL_TIMEOUT` on wall-clock timeout.

## Tool Name

`connectivity_parcel_cancel-parcel`

## Auth Level Required

APIKey with write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.parcelId` | integer | Yes | Numeric parcel ID to cancel (positive int64). Returned by `get-parcel-by-id` / `list-inbox-parcels` / `list-outbox-parcels` as `parcelId`. Example: 987654321. |
| `request.confirm` | boolean | No | Explicit confirmation that the parcel should be cancelled. Call first with `confirm` omitted/false to get a preview, then call again with `confirm:true` only after the user explicitly agrees. Default: `false`. |

## Response

Preview call returns a confirmation prompt without cancelling. Confirmed call returns the cancelled parcel in `get-parcel-by-id` shape.

```json
{
  "parcelId": 987654321,
  "mailboxId": 142,
  "direction": "InBox",
  "status": "Cancelled",
  "statusCode": 6900,
  "fileName": "850_20261207.edi",
  "fileSize": 4821,
  "senderQualifier": "ZZ",
  "senderId": "7704344400",
  "receiverQualifier": "ZZ",
  "receiverId": "9999999999",
  "created": "2026-12-05T18:22:11Z",
  "cancelled": "2026-12-07T14:05:00Z"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `parcelId` | integer | Numeric parcel ID that was cancelled |
| `mailboxId` | integer | Mailbox the parcel belonged to |
| `direction` | string | `InBox` or `OutBox` (see [Direction enum](../../../../appendix/enums.md)) |
| `status` | string | Lifecycle status after cancellation (see [Parcel Status Codes](../../../../appendix/parcel-status-codes.md)) |
| `statusCode` | integer | Numeric parcel status code |
| `fileName` | string | Original parcel file name |
| `fileSize` | integer | Parcel file size in bytes |
| `senderQualifier` | string | Sender ISA qualifier |
| `senderId` | string | Sender ID value |
| `receiverQualifier` | string | Receiver ISA qualifier |
| `receiverId` | string | Receiver ID value |
| `created` | string | ISO 8601 timestamp when the parcel was created |
| `cancelled` | string | ISO 8601 timestamp when cancellation was applied |
| `confirmationPrompt` | string | Warning text to present to the user (preview only) |
