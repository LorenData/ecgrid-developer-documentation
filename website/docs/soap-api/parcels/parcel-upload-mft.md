---
title: ParcelUploadMft
sidebar_position: 26
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelUploadMft reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelUploadMft

Upload a Managed File Transfer (MFT) parcel — non-EDI data such as PDFs, CSVs, ZIPs, or opaque binary — to the outbox for direct routing between two ECGrid IDs. Use when the payload is not an EDI envelope and routing cannot be inferred from envelope headers.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/upload-parcel.md).

## Method Signature

```
long ParcelUploadMft(string SessionID, string FileName, int Bytes,
    base64Binary Content, int ECGridIDFrom, int ECGridIDTo)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `FileName` | string | Yes | Original file name |
| `Bytes` | int | Yes | File size in bytes |
| `Content` | base64Binary | Yes | File content as a base64 byte array |
| `ECGridIDFrom` | int | Yes | Sender ECGrid ID |
| `ECGridIDTo` | int | Yes | Recipient ECGrid ID |

## Response

Returns the newly assigned `ParcelID` for the MFT upload.

```xml
<!-- Example response XML -->
<ParcelUploadMftResult>9876545</ParcelUploadMftResult>
```

## Variants

### ParcelUploadMftA

Identical to `ParcelUploadMft` but accepts the content as a base64 string rather than a base64Binary array, and omits the explicit `Bytes` parameter (the size is inferred from the decoded string). Use when your client library handles base64 strings more efficiently.

```
long ParcelUploadMftA(string SessionID, string FileName, string ContentBase64,
    int ECGridIDFrom, int ECGridIDTo)
```

| Difference | Description |
|---|---|
| `Bytes` | Removed — inferred from `ContentBase64` |
| `Content` → `ContentBase64` | Base64-encoded string instead of base64Binary array |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — upload a PDF invoice for MFT delivery
var filePath  = "/data/mft/outbound/invoice.pdf";
var fileBytes = await File.ReadAllBytesAsync(filePath);
var fileName  = Path.GetFileName(filePath);

long parcelId = await client.ParcelUploadMftAsync(
    sessionID,
    fileName:     fileName,
    bytes:        fileBytes.Length,
    content:      fileBytes,
    eCGridIDFrom: 123456,
    eCGridIDTo:   654321);

Console.WriteLine($"MFT parcel uploaded: ParcelID={parcelId}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
long parcelId = port.ParcelUploadMft(
    sessionID, fileName, fileBytes.length, fileBytes, 123456, 654321);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
import fs from 'node:fs/promises';

const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const content = await fs.readFile('./invoice.pdf');

const [result] = await client.ParcelUploadMftAsync({
  SessionID: sessionId,
  FileName: 'invoice.pdf',
  Bytes: content.length,
  Content: content.toString('base64'),
  ECGridIDFrom: 123456, ECGridIDTo: 654321,
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
import base64
from zeep import Client

client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
with open('invoice.pdf', 'rb') as f:
    content = f.read()

parcel_id = client.service.ParcelUploadMft(
    SessionID=session_id, FileName='invoice.pdf',
    Bytes=len(content), Content=content,
    ECGridIDFrom=123456, ECGridIDTo=654321)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Upload Parcel](../../rest-api/parcels/upload-parcel.md).
