---
title: cancel-interchange
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: cancel-interchange tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# cancel-interchange

Cancel an interchange's pending transfer to the network, matching what the web portal does when you cancel an interchange. An interchange is the unit of EDI routing on ECGrid (one X12 ISA…IEA / EDIFACT UNB…UNZ envelope). Cancelling stops delivery of the interchange and cannot be undone — the sender must resend it if delivery is still needed. Only works while the interchange is still queued/pending transfer to the network (status 3000); an interchange that has already been picked up, confirmed, delivered, or errored cannot be cancelled.

Use when the caller asks to cancel / stop / withdraw an interchange. Give `interchangeId` (required, positive; the numeric interchange id from `get-interchange-by-id` / `list-inbox-interchanges` / `list-outbox-interchanges`).

Cancelling can stop a real, in-flight delivery, so it ALWAYS requires the user's own confirmation and you must never supply it on their behalf. Two things can happen when you call it. If the client can ask the user directly, the server returns a request for input instead of a result: the user is asked to agree, the client re-sends this call with their answer, and there is nothing further for you to do — do NOT retry with `confirm:true`, it is ignored on that path. Otherwise the first call (with `confirm` omitted/false) cancels nothing and returns a prompt describing what will be cancelled; present it, and ONLY after the user explicitly confirms call again with `confirm:true`.

On success it returns the cancelled interchange in the same shape as `connectivity_interchange_get-interchange-by-id`. `VALIDATION_ERROR` when `confirm` is not set, when the interchange's current status cannot be cancelled, or on a bad id. `NOT_FOUND` when no interchange matches `interchangeId`. `AUTH_INVALID` when the APIKey is rejected. `BACKEND_ERROR` on 5xx / 429 / 503. `TOOL_TIMEOUT` on wall-clock timeout.

## Tool Name

`connectivity_interchange_cancel-interchange`

## Auth Level Required

APIKey with write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.interchangeId` | integer | Yes | Numeric interchange ID to cancel (positive int64). Returned by `get-interchange-by-id` / `list-inbox-interchanges` / `list-outbox-interchanges` as `interchangeId`. Example: 123456789. |
| `request.confirm` | boolean | No | Explicit confirmation that the interchange should be cancelled. Call first with `confirm` omitted/false to get a preview, then call again with `confirm:true` only after the user explicitly agrees. Default: `false`. |

## Response

Preview call returns a confirmation prompt without cancelling. Confirmed call returns the cancelled interchange in `get-interchange-by-id` shape.

```json
{
  "interchangeId": 123456789,
  "parcelId": 987654321,
  "mailboxId": 142,
  "status": "Cancelled",
  "statusCode": 3900,
  "direction": "OutBox",
  "ediStandard": "X12",
  "senderQualifier": "ZZ",
  "senderId": "7704344400",
  "receiverQualifier": "ZZ",
  "receiverId": "9999999999",
  "controlNumber": "000012345",
  "created": "2026-12-05T18:22:11Z",
  "cancelled": "2026-12-07T14:05:00Z"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `interchangeId` | integer | Numeric interchange ID that was cancelled |
| `parcelId` | integer | Parent parcel carrying this interchange |
| `mailboxId` | integer | Mailbox the interchange belonged to |
| `status` | string | Lifecycle status after cancellation (see [Interchange Status Codes](../../../../appendix/interchange-status-codes.md)) |
| `statusCode` | integer | Numeric status code |
| `direction` | string | `InBox` or `OutBox` (see [Direction enum](../../../../appendix/enums.md)) |
| `ediStandard` | string | Envelope standard (see [EDIStandard enum](../../../../appendix/enums.md)) |
| `senderQualifier` | string | Sender ISA qualifier |
| `senderId` | string | Sender ID value |
| `receiverQualifier` | string | Receiver ISA qualifier |
| `receiverId` | string | Receiver ID value |
| `controlNumber` | string | ISA13 interchange control number |
| `created` | string | ISO 8601 timestamp when the interchange was created |
| `cancelled` | string | ISO 8601 timestamp when cancellation was applied |
| `confirmationPrompt` | string | Warning text to present to the user (preview only) |
