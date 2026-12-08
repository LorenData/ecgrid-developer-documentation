---
title: ReportTrafficStatsPublic
sidebar_position: 12
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ReportTrafficStatsPublic reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ReportTrafficStatsPublic

Returns a statistical system-wide traffic report covering the last 72 hours.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/reports/traffic-stats.md).

## Method Signature

```
DataSet ReportTrafficStatsPublic(string SessionID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` — any authenticated user (General or higher) may call this operation |

## Response

Returns a `DataSet` containing aggregated interchange counts, byte volumes, and parcel totals grouped by hour across the entire ECGrid network. Values are anonymized aggregates — no mailbox or trading partner identifiers are included.

```xml
<!-- Example response XML -->
<ReportTrafficStatsPublicResult>
  <xsd:schema>...</xsd:schema>
  <diffgr:diffgram>
    <NewDataSet>
      <TrafficStat>
        <Hour>2026-12-07T13:00:00</Hour>
        <Interchanges>4821</Interchanges>
        <Parcels>3104</Parcels>
        <Bytes>82419440</Bytes>
      </TrafficStat>
    </NewDataSet>
  </diffgr:diffgram>
</ReportTrafficStatsPublicResult>
```

> 📝 **Public Aggregate:** This is a public operational-health report, not a per-tenant report. It is safe to expose on dashboards and status pages. For per-mailbox statistics use [`ReportMailboxInterchangeStats`](./report-mailbox-interchange-stats.md) or [`ReportByDateEx`](./report-by-date.md) instead.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Pull the last 72h of network-wide traffic for a status dashboard
DataSet traffic = await client.ReportTrafficStatsPublicAsync(sessionID);

foreach (DataRow row in traffic.Tables[0].Rows)
{
    Console.WriteLine(
        $"{row["Hour"]:yyyy-MM-dd HH:mm}  " +
        $"Int: {row["Interchanges"],6}  " +
        $"Parcels: {row["Parcels"],6}  " +
        $"Bytes: {row["Bytes"]}");
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var traffic = port.reportTrafficStatsPublic(sessionID);
System.out.println(traffic);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.ReportTrafficStatsPublicAsync({
  SessionID: sessionId,
});
console.log(result.ReportTrafficStatsPublicResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.ReportTrafficStatsPublic(SessionID=session_id)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Traffic Stats](../../rest-api/reports/traffic-stats.md) — `GET /v2/reports/traffic-stats` returns the same 72-hour window as JSON.
