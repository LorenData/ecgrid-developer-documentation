---
title: send-test-parcel
---

{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: send-test-parcel tool reference from mcp.ecgrid.io tools.json - Greg Kolinski */}

# send-test-parcel

Send a throwaway test file across the ECGrid network from one ECGrid ID to another, to check that EDI actually flows between them. ECGrid generates the payload — you never supply file content. Matches what the web portal does when an operator sends a test file.

Use when the caller asks to 'send a test', 'send a test file/parcel', or wants to prove a route works — given the two numeric ECGrid IDs and the file format. Give `ecgridIdFrom` (sender), `ecgridIdTo` (receiver), and `fileType` (all required). `fileType` is the envelope standard — `X12`, `EDIFACT`, `TRADACOMS`, `VDA`, `XML`, `TXT`, `PDF`, `Binary` — NOT an EDI transaction set: never pass `850`, `810` and never guess, ask the caller which format they want. The direction is simply the order of the two IDs; swap them to test the other way.

This sends immediately and does NOT wait for delivery: it returns the `parcelId` of the queued test parcel plus an echo of what was sent. To find out whether it actually arrived, call `connectivity_parcel_get-parcel-by-id` with that `parcelId` and read `reachable` / `verdict`.

IMPORTANT when the caller is testing what THEY receive (sending toward their own ECGrid ID): the returned `parcelId` identifies the SENDING-side parcel. The copy delivered into their box is a different parcel with a different id, so this `parcelId` shows the send leg, not what landed. Say so rather than reporting the send leg as proof of receipt. To self-test delivery over your own FTP or AS2 channel using an ECGrid loopback sender, use `connectivity_comm_test-comm` instead. To look up the ECGrid IDs of a trading-partner relationship first, use `connectivity_partner_get-partner-by-id`. A destination ECGrid ID that cannot accept routed traffic (Suspended, Terminated, Pending, Duplicate) is refused with `VALIDATION_ERROR` and NO parcel is sent. Other failures surface as `AUTH_INVALID` / `NOT_FOUND` / `VALIDATION_ERROR` / `BACKEND_ERROR`.

## Tool Name

`connectivity_parcel_send-test-parcel`

## Auth Level Required

APIKey with the appropriate write authority on the target object

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.ecgridIdFrom` | integer | Yes | ECGrid ID the test file is sent FROM (apparent sender). Positive integer (>= 1). Example: 1001. |
| `request.ecgridIdTo` | integer | Yes | ECGrid ID the test file is delivered TO (receiving side whose delivery path is being exercised). Positive integer (>= 1). Example: 2002. Swap `ecgridIdFrom` and `ecgridIdTo` to test the opposite direction. |
| `request.fileType` | string | Yes | Envelope format of the generated test file: `X12`, `EDIFACT`, `TRADACOMS`, `VDA`, `XML`, `TXT`, `PDF`, or `Binary`. No default — ask the caller which format they want. This is the file's envelope standard, NOT an EDI transaction set — do not pass values like `850` or `810`. |

## Response

Returns the queued test parcel's ID plus an echo of what was sent. Does not wait for delivery.

```json
{
  "parcelId": 987654321,
  "ecgridIdFrom": 1001,
  "ecgridIdTo": 2002,
  "fileType": "X12",
  "queued": true
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `parcelId` | integer | Numeric parcel ID of the queued SEND-side parcel. Use with `get-parcel-by-id` to check delivery status. |
| `ecgridIdFrom` | integer | ECGrid ID the test was sent FROM |
| `ecgridIdTo` | integer | ECGrid ID the test was sent TO |
| `fileType` | string | Envelope standard of the generated test file (see [EDIStandard enum](../../../../appendix/enums.md)) |
| `queued` | boolean | `true` once the test parcel has been queued for delivery |
