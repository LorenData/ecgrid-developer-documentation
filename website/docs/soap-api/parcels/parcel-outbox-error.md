---
title: ParcelOutBoxError
sidebar_position: 22
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelOutBoxError reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelOutBoxError

List outbound parcels that could not be processed for the session's network/mailbox within a date range. Use for daily operational monitoring of failed deliveries.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/outbox-list.md).

## Method Signature

```
ParcelIDInfoCollection ParcelOutBoxError(string SessionID,
    datetime BeginDate, datetime EndDate)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `BeginDate` | datetime | Yes | Start of the date range (UTC) |
| `EndDate` | datetime | Yes | End of the date range (UTC) |

## Response Object — ParcelIDInfoCollection

| Field | Type | Description |
|---|---|---|
| `PageSize` | short | Records per page |
| `PageNumber` | short | Current page number |
| `Count` | int | Record count on this page |
| `TotalRecords` | int | Total matching records |
| `TotalPages` | short | Total number of pages |
| `ParcelIDInfoList` | ParcelIDInfo[] | Array of errored parcels |

See [`ParcelInBox`](./parcel-inbox.md) for the `ParcelIDInfo` field list.

```xml
<!-- Example response XML -->
<ParcelOutBoxErrorResult>
  <TotalRecords>3</TotalRecords>
  <ParcelIDInfoList>
    <ParcelIDInfo>
      <ParcelID>9876600</ParcelID>
      <Status>outboxDeliveryError</Status>
    </ParcelIDInfo>
  </ParcelIDInfoList>
</ParcelOutBoxErrorResult>
```

## Variants

### ParcelOutBoxErrorEx

Extends `ParcelOutBoxError` with explicit `NetworkID` and `MailboxID` parameters. Use when querying a mailbox other than the session default.

```
ParcelIDInfoCollection ParcelOutBoxErrorEx(string SessionID,
    int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Target network ID |
| `MailboxID` | int | Target mailbox ID |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
var begin = DateTime.UtcNow.Date.AddDays(-1);
var end   = DateTime.UtcNow;

var errors = await client.ParcelOutBoxErrorAsync(sessionID, begin, end);
foreach (var p in errors.ParcelIDInfoList)
    Console.WriteLine($"ParcelID={p.ParcelID}  Status={p.Status}  File={p.FileName}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
var errors = port.ParcelOutBoxError(sessionID, begin, end);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelOutBoxErrorAsync({
  SessionID: sessionId, BeginDate: begin, EndDate: end,
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
errors = client.service.ParcelOutBoxError(
    SessionID=session_id, BeginDate=begin, EndDate=end)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Parcel Outbox List](../../rest-api/parcels/outbox-list.md) — filter by status to isolate errored parcels.
