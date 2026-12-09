---
title: Download Parcel
sidebar_position: 3
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Create REST API parcels/download-parcel.md documentation - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Add missing `noUpdate` parameter (ParcelDownloadRequest schema); fix response to FileInfo fields (parcelId, fileName, fileDate, bytes, ediStandard, content, contentBase64String, routerArchive) - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Download Parcel

Download the EDI content of an inbound parcel by its ID.

## Endpoint

```http
POST /v2/parcels/download
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `parcelId` | integer (int64) | Yes | — | Unique identifier of the parcel to download |
| `noUpdate` | boolean | No | Default `false` | When `true`, reads the file content without marking the parcel as downloaded (`ParcelDownloadNoUpdateA`). When `false` (default), downloads and immediately confirms (`ParcelDownloadA` + `ParcelDownloadConfirm`). Use `true` when you need to preview a parcel without triggering confirmation. |

```json
{
  "parcelId": 987654321,
  "noUpdate": false
}
```

## Response

Returns a `FileInfo` record with the file content as both raw bytes and Base64. Wrapped in the standard ApiResponse envelope.

:::tip Confirm Download Behavior
When `noUpdate: false` (default), the backend chains `ParcelDownloadA` + `ParcelDownloadConfirm` so the parcel is marked delivered automatically. When `noUpdate: true`, you can later call [Confirm Download](./confirm-download) (`POST /v2/parcels/confirm`) separately once you have successfully persisted the file.
:::

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000002",
  "success": true,
  "data": {
    "parcelId": 987654321,
    "fileName": "invoice_batch_20260507.edi",
    "fileDate": "2026-05-07T08:00:00Z",
    "bytes": 14872,
    "ediStandard": "X12",
    "content": null,
    "contentBase64String": "SVFU4OiogU2VuZGluZyBFREkgZGF0YSB2aWEgRUNHcmlk...",
    "routerArchive": false
  }
}
```

### Response Fields (`data`)

| Field | Type | Description |
|---|---|---|
| `parcelId` | integer | Numeric identifier of the parcel |
| `fileName` | string | Original filename of the downloaded parcel |
| `fileDate` | datetime (ISO 8601 UTC) | Timestamp recorded on the parcel |
| `bytes` | integer | Size of the file content in bytes |
| `ediStandard` | string (enum `EDIStandard`) | EDI standard — `X12`, `EDIFACT`, `TRADACOMS`, `VDA`, `XML`, `TXT`, `PDF`, `Binary` |
| `content` | byte[] \| null | Raw binary content (typically `null` over the wire — use `contentBase64String`) |
| `contentBase64String` | string | Base64-encoded file content |
| `routerArchive` | boolean | `true` when this file was retrieved from the router archive rather than the live inbox |

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/parcels/download" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "parcelId": 987654321 }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — download a parcel, decode Base64 content, and write the EDI file to disk
using System.Net.Http.Json;

// Default behavior: download + immediate confirm in a single round-trip
var downloadRequest = new { parcelId = 987654321L, noUpdate = false };

var response = await http.PostAsJsonAsync(
    "https://rest.ecgrid.io/v2/parcels/download",
    downloadRequest);
response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<FileInfo>>();
var file = result!.Data!;

// The wire payload uses contentBase64String — content byte[] is typically null over JSON
var ediBytes = Convert.FromBase64String(file.ContentBase64String);
await File.WriteAllBytesAsync(file.FileName, ediBytes);

Console.WriteLine($"Downloaded parcel {file.ParcelId} — {file.FileName} ({file.Bytes} bytes, {file.EdiStandard})");

record FileInfo(long ParcelId, string FileName, DateTime FileDate, int Bytes, string EdiStandard, byte[]? Content, string ContentBase64String, bool RouterArchive);
record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"parcelId\": 987654321 }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/parcels/download"))
    .header("X-API-Key", apiKey)
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpClient client = HttpClient.newHttpClient();
HttpResponse<String> response = client.send(
    request, HttpResponse.BodyHandlers.ofString());

System.out.println(response.body());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
const apiKey = process.env.ECGRID_API_KEY;
const url = 'https://rest.ecgrid.io/v2/parcels/download';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ "parcelId": 987654321 }),
});

const data = await response.json();
console.log(data);
```

</TabItem>
<TabItem value="python" label="Python">

```python
import os, requests

api_key = os.environ["ECGRID_API_KEY"]
headers = {"X-API-Key": api_key}
url = "https://rest.ecgrid.io/v2/parcels/download"

response = requests.post(
    url,
    json={ "parcelId": 987654321 },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Confirm Download](./confirm-download) — must be called after every successful download
- [Inbox List](./inbox-list) — list available inbound parcels
- [Pending Inbox List](./pending-inbox-list) — efficiently check for new unread parcels
- [Get Parcel](./get-parcel) — retrieve parcel metadata without downloading content
