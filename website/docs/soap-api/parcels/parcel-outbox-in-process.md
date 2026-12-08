---
title: ParcelOutBoxInProcess
sidebar_position: 23
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelOutBoxInProcess reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelOutBoxInProcess

List outbound parcels currently in process for the session's network/mailbox. Use to monitor the active delivery queue — parcels that have been uploaded but not yet acknowledged by the destination.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/outbox-list.md).

## Method Signature

```
ParcelOutBoxInProcessResult ParcelOutBoxInProcess(string SessionID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |

## Response Object — ParcelOutBoxInProcessResult

| Field | Type | Description |
|---|---|---|
| `PageSize` | short | Records per page |
| `PageNumber` | short | Current page number |
| `Count` | int | Record count on this page |
| `TotalRecords` | int | Total matching records |
| `TotalPages` | short | Total number of pages |
| `ParcelIDInfoList` | ParcelIDInfo[] | Array of in-process parcels |

See [`ParcelInBox`](./parcel-inbox.md) for the `ParcelIDInfo` field list.

```xml
<!-- Example response XML -->
<ParcelOutBoxInProcessResult>
  <TotalRecords>5</TotalRecords>
  <ParcelIDInfoList>
    <ParcelIDInfo>
      <ParcelID>9876700</ParcelID>
      <Status>as2MDNPending</Status>
    </ParcelIDInfo>
  </ParcelIDInfoList>
</ParcelOutBoxInProcessResult>
```

## Variants

### ParcelOutBoxInProcessEx

Extends `ParcelOutBoxInProcess` with explicit `NetworkID` and `MailboxID` parameters. Use when querying a mailbox other than the session default.

```
ParcelIDInfoCollection ParcelOutBoxInProcessEx(string SessionID,
    int NetworkID, int MailboxID)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Target network ID |
| `MailboxID` | int | Target mailbox ID |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
var pending = await client.ParcelOutBoxInProcessAsync(sessionID);
Console.WriteLine($"{pending.TotalRecords} parcels awaiting delivery confirmation.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
var pending = port.ParcelOutBoxInProcess(sessionID);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelOutBoxInProcessAsync({ SessionID: sessionId });
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
pending = client.service.ParcelOutBoxInProcess(SessionID=session_id)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Parcel Outbox List](../../rest-api/parcels/outbox-list.md).
