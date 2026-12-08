---
title: ParcelTest
sidebar_position: 25
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelTest reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelTest

Send a canned test parcel of a specified EDI standard between two ECGrid IDs. Use during onboarding or routing validation to confirm the pipeline from sender to receiver is working end-to-end without needing to generate a real EDI payload.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/send-test-file.md).

## Method Signature

```
long ParcelTest(string SessionID, int ECGridIDFrom, int ECGridIDTo, string DocumentType)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ECGridIDFrom` | int | Yes | Sender ECGrid ID |
| `ECGridIDTo` | int | Yes | Recipient ECGrid ID |
| `DocumentType` | string | Yes | EDI standard for the test payload (see ENUMs) |

## Response

Returns the newly assigned `ParcelID` for the test parcel.

```xml
<!-- Example response XML -->
<ParcelTestResult>9876999</ParcelTestResult>
```

## ENUMs

### DocumentType

Accepted string values:

| Value | Description |
|---|---|
| `X12` | ANSI ASC X12 test envelope |
| `EDIFACT` | UN/EDIFACT test envelope |
| `TRADACOMS` | UK TRADACOMS test envelope |
| `VDA` | VDA test payload |
| `XML` | XML test payload |
| `TXT` | Plain text payload |
| `PDF` | PDF payload |
| `Binary` | Opaque binary payload |
| `PEPPOL` | PEPPOL business document |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — send an X12 test parcel between two known trading IDs
long parcelId = await client.ParcelTestAsync(
    sessionID,
    eCGridIDFrom: 123456,
    eCGridIDTo:   654321,
    documentType: "X12");

Console.WriteLine($"Test parcel submitted: ParcelID={parcelId}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
long parcelId = port.ParcelTest(sessionID, 123456, 654321, "X12");
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelTestAsync({
  SessionID: sessionId,
  ECGridIDFrom: 123456, ECGridIDTo: 654321,
  DocumentType: 'X12',
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
parcel_id = client.service.ParcelTest(
    SessionID=session_id, ECGridIDFrom=123456, ECGridIDTo=654321, DocumentType='X12')
```

</TabItem>
</Tabs>

## REST Equivalent

See [Send Test File](../../rest-api/parcels/send-test-file.md).
