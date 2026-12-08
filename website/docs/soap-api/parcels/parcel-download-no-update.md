---
title: ParcelDownloadNoUpdate
sidebar_position: 13
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelDownloadNoUpdate reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelDownloadNoUpdate

Download a parcel from the inbox or archive without changing its status. Use this to peek at or re-fetch a parcel for reconciliation, auditing, or reprocessing without affecting the standard download/confirm flow.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/download-parcel.md). The REST endpoint uses explicit query flags for status behavior; `ParcelDownloadNoUpdate` is roughly equivalent to a non-committing download.

## Method Signature

```
ParcelDownloadNoUpdateResult ParcelDownloadNoUpdate(string SessionID, long ParcelID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel to download |

## Response Object — ParcelDownloadNoUpdateResult

| Field | Type | Description |
|---|---|---|
| `ParcelID` | long | Unique parcel identifier |
| `FileName` | string | Original file name of the parcel |
| `FileDate` | datetime | Parcel file timestamp (UTC) |
| `Bytes` | int | File size in bytes |
| `Standard` | EDIStandard | EDI standard of the payload |
| `Content` | base64Binary | Parcel content as a base64Binary array |
| `ContentBase64String` | string | Parcel content as a base64 string (same bytes, alternate encoding) |
| `routerArchive` | boolean | `true` if the parcel was pulled from the archive data store |

```xml
<!-- Example response XML -->
<ParcelDownloadNoUpdateResult>
  <ParcelID>9876543</ParcelID>
  <FileName>invoice_20261208.edi</FileName>
  <FileDate>2026-12-08T08:00:00Z</FileDate>
  <Bytes>4096</Bytes>
  <Standard>X12</Standard>
  <Content>...base64...</Content>
  <routerArchive>false</routerArchive>
</ParcelDownloadNoUpdateResult>
```

## Variants

### ParcelDownloadNoUpdateA

Identical to `ParcelDownloadNoUpdate` but returns the payload as a base64 string rather than a base64 byte array. Use when your client library handles base64 strings more efficiently than base64Binary arrays.

```
ParcelDownloadNoUpdateAResult ParcelDownloadNoUpdateA(string SessionID, long ParcelID)
```

| Difference | Description |
|---|---|
| Return type | `ParcelDownloadNoUpdateAResult` — same fields as `ParcelDownloadNoUpdateResult`; the `Content` member is a base64 string in the `ContentBase64String` field |

## ENUMs

### EDIStandard

| Value | Description |
|---|---|
| `X12` | ANSI ASC X12 |
| `EDIFACT` | UN/EDIFACT |
| `TRADACOMS` | UK TRADACOMS |
| `VDA` | German automotive VDA |
| `XML` | XML payload |
| `TXT` | Plain text |
| `PDF` | PDF document |
| `Binary` | Opaque binary payload |
| `PEPPOL` | PEPPOL business documents |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Peek at a parcel without changing its status
var result = await client.ParcelDownloadNoUpdateAsync(sessionID, parcelID: 9876543);

Console.WriteLine($"File: {result.FileName} ({result.Bytes} bytes, {result.Standard})");
await File.WriteAllBytesAsync($"./audit/{result.FileName}", result.Content);
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
var result = port.ParcelDownloadNoUpdate(sessionID, 9876543L);
System.out.println(result.getFileName());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelDownloadNoUpdateAsync({
  SessionID: sessionId,
  ParcelID: 9876543,
});
console.log(result.ParcelDownloadNoUpdateResult.FileName);
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
result = client.service.ParcelDownloadNoUpdate(SessionID=session_id, ParcelID=9876543)
print(result.FileName, result.Bytes)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Download Parcel](../../rest-api/parcels/download-parcel.md). The REST endpoint uses query parameters to control whether download affects parcel status.
