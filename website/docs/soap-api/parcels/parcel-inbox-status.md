---
title: ParcelInBoxStatus
sidebar_position: 18
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelInBoxStatus reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelInBoxStatus

List current inbound parcels for the session's network/mailbox filtered by a single parcel status value. Lightweight alternative to `ParcelInBox` when all other filters (date, sender/recipient) are not needed.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/inbox-list.md).

## Method Signature

```
ParcelInBoxStatusResult ParcelInBoxStatus(string SessionID, short Status)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `Status` | short | Yes | Numeric `ParcelStatus` filter — see [Appendix — ENUMs](../../appendix/enums.md) |

## Response Object — ParcelInBoxStatusResult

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
<ParcelInBoxStatusResult>
  <TotalRecords>12</TotalRecords>
  <ParcelIDInfoList>
    <ParcelIDInfo>
      <ParcelID>9876543</ParcelID>
      <Status>InBoxReady</Status>
    </ParcelIDInfo>
  </ParcelIDInfoList>
</ParcelInBoxStatusResult>
```

## Variants

### ParcelInBoxStatusEx

Extends `ParcelInBoxStatus` with explicit `NetworkID`/`MailboxID` and sender/recipient ECGrid ID filters. Use when querying a mailbox other than the session default or when narrowing by trading partner.

```
ParcelInBoxStatusExResult ParcelInBoxStatusEx(string SessionID,
    int NetworkID, int MailboxID,
    int ECGridIDFrom, int ECGridIDTo, short Status)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Target network ID |
| `MailboxID` | int | Target mailbox ID |
| `ECGridIDFrom` | int | Filter by sender ECGrid ID; `0` for all |
| `ECGridIDTo` | int | Filter by recipient ECGrid ID; `0` for all |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — list all parcels currently in InBoxReady
var ready = await client.ParcelInBoxStatusAsync(
    sessionID,
    status: (short)ParcelStatus.InBoxReady);

Console.WriteLine($"{ready.TotalRecords} parcels waiting.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
var result = port.ParcelInBoxStatus(sessionID, (short) 1);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelInBoxStatusAsync({
  SessionID: sessionId, Status: 1,
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
result = client.service.ParcelInBoxStatus(SessionID=session_id, Status=1)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Parcel Inbox List](../../rest-api/parcels/inbox-list.md). The REST endpoint accepts a `status` query parameter for the same filter behavior.
