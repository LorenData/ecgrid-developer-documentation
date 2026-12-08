---
title: InterchangeOutBoxBlocked
sidebar_position: 16
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP InterchangeOutBoxBlocked reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterchangeOutBoxBlocked

Retrieve outbound interchanges that have been blocked from delivery and require operator triage — typically due to envelope validation failures, partner configuration issues, or policy holds.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [closest REST equivalent](../../rest-api/interchanges/outbox-list.md).

## Method Signature

```
ArrayOfInterchangeIDInfo InterchangeOutBoxBlocked(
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

Returns an array of `InterchangeIDInfo` objects describing blocked outbound interchanges. Each element includes the status code and status message explaining why delivery was halted.

```xml
<!-- Example response XML -->
<InterchangeOutBoxBlockedResult>
  <InterchangeIDInfo>
    <InterchangeID>987700077</InterchangeID>
    <InterchangeProcessDate>2026-12-07T22:11:00Z</InterchangeProcessDate>
    <Standard>X12</Standard>
    <StatusCode>OutBoxBlocked</StatusCode>
    <StatusMessage>Receiver mailbox suspended</StatusMessage>
  </InterchangeIDInfo>
</InterchangeOutBoxBlockedResult>
```

> 📝 **Operator triage view:** This method surfaces outbound interchanges that require operator attention and is not part of normal outbound processing. It requires `NetworkAdmin` authority. Standard mailbox users should use [`InterchangeOutBoxPending`](./interchange-outbox-pending.md) instead.

## Variants

### InterchangeOutBoxBlockedEx

Retrieves blocked outbound interchanges for an explicit network and mailbox context rather than the session default.

```
ArrayOfInterchangeIDInfo InterchangeOutBoxBlockedEx(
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

var blocked = await client.InterchangeOutBoxBlockedAsync(
    sessionID,
    beginDate: DateTime.UtcNow.AddDays(-7),
    endDate:   DateTime.UtcNow,
    ecgridIDFrom: 0,
    ecgridIDTo:   0);

foreach (var ix in blocked)
    Console.WriteLine($"{ix.InterchangeID}  {ix.StatusCode}: {ix.StatusMessage}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var blocked = port.InterchangeOutBoxBlocked(sessionID, beginDate, endDate, 0, 0);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterchangeOutBoxBlockedAsync({
  SessionID: sessionId,
  BeginDate: beginDate,
  EndDate: endDate,
  ECGridIDFrom: 0,
  ECGridIDTo: 0,
});
console.log(result.InterchangeOutBoxBlockedResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.InterchangeOutBoxBlocked(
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

No direct REST equivalent exists for the blocked-interchange triage view. The closest counterpart is [List Outbox Interchanges](../../rest-api/interchanges/outbox-list.md), filtered by status.
