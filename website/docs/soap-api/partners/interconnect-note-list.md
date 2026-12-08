---
title: InterconnectNoteList
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP InterconnectNoteList reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterconnectNoteList

Returns the chronological list of notes attached to a trading partner interconnect record.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/partners/list-notes.md).

## Method Signature

```
ArrayOfInterconnectNote InterconnectNoteList(string SessionID, int InterconnectID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxUser or higher authority |
| `InterconnectID` | int | Yes | Numeric identifier of the interconnect whose notes should be returned |

## Response Object — ArrayOfInterconnectNote

Returns an array of `InterconnectNote` objects, each describing a single note posted against the interconnect.

| Field | Type | Description |
|---|---|---|
| `InterconnectNoteID` | int | Unique identifier for this note |
| `InterconnectID` | int | Interconnect this note is attached to |
| `NoteDate` | dateTime | Timestamp when the note was posted |
| `Status` | InterconnectNoteStatus | Workflow status associated with the note |
| `PostedBy` | string | Display name of the user who posted the note |
| `UserID` | int | Numeric identifier of the posting user |
| `MailTo` | string | Email address the note was directed to, if any |
| `Note` | string | Free-text body of the note |
| `Attachment` | Attachment | Optional file attachment (FileName + base64 Content) |

```xml
<!-- Example response XML -->
<InterconnectNoteListResult>
  <InterconnectNote>
    <InterconnectNoteID>7821</InterconnectNoteID>
    <InterconnectID>5001</InterconnectID>
    <NoteDate>2026-12-01T09:14:22</NoteDate>
    <Status>Pending</Status>
    <PostedBy>Greg Kolinski</PostedBy>
    <UserID>5001</UserID>
    <MailTo>partner-ops@example.com</MailTo>
    <Note>Partner requested a test file before cutover.</Note>
  </InterconnectNote>
  <InterconnectNote>
    <InterconnectNoteID>7824</InterconnectNoteID>
    <InterconnectID>5001</InterconnectID>
    <NoteDate>2026-12-03T14:02:10</NoteDate>
    <Status>Completed</Status>
    <PostedBy>NetOps</PostedBy>
    <UserID>12</UserID>
    <Note>Test file delivered and 997 received.</Note>
  </InterconnectNote>
</InterconnectNoteListResult>
```

## ENUMs

### InterconnectNoteStatus

| Value | Description |
|---|---|
| `Pending` | Note represents an open action item |
| `Completed` | Action item is resolved |
| `Canceled` | Action item was canceled before completion |
| `Delayed` | Action item is on hold |
| `Problem` | Note documents a blocking issue |
| `AuthorizationRequired` | Waiting on partner or customer sign-off |
| `NoStatusChange` | Informational note that does not alter workflow state |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Pull every note attached to interconnect 5001 and print a timeline
InterconnectNote[] notes = await client.InterconnectNoteListAsync(sessionID, 5001);

foreach (var note in notes.OrderBy(n => n.NoteDate))
{
    Console.WriteLine($"[{note.NoteDate:yyyy-MM-dd HH:mm}] " +
                      $"{note.Status}  by {note.PostedBy}");
    Console.WriteLine($"  {note.Note}");
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var notes = port.interconnectNoteList(sessionID, 5001);
notes.getInterconnectNote().forEach(n ->
    System.out.println(n.getNoteDate() + " [" + n.getStatus() + "] " + n.getNote()));
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterconnectNoteListAsync({
  SessionID: sessionId,
  InterconnectID: 5001,
});
for (const note of result.InterconnectNoteListResult.InterconnectNote ?? []) {
  console.log(`[${note.NoteDate}] ${note.Status} — ${note.Note}`);
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

notes = client.service.InterconnectNoteList(
    SessionID=session_id,
    InterconnectID=5001,
)
for note in notes:
    print(f"[{note.NoteDate}] {note.Status} — {note.Note}")
```

</TabItem>
</Tabs>

## REST Equivalent

See [List Partner Notes](../../rest-api/partners/list-notes.md) — `GET /v2/partners/{id}/notes` returns the same list as a JSON array.
