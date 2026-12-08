---
title: ParcelDownloadCancel
sidebar_position: 11
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelDownloadCancel reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelDownloadCancel

Cancel a pending download of a parcel from the inbox and remove it from the queue. Use when a receiving system has determined the parcel should not be processed and should be discarded rather than redelivered.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/cancel-parcel.md).

## Method Signature

```
bool ParcelDownloadCancel(string SessionID, long ParcelID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel to cancel |

## Response

Returns `true` if the parcel download was cancelled, `false` otherwise.

```xml
<!-- Example response XML -->
<ParcelDownloadCancelResult>true</ParcelDownloadCancelResult>
```

> 📝 **Irreversible:** Cancelling a parcel download removes it from the inbox. Use [`ParcelDownloadReset`](./parcel-download-reset.md) if you need to re-queue a parcel that was already marked transferred.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
bool ok = await client.ParcelDownloadCancelAsync(sessionID, parcelID: 9876543);
Console.WriteLine(ok ? "Cancelled." : "Cancel failed.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
boolean ok = port.ParcelDownloadCancel(sessionID, 9876543L);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelDownloadCancelAsync({
  SessionID: sessionId,
  ParcelID: 9876543,
});
console.log(result.ParcelDownloadCancelResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
result = client.service.ParcelDownloadCancel(SessionID=session_id, ParcelID=9876543)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Cancel Parcel](../../rest-api/parcels/cancel-parcel.md).
