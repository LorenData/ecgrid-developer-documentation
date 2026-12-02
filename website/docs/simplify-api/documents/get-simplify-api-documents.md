---
title: "List Documents Waiting for Download"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Documents Waiting for Download

Returns up to 100 documents waiting for confirmation on the Simplify API connections of the authenticated caller's account, oldest first, each with a download URL. Narrow with `connectionName`, `documentType`, `createdAfter` and `createdBefore`.

## Endpoint

`GET /api/docs/simplify-api-documents`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `connectionName` | string | No | Only documents of the Simplify API connection with this name. Not case-sensitive. Must be the name of one of the caller's Simplify API connections. |
| `documentType` | string | No | Only documents of this document type name. Not case-sensitive. Must be an existing document type name. |
| `createdAfter` | string | No | Only documents created after this UTC time, as `yyyy-MM-ddTHH:mm:ssZ` or `yyyy-MM-dd`. |
| `createdBefore` | string | No | Only documents created before this UTC time, in the same format. Must be later than `createdAfter` when both are given. |

## Response

`200 OK` with an array of up to 100 documents.

```json
[
  {
    "id": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
    "documentType": "Purchase Order",
    "flowName": "NetSuite orders to Simplify API",
    "connectionName": "My Simplify API",
    "createdOn": "2026-10-28T14:05:12Z",
    "downloadUrl": "/api/docs/7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a/byte-content"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The document id. |
| `documentType` | string | The document type name. |
| `flowName` | string | The name of the flow that produced the document. |
| `connectionName` | string | The name of the Simplify API connection. |
| `createdOn` | date-time | When the document was created. |
| `downloadUrl` | string | The path to download the document, see [Download Document Content as Base64](download-byte-content.md). |

## Errors

| Status | When |
|---|---|
| `400` | A name is not found, a time is not valid, or `createdBefore` is not later than `createdAfter`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/docs/simplify-api-documents?documentType=Purchase%20Order" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/docs/simplify-api-documents?documentType=Purchase%20Order");
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/simplify-api-documents?documentType=Purchase%20Order"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/docs/simplify-api-documents?documentType=Purchase%20Order", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/docs/simplify-api-documents?documentType=Purchase%20Order",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Download Document Content as Base64](download-byte-content.md)
- [Update a Document's Integration Status](update-document-integration-status.md)
- [API Overview](../overview.md)
