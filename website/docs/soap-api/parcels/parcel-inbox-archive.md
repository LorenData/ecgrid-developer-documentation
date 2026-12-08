---
title: ParcelInBoxArchive
sidebar_position: 17
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelInBoxArchive reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelInBoxArchive

List archived inbound parcels for the session's network/mailbox within a date range. Use to retrieve older delivered parcels that are no longer in the live inbox queue.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/inbox-list.md).

## Method Signature

```
ParcelIDInfoCollection ParcelInBoxArchive(string SessionID,
    datetime BeginDate, datetime EndDate,
    int ECGridIDFrom, int ECGridIDTo, string MailbagControlID,
    short PageNo, short RecordsPerPage)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `BeginDate` | datetime | Yes | Start of the archive date range (UTC) |
| `EndDate` | datetime | Yes | End of the archive date range (UTC) |
| `ECGridIDFrom` | int | No | Filter by sender ECGrid ID; `0` for all |
| `ECGridIDTo` | int | No | Filter by recipient ECGrid ID; `0` for all |
| `MailbagControlID` | string | No | Filter by mailbag control identifier; empty string for all |
| `PageNo` | short | Yes | 1-based page number |
| `RecordsPerPage` | short | Yes | Records per page (max 500) |

## Response Object — ParcelIDInfoCollection

| Field | Type | Description |
|---|---|---|
| `PageSize` | short | Records per page echoed from the request |
| `PageNumber` | short | Current page number |
| `Count` | int | Record count on this page |
| `TotalRecords` | int | Total matching records across all pages |
| `TotalPages` | short | Total number of pages |
| `ParcelIDInfoList` | ParcelIDInfo[] | Array of parcel records |

See [`ParcelInBox`](./parcel-inbox.md) for the `ParcelIDInfo` field list.

```xml
<!-- Example response XML -->
<ParcelInBoxArchiveResult>
  <PageSize>100</PageSize>
  <PageNumber>1</PageNumber>
  <Count>42</Count>
  <TotalRecords>42</TotalRecords>
  <TotalPages>1</TotalPages>
  <ParcelIDInfoList>
    <ParcelIDInfo>
      <ParcelID>9876543</ParcelID>
      <FileName>invoice_20261108.edi</FileName>
      <Status>InBoxTransferred</Status>
    </ParcelIDInfo>
  </ParcelIDInfoList>
</ParcelInBoxArchiveResult>
```

## Variants

### ParcelInBoxArchiveEx

Extends `ParcelInBoxArchive` with explicit `NetworkID` and `MailboxID` parameters, allowing the caller to query a mailbox other than the session default.

```
ParcelInBoxArchiveExResult ParcelInBoxArchiveEx(string SessionID,
    int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate,
    int ECGridIDFrom, int ECGridIDTo, string MailbagControlID,
    short PageNo, short RecordsPerPage)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Target network ID |
| `MailboxID` | int | Target mailbox ID |

### ParcelInBoxArchiveDescEx

Same parameter set as `ParcelInBoxArchiveEx`, but returns records in descending order by date (newest first) rather than ascending.

```
ParcelInBoxArchiveDescExResult ParcelInBoxArchiveDescEx(string SessionID,
    int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate,
    int ECGridIDFrom, int ECGridIDTo, string MailbagControlID,
    short PageNo, short RecordsPerPage)
```

### ParcelInBoxArchiveExShort

Same parameter set as `ParcelInBoxArchiveEx`, but returns a reduced `ParcelIDInfo` shape (short form) containing only key identification fields. Use when the full detail set is not needed and transfer size matters.

```
ParcelInBoxArchiveExShortResult ParcelInBoxArchiveExShort(string SessionID,
    int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate,
    int ECGridIDFrom, int ECGridIDTo, string MailbagControlID,
    short PageNo, short RecordsPerPage)
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — retrieve last 30 days of archive
var begin = DateTime.UtcNow.AddDays(-30);
var end   = DateTime.UtcNow;

var page = await client.ParcelInBoxArchiveAsync(
    sessionID,
    beginDate:        begin,
    endDate:          end,
    eCGridIDFrom:     0,
    eCGridIDTo:       0,
    mailbagControlID: string.Empty,
    pageNo:           1,
    recordsPerPage:   100);

Console.WriteLine($"Found {page.TotalRecords} archived parcels.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
var page = port.ParcelInBoxArchive(sessionID, begin, end, 0, 0, "", (short)1, (short)100);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelInBoxArchiveAsync({
  SessionID: sessionId,
  BeginDate: begin, EndDate: end,
  ECGridIDFrom: 0, ECGridIDTo: 0, MailbagControlID: '',
  PageNo: 1, RecordsPerPage: 100,
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
page = client.service.ParcelInBoxArchive(
    SessionID=session_id, BeginDate=begin, EndDate=end,
    ECGridIDFrom=0, ECGridIDTo=0, MailbagControlID='',
    PageNo=1, RecordsPerPage=100)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Parcel Inbox List](../../rest-api/parcels/inbox-list.md). The REST endpoint uses query parameters to switch between the live inbox and the archive.
