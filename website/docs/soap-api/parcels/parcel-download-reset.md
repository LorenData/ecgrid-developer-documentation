---
title: ParcelDownloadReset
sidebar_position: 14
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelDownloadReset reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelDownloadReset

Reset a parcel's download status and restore it to the inbox. Use when a previous download failed mid-processing and the parcel needs to be re-queued for the receiving system to pull again.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/reset-to-inbox.md).

## Method Signature

```
bool ParcelDownloadReset(string SessionID, long ParcelID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel to restore to the inbox |

## Response

Returns `true` if the parcel was restored to `InBoxReady`, `false` otherwise.

```xml
<!-- Example response XML -->
<ParcelDownloadResetResult>true</ParcelDownloadResetResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
bool ok = await client.ParcelDownloadResetAsync(sessionID, parcelID: 9876543);
Console.WriteLine(ok ? "Parcel returned to InBoxReady." : "Reset failed.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
boolean ok = port.ParcelDownloadReset(sessionID, 9876543L);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelDownloadResetAsync({
  SessionID: sessionId,
  ParcelID: 9876543,
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
result = client.service.ParcelDownloadReset(SessionID=session_id, ParcelID=9876543)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Reset to Inbox](../../rest-api/parcels/reset-to-inbox.md).
