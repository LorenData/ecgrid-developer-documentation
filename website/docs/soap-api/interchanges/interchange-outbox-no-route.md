---
title: InterchangeOutBoxNoRoute
sidebar_position: 17
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP InterchangeOutBoxNoRoute reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterchangeOutBoxNoRoute

Retrieve outbound interchanges that could not be routed — the receiver ECGrid ID is unknown, unregistered, or has no active interconnect path. These interchanges require operator intervention to resolve.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [closest REST equivalent](../../rest-api/interchanges/outbox-list.md).

## Method Signature

```
ArrayOfInterchangeIDInfo InterchangeOutBoxNoRoute(
    string SessionID,
    dateTime BeginDate,
    dateTime EndDate,
    int ECGridIDFrom,
    int ECGridIDTo)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin authority or higher |
| `BeginDate` | dateTime | Yes | Start of the date range to search |
| `EndDate` | dateTime | Yes | End of the date range to search |
| `ECGridIDFrom` | int | No | Filter by sender ECGrid ID; pass `0` for any sender |
| `ECGridIDTo` | int | No | Filter by recipient ECGrid ID; pass `0` for any recipient |

## Response Object — ArrayOfInterchangeIDInfo

Returns an array of `InterchangeIDInfo` objects for interchanges that have no routable destination. Each element includes the unresolved receiver qualifier and ID in the trading partner fields.

```xml
<!-- Example response XML -->
<InterchangeOutBoxNoRouteResult>
  <InterchangeIDInfo>
    <InterchangeID>987700099</InterchangeID>
    <InterchangeProcessDate>2026-12-07T17:05:00Z</InterchangeProcessDate>
    <Standard>X12</Standard>
    <StatusCode>OutBoxNoRoute</StatusCode>
    <StatusMessage>No active route for receiver ZZ UNKNOWNTP</StatusMessage>
  </InterchangeIDInfo>
</InterchangeOutBoxNoRouteResult>
```

> 📝 **Operator triage view:** This method surfaces interchanges that cannot be routed and is not part of normal outbound processing. It requires `NetworkAdmin` authority. Resolution typically involves adding a trading partner record, requesting an interconnect, or correcting the sender's envelope.

## Variants

### InterchangeOutBoxNoRouteEx

Retrieves unrouteable outbound interchanges for an explicit network and mailbox context rather than the session default.

```
ArrayOfInterchangeIDInfo InterchangeOutBoxNoRouteEx(
    string SessionID, int NetworkID, int MailboxID,
    dateTime BeginDate, dateTime EndDate,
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
// NetworkAdmin authority required
using var client = new ECGridOSPortTypeClient();

var noRoute = await client.InterchangeOutBoxNoRouteAsync(
    sessionID,
    beginDate: DateTime.UtcNow.AddDays(-7),
    endDate:   DateTime.UtcNow,
    ecgridIDFrom: 0,
    ecgridIDTo:   0);

foreach (var ix in noRoute)
    Console.WriteLine($"{ix.InterchangeID}  {ix.StatusMessage}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var noRoute = port.InterchangeOutBoxNoRoute(sessionID, beginDate, endDate, 0, 0);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterchangeOutBoxNoRouteAsync({
  SessionID: sessionId,
  BeginDate: beginDate,
  EndDate: endDate,
  ECGridIDFrom: 0,
  ECGridIDTo: 0,
});
console.log(result.InterchangeOutBoxNoRouteResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.InterchangeOutBoxNoRoute(
    SessionID=session_id,
    BeginDate=begin_date,
    EndDate=end_date,
    ECGridIDFrom=0,
    ECGridIDTo=0,
)
```

</TabItem>
</Tabs>

## REST Equivalent

No direct REST equivalent exists for the unrouteable-interchange triage view. The closest counterpart is [List Outbox Interchanges](../../rest-api/interchanges/outbox-list.md), filtered by status.
