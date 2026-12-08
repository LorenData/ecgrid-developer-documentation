---
title: InterchangeInBoxArchive
sidebar_position: 11
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP InterchangeInBoxArchive reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterchangeInBoxArchive

Retrieve a paginated list of archived inbound interchanges for the session's mailbox, with optional filtering by date range, trading partner, and interchange control ID.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/interchanges/inbox-list.md).

## Method Signature

```
InterchangeIDInfoCollection InterchangeInBoxArchive(
    string SessionID,
    dateTime BeginDate,
    dateTime EndDate,
    int ECGridIDFrom,
    int ECGridIDTo,
    string InterchangeControlID,
    short PageNo,
    short RecordsPerPage)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxUser authority or higher |
| `BeginDate` | dateTime | Yes | Start of the date range to search |
| `EndDate` | dateTime | Yes | End of the date range to search |
| `ECGridIDFrom` | int | No | Filter by sender ECGrid ID; pass `0` to omit |
| `ECGridIDTo` | int | No | Filter by recipient ECGrid ID; pass `0` to omit |
| `InterchangeControlID` | string | No | Exact ISA13 control number to match; pass empty string to omit |
| `PageNo` | short | Yes | 1-based page number |
| `RecordsPerPage` | short | Yes | Page size (recommended: 50–200) |

## Response Object — InterchangeIDInfoCollection

| Field | Type | Description |
|---|---|---|
| `PageSize` | short | Records per page |
| `PageNumber` | short | Current page number |
| `Count` | int | Number of records returned on this page |
| `TotalRecords` | int | Total matching records across all pages |
| `TotalPages` | short | Total number of pages |
| `InterchangeIDInfoList` | InterchangeIDInfo[] | Array of interchange records for the page |

```xml
<!-- Example response XML -->
<InterchangeInBoxArchiveResult>
  <PageSize>50</PageSize>
  <PageNumber>1</PageNumber>
  <Count>50</Count>
  <TotalRecords>317</TotalRecords>
  <TotalPages>7</TotalPages>
  <InterchangeIDInfoList>
    <InterchangeIDInfo>
      <InterchangeID>987654321</InterchangeID>
      <InterchangeProcessDate>2026-12-07T14:22:00Z</InterchangeProcessDate>
      <Standard>X12</Standard>
      <InterchangeControlID>000000123</InterchangeControlID>
    </InterchangeIDInfo>
  </InterchangeIDInfoList>
</InterchangeInBoxArchiveResult>
```

## Variants

### InterchangeInBoxArchiveEx

Retrieves archived inbound interchanges for an explicit network and mailbox context rather than the session default. Use when a session has access to multiple mailboxes.

```
InterchangeIDInfoCollection InterchangeInBoxArchiveEx(
    string SessionID, int NetworkID, int MailboxID,
    dateTime BeginDate, dateTime EndDate,
    int ECGridIDFrom, int ECGridIDTo,
    string InterchangeControlID,
    short PageNo, short RecordsPerPage)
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

var result = await client.InterchangeInBoxArchiveAsync(
    sessionID,
    beginDate: DateTime.UtcNow.AddDays(-30),
    endDate:   DateTime.UtcNow,
    ecgridIDFrom: 0,       // 0 = any sender
    ecgridIDTo:   0,       // 0 = any recipient
    interchangeControlID: "",
    pageNo: 1,
    recordsPerPage: 50);

Console.WriteLine($"Page {result.PageNumber}/{result.TotalPages} — {result.Count} of {result.TotalRecords} records");
foreach (var ix in result.InterchangeIDInfoList)
    Console.WriteLine($"  {ix.InterchangeID}  {ix.InterchangeProcessDate:u}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var result = port.InterchangeInBoxArchive(
    sessionID, beginDate, endDate, 0, 0, "", (short)1, (short)50);
System.out.println("Total: " + result.getTotalRecords());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterchangeInBoxArchiveAsync({
  SessionID: sessionId,
  BeginDate: beginDate,
  EndDate: endDate,
  ECGridIDFrom: 0,
  ECGridIDTo: 0,
  InterchangeControlID: '',
  PageNo: 1,
  RecordsPerPage: 50,
});
console.log(result.InterchangeInBoxArchiveResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.InterchangeInBoxArchive(
    SessionID=session_id,
    BeginDate=begin_date,
    EndDate=end_date,
    ECGridIDFrom=0,
    ECGridIDTo=0,
    InterchangeControlID='',
    PageNo=1,
    RecordsPerPage=50,
)
print('Total:', result.TotalRecords)
```

</TabItem>
</Tabs>

## REST Equivalent

See [List Inbox Interchanges](../../rest-api/interchanges/inbox-list.md).
