---
title: ReportByDateEx
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ReportByDateEx reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ReportByDateEx

Retrieves a selected report for a date period for a specified Network and Mailbox.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/reports/report-by-date.md).

## Method Signature

```
DataSet ReportByDateEx(string SessionID, int NetworkID, int MailboxID,
    short Report, dateTime StartDate, dateTime EndDate)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkUser or higher authority |
| `NetworkID` | int | Yes | Network identifier to scope the report |
| `MailboxID` | int | Yes | Mailbox identifier to scope the report |
| `Report` | short | Yes | Numeric report type selector — see [ReportType](#enums) |
| `StartDate` | dateTime | Yes | Beginning of the reporting period (inclusive) |
| `EndDate` | dateTime | Yes | End of the reporting period (inclusive) |

## Response

Returns a `DataSet` containing the generated report as an inline XML schema plus the rows of result data. Shape varies by report type.

```xml
<!-- Example response XML -->
<ReportByDateExResult>
  <xsd:schema>...</xsd:schema>
  <diffgr:diffgram>
    <NewDataSet>
      <Report>
        <ReportDate>2026-12-01T00:00:00</ReportDate>
        <Interchanges>1247</Interchanges>
        <Parcels>892</Parcels>
        <Bytes>14823940</Bytes>
      </Report>
    </NewDataSet>
  </diffgr:diffgram>
</ReportByDateExResult>
```

> 📝 **Report Selector:** The `Report` short integer selects which pre-built report to run. Use the same numeric codes available through the ECGrid admin portal. Combine with `StartDate`/`EndDate` to narrow the result window.

## ENUMs

### ReportType

| Value | Description |
|---|---|
| `1` | Daily interchange totals |
| `2` | Daily parcel totals |
| `3` | Trading partner activity |
| `4` | Mailbox utilization |
| `5` | Comm channel breakdown |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Pull the daily interchange totals report for November 2026
var startDate = new DateTime(2026, 11, 1);
var endDate   = new DateTime(2026, 11, 30);

DataSet report = await client.ReportByDateExAsync(
    sessionID,
    networkID: 1,
    mailboxID: 101,
    report:    1,
    startDate: startDate,
    endDate:   endDate);

foreach (DataRow row in report.Tables[0].Rows)
    Console.WriteLine($"{row["ReportDate"]:yyyy-MM-dd}  Interchanges: {row["Interchanges"]}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var start = DatatypeFactory.newInstance().newXMLGregorianCalendar("2026-11-01T00:00:00");
var end   = DatatypeFactory.newInstance().newXMLGregorianCalendar("2026-11-30T23:59:59");

var result = port.reportByDateEx(sessionID, 1, 101, (short) 1, start, end);
System.out.println(result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.ReportByDateExAsync({
  SessionID: sessionId,
  NetworkID: 1,
  MailboxID: 101,
  Report: 1,
  StartDate: '2026-11-01T00:00:00',
  EndDate: '2026-11-30T23:59:59',
});
console.log(result.ReportByDateExResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from datetime import datetime
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.ReportByDateEx(
    SessionID=session_id,
    NetworkID=1,
    MailboxID=101,
    Report=1,
    StartDate=datetime(2026, 11, 1),
    EndDate=datetime(2026, 11, 30, 23, 59, 59),
)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Report By Date](../../rest-api/reports/report-by-date.md) — `GET /v2/reports/by-date` returns the same information as a strongly-typed JSON payload rather than an untyped `DataSet`.
