---
title: "Export Map Links and Rules"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Export Map Links and Rules

Downloads a ZIP of CSV files with the links of the maps visible to the authenticated caller for a source and destination document type, plus the rules of both document types. Returns 404 if no map exists for the pair.

## Endpoint

`GET /api/maps/export`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `sourceDocTypeId` | guid | Yes | The source document type. |
| `destDocTypeId` | guid | Yes | The destination document type. |

## Response

`200 OK` with the ZIP file as the response body, content type `application/zip`. Files inside are named `Map_<map name>.csv` and `Rule_<document type name>.csv`.

## Errors

| Status | When |
|---|---|
| `400` | `sourceDocTypeId` or `destDocTypeId` is missing or not a valid guid. |
| `404` | No map exists for this pair of document types. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/maps/export?sourceDocTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c&destDocTypeId=7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f" \
  -H "Authorization: Bearer {token}" \
  -o map-export.zip
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/maps/export?sourceDocTypeId={sourceId}&destDocTypeId={destId}");
response.EnsureSuccessStatusCode();
await File.WriteAllBytesAsync("map-export.zip", await response.Content.ReadAsByteArrayAsync());
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/export?sourceDocTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c&destDocTypeId=7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("map-export.zip")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/maps/export?sourceDocTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c&destDocTypeId=7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("map-export.zip", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/maps/export?sourceDocTypeId=5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c&destDocTypeId=7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("map-export.zip", "wb") as f:
    f.write(response.content)
```

## See Also

- [Export a Map](export-map-by-id.md)
- [Import Map Links](import-map-links.md)
- [API Overview](../overview.md)
