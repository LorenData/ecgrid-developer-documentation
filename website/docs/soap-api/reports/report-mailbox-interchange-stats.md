---
title: ReportMailboxInterchangeStats
sidebar_position: 11
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ReportMailboxInterchangeStats reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ReportMailboxInterchangeStats

Returns interchange statistics for the mailbox associated with the current session.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/reports/mailbox-interchange-stats.md).

## Method Signature

```
DataSet ReportMailboxInterchangeStats(string SessionID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxUser or higher authority |

## Response

Returns a `DataSet` containing interchange counts, byte totals, and acknowledgment rates for the session's default mailbox over the recent reporting window.

```xml
<!-- Example response XML -->
<ReportMailboxInterchangeStatsResult>
  <xsd:schema>...</xsd:schema>
  <diffgr:diffgram>
    <NewDataSet>
      <Stats>
        <MailboxID>101</MailboxID>
        <InterchangesIn>512</InterchangesIn>
        <InterchangesOut>489</InterchangesOut>
        <BytesIn>8421023</BytesIn>
        <BytesOut>7892445</BytesOut>
        <AckRate>0.98</AckRate>
      </Stats>
    </NewDataSet>
  </diffgr:diffgram>
</ReportMailboxInterchangeStatsResult>
```

> 📝 **Session Mailbox:** The base method reports on whichever mailbox the session is bound to. Use the [ReportMailboxInterchangeStatsEx](#reportmailboxinterchangestatsex) variant to target a specific network and mailbox explicitly.

## Variants

### ReportMailboxInterchangeStatsEx

Returns interchange statistics for an explicit Network and Mailbox rather than the session's default. Use this when the authenticated session has visibility into multiple mailboxes and you need to pick one.

```
DataSet ReportMailboxInterchangeStatsEx(string SessionID, int NetworkID, int MailboxID)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Network identifier to scope the statistics |
| `MailboxID` | int | Mailbox identifier to scope the statistics |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Pull interchange stats for the session's default mailbox
DataSet stats = await client.ReportMailboxInterchangeStatsAsync(sessionID);

var row = stats.Tables[0].Rows[0];
Console.WriteLine($"In:  {row["InterchangesIn"]}  Out: {row["InterchangesOut"]}");
Console.WriteLine($"Ack Rate: {row["AckRate"]:P1}");

// Use the Ex variant to target a specific mailbox
DataSet statsEx = await client.ReportMailboxInterchangeStatsExAsync(
    sessionID,
    networkID: 1,
    mailboxID: 101);
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var stats = port.reportMailboxInterchangeStats(sessionID);
System.out.println(stats);

var statsEx = port.reportMailboxInterchangeStatsEx(sessionID, 1, 101);
System.out.println(statsEx);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [stats] = await client.ReportMailboxInterchangeStatsAsync({
  SessionID: sessionId,
});
console.log(stats.ReportMailboxInterchangeStatsResult);

const [statsEx] = await client.ReportMailboxInterchangeStatsExAsync({
  SessionID: sessionId,
  NetworkID: 1,
  MailboxID: 101,
});
console.log(statsEx.ReportMailboxInterchangeStatsExResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

stats = client.service.ReportMailboxInterchangeStats(SessionID=session_id)
print(stats)

stats_ex = client.service.ReportMailboxInterchangeStatsEx(
    SessionID=session_id,
    NetworkID=1,
    MailboxID=101,
)
print(stats_ex)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Mailbox Interchange Stats](../../rest-api/reports/mailbox-interchange-stats.md) — `GET /v2/reports/mailbox-interchange-stats` returns the same payload as JSON.
