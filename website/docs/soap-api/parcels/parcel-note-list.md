---
title: ParcelNoteList
sidebar_position: 20
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelNoteList reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelNoteList

List the system-generated notes attached to a parcel. Includes acknowledgment notes added via [`ParcelAcknowledgmentNote`](./parcel-acknowledgment-note.md) as well as platform-generated audit notes.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/acknowledgment-note.md).

> 📝 **Deprecated:** The ECGridOS WSDL marks `ParcelNoteList` as `[DEPRECATED]`. It remains available for backward compatibility but new integrations should use the REST acknowledgment-note endpoint.

## Method Signature

```
ArrayOfParcelNote ParcelNoteList(string SessionID, long ParcelID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel |

## Response Object — ArrayOfParcelNote

Returns an array of `ParcelNote` entries.

| Field | Type | Description |
|---|---|---|
| `ParcelID` | long | Parcel the note is attached to |
| `ParcelNoteID` | int | Unique identifier for this note |
| `InterchangeID` | long | Associated interchange ID, if any |
| `NoteDate` | datetime | Timestamp when the note was recorded (UTC) |
| `StatusCode` | string | Short status code |
| `PostedBy` | string | Account that posted the note |
| `UserID` | int | User ID of the poster |
| `Note` | string | Note body |

```xml
<!-- Example response XML -->
<ArrayOfParcelNote>
  <ParcelNote>
    <ParcelID>9876543</ParcelID>
    <ParcelNoteID>42</ParcelNoteID>
    <NoteDate>2026-12-08T10:15:00Z</NoteDate>
    <StatusCode>997</StatusCode>
    <PostedBy>integration@example.com</PostedBy>
    <Note>Functional acknowledgment received.</Note>
  </ParcelNote>
</ArrayOfParcelNote>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
var notes = await client.ParcelNoteListAsync(sessionID, parcelID: 9876543);
foreach (var n in notes)
    Console.WriteLine($"{n.NoteDate:O}  {n.StatusCode}  {n.Note}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
var notes = port.ParcelNoteList(sessionID, 9876543L);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelNoteListAsync({
  SessionID: sessionId, ParcelID: 9876543,
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
notes = client.service.ParcelNoteList(SessionID=session_id, ParcelID=9876543)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Acknowledgment Note](../../rest-api/parcels/acknowledgment-note.md) for the closest REST workflow.
