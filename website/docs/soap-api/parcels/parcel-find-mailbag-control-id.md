---
title: ParcelFindMailbagControlID
sidebar_position: 16
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelFindMailbagControlID reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelFindMailbagControlID

Locate parcels sent from a specific mailbox by their mailbag control identifier (X12.56 MailbagID or AS2-MessageID). Use for reconciliation when a trading partner references a parcel by its envelope control number rather than the internal `ParcelID`.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/find-mailbag-control-id.md).

## Method Signature

```
ArrayOfParcelIDInfo ParcelFindMailbagControlID(string SessionID,
    int NetworkID, int MailboxID, string MailbagControlID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `NetworkID` | int | Yes | Network ID of the sending mailbox; use `0` for the session default |
| `MailboxID` | int | Yes | Mailbox ID of the sender; use `0` for the session default |
| `MailbagControlID` | string | Yes | X12.56 MailbagID or AS2-MessageID to match |

## Response Object — ArrayOfParcelIDInfo

Returns an array of `ParcelIDInfo` objects. See [`ParcelInBox`](./parcel-inbox.md) for the full field list.

```xml
<!-- Example response XML -->
<ArrayOfParcelIDInfo>
  <ParcelIDInfo>
    <ParcelID>9876543</ParcelID>
    <FileName>invoice_20261208.edi</FileName>
    <Status>as2Sent</Status>
  </ParcelIDInfo>
</ArrayOfParcelIDInfo>
```

## Variants

### ParcelFindMailbagControlIDTo

Locates parcels **received by** a specific mailbox within a date range, rather than sent from it. Use when the search target is the receiving side of a known mailbag identifier.

```
ArrayOfParcelIDInfo ParcelFindMailbagControlIDTo(string SessionID,
    int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate, string MailbagControlID)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `BeginDate` | datetime | Start of the search date range (UTC) |
| `EndDate` | datetime | End of the search date range (UTC) |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — look up a parcel by its AS2 Message-ID
var hits = await client.ParcelFindMailbagControlIDAsync(
    sessionID,
    networkID:        0,
    mailboxID:        0,
    mailbagControlID: "<msg-20261208-0001@sender.example.com>");

foreach (var p in hits)
    Console.WriteLine($"ParcelID={p.ParcelID} Status={p.Status}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
var hits = port.ParcelFindMailbagControlID(sessionID, 0, 0, "<msg-20261208-0001>");
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelFindMailbagControlIDAsync({
  SessionID: sessionId,
  NetworkID: 0,
  MailboxID: 0,
  MailbagControlID: '<msg-20261208-0001>',
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
hits = client.service.ParcelFindMailbagControlID(
    SessionID=session_id, NetworkID=0, MailboxID=0,
    MailbagControlID='<msg-20261208-0001>')
```

</TabItem>
</Tabs>

## REST Equivalent

See [Find Mailbag Control ID](../../rest-api/parcels/find-mailbag-control-id.md).
