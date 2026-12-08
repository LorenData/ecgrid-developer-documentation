---
title: ParcelSetMailbagControlID
sidebar_position: 24
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelSetMailbagControlID reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelSetMailbagControlID

Assign a mailbag control identifier (X12.56 MailbagID or AS2-MessageID) to an existing parcel. Use when the identifier is generated or known outside the normal envelope-parsing path and must be attached to the parcel record for later lookup via [`ParcelFindMailbagControlID`](./parcel-find-mailbag-control-id.md).

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/set-mailbag-control-id.md).

## Method Signature

```
bool ParcelSetMailbagControlID(string SessionID, long ParcelID, string MailbagControlID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel |
| `MailbagControlID` | string | Yes | X12.56 MailbagID or AS2-MessageID to assign |

## Response

Returns `true` if the identifier was set, `false` otherwise.

```xml
<!-- Example response XML -->
<ParcelSetMailbagControlIDResult>true</ParcelSetMailbagControlIDResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
bool ok = await client.ParcelSetMailbagControlIDAsync(
    sessionID,
    parcelID:         9876543,
    mailbagControlID: "<msg-20261208-0001@sender.example.com>");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
boolean ok = port.ParcelSetMailbagControlID(sessionID, 9876543L, "<msg-20261208-0001>");
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelSetMailbagControlIDAsync({
  SessionID: sessionId,
  ParcelID: 9876543,
  MailbagControlID: '<msg-20261208-0001>',
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
result = client.service.ParcelSetMailbagControlID(
    SessionID=session_id, ParcelID=9876543, MailbagControlID='<msg-20261208-0001>')
```

</TabItem>
</Tabs>

## REST Equivalent

See [Set Mailbag Control ID](../../rest-api/parcels/set-mailbag-control-id.md).
