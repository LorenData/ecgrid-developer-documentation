---
title: ParcelOutBoxArchive
sidebar_position: 21
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelOutBoxArchive reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelOutBoxArchive

List archived outbound parcels for the session's network/mailbox within a date range. Use to retrieve older sent parcels that are no longer in the live outbox queue.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/outbox-list.md).

## Method Signature

```
ParcelOutBoxArchiveResult ParcelOutBoxArchive(string SessionID,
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

## Response Object — ParcelOutBoxArchiveResult

| Field | Type | Description |
|---|---|---|
| `PageSize` | short | Records per page |
| `PageNumber` | short | Current page number |
| `Count` | int | Record count on this page |
| `TotalRecords` | int | Total matching records |
| `TotalPages` | short | Total number of pages |
| `ParcelIDInfoList` | ParcelIDInfo[] | Array of parcel records |

See [`ParcelInBox`](./parcel-inbox.md) for the `ParcelIDInfo` field list.

```xml
<!-- Example response XML -->
<ParcelOutBoxArchiveResult>
  <TotalRecords>87</TotalRecords>
  <ParcelIDInfoList>
    <ParcelIDInfo>
      <ParcelID>9876500</ParcelID>
      <Status>as2Sent</Status>
    </ParcelIDInfo>
  </ParcelIDInfoList>
</ParcelOutBoxArchiveResult>
```

## Variants

### ParcelOutBoxArchiveEx

Extends `ParcelOutBoxArchive` with explicit `NetworkID` and `MailboxID` parameters, allowing the caller to query a mailbox other than the session default.

```
ParcelOutBoxArchiveExResult ParcelOutBoxArchiveEx(string SessionID,
    int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate,
    int ECGridIDFrom, int ECGridIDTo, string MailbagControlID,
    short PageNo, short RecordsPerPage)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Target network ID |
| `MailboxID` | int | Target mailbox ID |

### ParcelOutBoxArchiveDescEx

Same parameter set as `ParcelOutBoxArchiveEx`, but returns records in descending order (newest first).

```
ParcelOutBoxArchiveDescExResult ParcelOutBoxArchiveDescEx(string SessionID,
    int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate,
    int ECGridIDFrom, int ECGridIDTo, string MailbagControlID,
    short PageNo, short RecordsPerPage)
```

### ParcelOutBoxArchiveExShort

Same parameter set as `ParcelOutBoxArchiveEx`, but returns a reduced `ParcelIDInfo` shape (short form). Use when the full detail set is not needed.

```
ParcelOutBoxArchiveExShortResult ParcelOutBoxArchiveExShort(string SessionID,
    int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate,
    int ECGridIDFrom, int ECGridIDTo, string MailbagControlID,
    short PageNo, short RecordsPerPage)
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
var begin = DateTime.UtcNow.AddDays(-30);
var end   = DateTime.UtcNow;

var page = await client.ParcelOutBoxArchiveAsync(
    sessionID, begin, end, 0, 0, string.Empty, 1, 100);
Console.WriteLine($"{page.TotalRecords} archived outbound parcels.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
var page = port.ParcelOutBoxArchive(sessionID, begin, end, 0, 0, "", (short)1, (short)100);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelOutBoxArchiveAsync({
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
page = client.service.ParcelOutBoxArchive(
    SessionID=session_id, BeginDate=begin, EndDate=end,
    ECGridIDFrom=0, ECGridIDTo=0, MailbagControlID='',
    PageNo=1, RecordsPerPage=100)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Parcel Outbox List](../../rest-api/parcels/outbox-list.md).
