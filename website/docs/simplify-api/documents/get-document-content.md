---
title: "Get Document Content"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Document Content

Returns one version of the content of a document visible to the authenticated caller as a file. Set `type` to `Original` (default), `Xml`, `EdiAck`, `Parent` or `Response`. Returns 404 if the requested version does not exist.

## Endpoint

`GET /api/docs/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | string | No | Which content to return: `Original` (default), `EdiAck`, `Xml`, `Parent` or `Response`. |
| `isDownload` | boolean | No | Accepted but has no effect. |

## Response

`200 OK` with the content as the response body. The content type is `application/xml` for `Xml`, the stored type for `Response`, and for `Original` it follows the document type (Excel, PDF or JSON); otherwise it is `application/octet-stream`.

## Errors

| Status | When |
|---|---|
| `400` | `id` is not a valid GUID, `type` or `isDownload` is not a valid value, or the content cannot be read or converted. |
| `404` | The document does not exist, or the requested content is not available, for example no acknowledgement or parent document exists. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/docs/{id}?type=Original" \
  -o document.bin \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/docs/{documentId}?type=Original");
response.EnsureSuccessStatusCode();
await File.WriteAllBytesAsync("document.bin", await response.Content.ReadAsByteArrayAsync());
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{id}?type=Original"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("document.bin")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/docs/{id}?type=Original", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("document.bin", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/docs/{id}?type=Original",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("document.bin", "wb") as f:
    f.write(response.content)
```

## See Also

- [Download Document Content as Base64](download-byte-content.md)
- [Download Document Content as Text](download-content.md)
- [API Overview](../overview.md)
