---
title: ParcelDownloadConfirmPendingAck
sidebar_position: 12
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelDownloadConfirmPendingAck reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelDownloadConfirmPendingAck

Confirm the download of a parcel that carries a pending acknowledgment (such as an AS2 MDN or an X12 997/CONTRL), removing it from the inbox and recording the specified downstream status in one call.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/confirm-download.md).

## Method Signature

```
bool ParcelDownloadConfirmPendingAck(string SessionID, long ParcelID, ParcelStatus Status)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel being confirmed |
| `Status` | ParcelStatus | Yes | Status to record for the parcel after confirmation (see ENUMs) |

## Response

Returns `true` if the confirmation was recorded and the parcel removed from the inbox, `false` otherwise.

```xml
<!-- Example response XML -->
<ParcelDownloadConfirmPendingAckResult>true</ParcelDownloadConfirmPendingAckResult>
```

## ENUMs

### ParcelStatus

Common values used with this method:

| Value | Description |
|---|---|
| `InBoxTransferred` | Parcel was downloaded and should be marked delivered |
| `as2MDNSent` | AS2 MDN has been sent to the sender |
| `as2MDNConfirmed` | AS2 MDN has been confirmed by the sender |

See [Appendix — ENUMs](../../appendix/enums.md) for the complete `ParcelStatus` value list.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
bool ok = await client.ParcelDownloadConfirmPendingAckAsync(
    sessionID,
    parcelID: 9876543,
    status:   ParcelStatus.InBoxTransferred);
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
boolean ok = port.ParcelDownloadConfirmPendingAck(
    sessionID, 9876543L, ParcelStatus.IN_BOX_TRANSFERRED);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelDownloadConfirmPendingAckAsync({
  SessionID: sessionId,
  ParcelID: 9876543,
  Status: 'InBoxTransferred',
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
result = client.service.ParcelDownloadConfirmPendingAck(
    SessionID=session_id, ParcelID=9876543, Status='InBoxTransferred')
```

</TabItem>
</Tabs>

## REST Equivalent

See [Confirm Download](../../rest-api/parcels/confirm-download.md).
