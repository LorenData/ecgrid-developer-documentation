---
title: InterchangeOutBox
sidebar_position: 2
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Created SOAP InterchangeOutBox method documentation page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-08: Add InterchangeOutBoxEx variant from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# InterchangeOutBox

List outbound interchanges sent from a mailbox, with optional filtering by trading partner and date range.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/interchanges/outbox-list.md).

## Method Signature

```
ArrayOfInterchangeIDInfo InterchangeOutBox(string SessionID, int NetworkID, int MailboxID,
    int ECGridIDFrom, int ECGridIDTo,
    datetime BeginDate, datetime EndDate, short PageNo, short RecordsPerPage)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` |
| `NetworkID` | int | Yes | Network ID; use `0` for the session default |
| `MailboxID` | int | Yes | Mailbox ID; use `0` for the session default |
| `ECGridIDFrom` | int | No | Filter by sender ECGrid ID; use `0` for all |
| `ECGridIDTo` | int | No | Filter by recipient ECGrid ID; use `0` for all |
| `BeginDate` | datetime | Yes | Start of the date range (UTC) |
| `EndDate` | datetime | Yes | End of the date range (UTC) |
| `PageNo` | short | Yes | 1-based page number for paginated results |
| `RecordsPerPage` | short | Yes | Number of records per page (max 500) |

## Response Object — ArrayOfInterchangeIDInfo

Returns an array of `InterchangeIDInfo` objects.

| Field | Type | Description |
|---|---|---|
| `InterchangeID` | long | Unique interchange identifier |
| `ParcelID` | long | Parent parcel that contained this interchange |
| `Sender` | string | ISA06 sender ID |
| `Receiver` | string | ISA08 receiver ID |
| `Standard` | EDIStandard | EDI standard used (e.g., X12, EDIFACT) |
| `DocumentType` | string | Functional identifier / transaction set type |
| `Status` | string | Current interchange status |
| `Created` | datetime | Timestamp when the interchange was sent (UTC) |

```xml
<!-- Example response XML -->
<ArrayOfInterchangeIDInfo>
  <InterchangeIDInfo>
    <InterchangeID>5551235</InterchangeID>
    <ParcelID>9876544</ParcelID>
    <Sender>BUYERID</Sender>
    <Receiver>SUPPLIERID</Receiver>
    <Standard>X12</Standard>
    <DocumentType>850</DocumentType>
    <Status>Delivered</Status>
    <Created>2026-05-07T09:35:00Z</Created>
  </InterchangeIDInfo>
</ArrayOfInterchangeIDInfo>
```

## Variants

### InterchangeOutBoxEx

Adds an `InterchangeControlID` filter so you can locate a specific sent interchange by its ISA13 control number, and drops the `PageNo`/`RecordsPerPage` pagination parameters in favour of a single bounded query. Use this when confirming the delivery status of a specific outbound control-number match rather than paging through a date range.

```
ArrayOfInterchangeIDInfo InterchangeOutBoxEx(string SessionID, int NetworkID, int MailboxID,
    datetime BeginDate, datetime EndDate,
    int ECGridIDFrom, int ECGridIDTo, string InterchangeControlID)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `InterchangeControlID` | string | Filter by ISA13 interchange control number; use an empty string for no filter |

## ENUMs

### EDIStandard

| Value | Description |
|---|---|
| `X12` | ANSI X12 |
| `EDIFACT` | UN/EDIFACT |
| `TRADACOMS` | TRADACOMS |
| `VDA` | VDA |
| `XML` | XML payload |
| `TXT` | Plain text |
| `PDF` | PDF document |
| `Binary` | Binary/proprietary format |

See [Appendix — ENUMs](../../appendix/enums.md) for the full `EDIStandard` list.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Retrieve today's outbound interchanges
using var client = new ECGridOSPortTypeClient();

var begin = DateTime.UtcNow.Date;
var end   = begin.AddDays(1).AddSeconds(-1);

var interchanges = await client.InterchangeOutBoxAsync(
    sessionID,
    networkID:       0,
    mailboxID:       0,
    eCGridIDFrom:    0,
    eCGridIDTo:      0,
    beginDate:       begin,
    endDate:         end,
    pageNo:          1,
    recordsPerPage:  100);

foreach (var ix in interchanges)
{
    Console.WriteLine($"InterchangeID={ix.InterchangeID}  Type={ix.DocumentType}  Status={ix.Status}");
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

var result = port.InterchangeOutBox(sessionID /*, additional params */);
System.out.println(result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.InterchangeOutBoxAsync({
  SessionID: sessionId,
  // additional params
});
console.log(result);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.InterchangeOutBox(
    SessionID=session_id,
    # additional params
)
print(result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Interchange Outbox List](../../rest-api/interchanges/outbox-list.md).
