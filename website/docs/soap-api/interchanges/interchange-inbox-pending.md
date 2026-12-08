---
title: InterchangeInBoxPending
sidebar_position: 12
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP InterchangeInBoxPending reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterchangeInBoxPending

Retrieve inbound interchanges currently pending delivery to the session's mailbox — files that have arrived at ECGrid but not yet been retrieved or confirmed.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/interchanges/inbox-list.md).

## Method Signature

```
ArrayOfInterchangeIDInfo InterchangeInBoxPending(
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

Returns an array of `InterchangeIDInfo` objects. Each element contains interchange metadata, trading partner details (`TPFrom`/`TPTo`), parcel information, and status codes for a single pending inbound interchange.

```xml
<!-- Example response XML -->
<InterchangeInBoxPendingResult>
  <InterchangeIDInfo>
    <InterchangeID>987654321</InterchangeID>
    <InterchangeProcessDate>2026-12-08T09:15:00Z</InterchangeProcessDate>
    <Standard>X12</Standard>
    <InterchangeControlID>000000457</InterchangeControlID>
    <StatusCode>InBoxReady</StatusCode>
  </InterchangeIDInfo>
</InterchangeInBoxPendingResult>
```

> 📝 **Polling cadence:** Pending lists are the primary trigger for inbound retrieval. Poll every 1–5 minutes rather than continuously. For event-driven delivery use [callbacks](../callbacks/callback-add.md) instead of polling.

## Variants

### InterchangeInBoxPendingEx

Retrieves pending inbound interchanges for an explicit network and mailbox context rather than the session default. Use when a session has access to multiple mailboxes.

```
ArrayOfInterchangeIDInfo InterchangeInBoxPendingEx(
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

var pending = await client.InterchangeInBoxPendingAsync(
    sessionID,
    ecgridIDFrom: 0,
    ecgridIDTo:   0);

foreach (var ix in pending)
    Console.WriteLine($"{ix.InterchangeID}  {ix.Standard}  {ix.InterchangeControlID}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var pending = port.InterchangeInBoxPending(sessionID, 0, 0);
pending.getInterchangeIDInfo().forEach(ix ->
    System.out.println(ix.getInterchangeID()));
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterchangeInBoxPendingAsync({
  SessionID: sessionId,
  ECGridIDFrom: 0,
  ECGridIDTo: 0,
});
console.log(result.InterchangeInBoxPendingResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.InterchangeInBoxPending(
    SessionID=session_id,
    ECGridIDFrom=0,
    ECGridIDTo=0,
)
for ix in result:
    print(ix.InterchangeID, ix.InterchangeControlID)
```

</TabItem>
</Tabs>

## REST Equivalent

See [List Inbox Interchanges](../../rest-api/interchanges/inbox-list.md).
