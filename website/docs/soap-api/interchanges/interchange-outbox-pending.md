---
title: InterchangeOutBoxPending
sidebar_position: 15
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP InterchangeOutBoxPending reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterchangeOutBoxPending

Retrieve outbound interchanges currently pending delivery from the session's mailbox — files uploaded to ECGrid but not yet delivered to the receiving trading partner.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/interchanges/outbox-list.md).

## Method Signature

```
ArrayOfInterchangeIDInfo InterchangeOutBoxPending(
    string SessionID,
    int ECGridIDFrom,
    int ECGridIDTo)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxUser authority or higher |
| `ECGridIDFrom` | int | No | Filter by sender ECGrid ID; pass `0` for any sender |
| `ECGridIDTo` | int | No | Filter by recipient ECGrid ID; pass `0` for any recipient |

## Response Object — ArrayOfInterchangeIDInfo

Returns an array of `InterchangeIDInfo` objects. Each element contains interchange metadata, trading partner details (`TPFrom`/`TPTo`), parcel information, and current outbound status.

```xml
<!-- Example response XML -->
<InterchangeOutBoxPendingResult>
  <InterchangeIDInfo>
    <InterchangeID>987700042</InterchangeID>
    <InterchangeProcessDate>2026-12-08T07:50:00Z</InterchangeProcessDate>
    <Standard>X12</Standard>
    <InterchangeControlID>000001042</InterchangeControlID>
    <StatusCode>OutBoxReady</StatusCode>
  </InterchangeIDInfo>
</InterchangeOutBoxPendingResult>
```

## Variants

### InterchangeOutBoxPendingEx

Retrieves pending outbound interchanges for an explicit network and mailbox context rather than the session default. Use when a session has access to multiple mailboxes.

```
ArrayOfInterchangeIDInfo InterchangeOutBoxPendingEx(
    string SessionID, int NetworkID, int MailboxID,
    int ECGridIDFrom, int ECGridIDTo)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Network ID to query |
| `MailboxID` | int | Mailbox ID to query within that network |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
using var client = new ECGridOSPortTypeClient();

var pending = await client.InterchangeOutBoxPendingAsync(
    sessionID,
    ecgridIDFrom: 0,
    ecgridIDTo:   0);

foreach (var ix in pending)
    Console.WriteLine($"{ix.InterchangeID}  {ix.StatusCode}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var pending = port.InterchangeOutBoxPending(sessionID, 0, 0);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterchangeOutBoxPendingAsync({
  SessionID: sessionId,
  ECGridIDFrom: 0,
  ECGridIDTo: 0,
});
console.log(result.InterchangeOutBoxPendingResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.InterchangeOutBoxPending(
    SessionID=session_id,
    ECGridIDFrom=0,
    ECGridIDTo=0,
)
```

</TabItem>
</Tabs>

## REST Equivalent

See [List Outbox Interchanges](../../rest-api/interchanges/outbox-list.md).
