---
title: ParcelAcknowledgmentNote
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelAcknowledgmentNote reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelAcknowledgmentNote

Add an acknowledgment note to a parcel, associating human-readable context (such as a 997/CONTRL status or a processing note) with the parcel record.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/acknowledgment-note.md).

## Method Signature

```
bool ParcelAcknowledgmentNote(string SessionID, long ParcelID, string Subject, string Note)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel to annotate |
| `Subject` | string | Yes | Short subject line for the note (used in parcel note lists) |
| `Note` | string | Yes | Free-form note body |

## Response

Returns `true` if the note was recorded, `false` otherwise.

```xml
<!-- Example response XML -->
<ParcelAcknowledgmentNoteResult>true</ParcelAcknowledgmentNoteResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
bool ok = await client.ParcelAcknowledgmentNoteAsync(
    sessionID,
    parcelID: 9876543,
    subject:  "997 Accepted",
    note:     "Functional acknowledgment received from trading partner at 2026-12-08T10:15:00Z.");

Console.WriteLine(ok ? "Note posted." : "Failed to post note.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean ok = port.ParcelAcknowledgmentNote(
    sessionID, 9876543L, "997 Accepted", "Functional acknowledgment received.");
System.out.println(ok);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.ParcelAcknowledgmentNoteAsync({
  SessionID: sessionId,
  ParcelID: 9876543,
  Subject: '997 Accepted',
  Note: 'Functional acknowledgment received.',
});
console.log(result.ParcelAcknowledgmentNoteResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.ParcelAcknowledgmentNote(
    SessionID=session_id,
    ParcelID=9876543,
    Subject='997 Accepted',
    Note='Functional acknowledgment received.',
)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Acknowledgment Note](../../rest-api/parcels/acknowledgment-note.md).
