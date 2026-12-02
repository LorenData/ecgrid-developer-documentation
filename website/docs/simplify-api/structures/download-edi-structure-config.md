---
title: "Download an EDI Structure File"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download an EDI Structure File

Downloads the structure, schema or code list file, selected by the `type` parameter, of a structure created by the authenticated caller, as text.

## Endpoint

`GET /api/structures/{id}/edi-structure-config/download`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `StructureRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the structure. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | string | Yes | Which file to download: `Structure`, `Schema` or `CodeList`. Not case sensitive. |

## Response

`200 OK` with the file content as text in the response body.

## Errors

| Status | When |
|---|---|
| `400` | `type` is not `Structure`, `Schema` or `CodeList`. |
| `404` | The structure does not exist or was not created by the authenticated caller's account, or the file does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/structures/{id}/edi-structure-config/download?type=Schema" \
  -H "Authorization: Bearer {token}" \
  -o schema.xml
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var content = await client.GetStringAsync(
    $"/api/structures/{structureId}/edi-structure-config/download?type=Schema");
await File.WriteAllTextAsync("schema.xml", content);
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/{id}/edi-structure-config/download?type=Schema"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("schema.xml")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/structures/{id}/edi-structure-config/download?type=Schema", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("schema.xml", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/structures/{id}/edi-structure-config/download?type=Schema",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("schema.xml", "wb") as f:
    f.write(response.content)
```

## See Also

- [Get an EDI Structure File](get-edi-structure-config.md)
- [Upload an EDI Structure File](upload-edi-structure-config.md)
- [API Overview](../overview.md)
