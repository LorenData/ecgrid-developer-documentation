---
title: "Download a Flow Run Export"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download a Flow Run Export

Downloads the ZIP file of a flow run export that was requested by email, using the token from the emailed link. Returns 404 if the token is invalid or the file has expired.

## Endpoint

`GET /api/flow-instances/exports/{token}`

## Access

| | |
|---|---|
| Account token | Not needed. This endpoint does not require authentication. |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `token` | string | Yes | The export token from the download link, a GUID written as 32 hex digits without dashes. |

## Response

`200 OK` with the export as a ZIP file (`application/zip`). The file is named `{token}.zip`.

## Errors

| Status | When |
|---|---|
| `404` | The token is not valid, or the file is no longer available because it expired. |
| `500` | The file could not be prepared. Try again. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flow-instances/exports/{token}" -o export.zip
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };

var response = await client.GetAsync($"/api/flow-instances/exports/{token}");
response.EnsureSuccessStatusCode();
await using var file = File.Create("export.zip");
await response.Content.CopyToAsync(file);
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/exports/{token}"))
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("export.zip")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/flow-instances/exports/{token}");
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("export.zip", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get("https://{host}/api/flow-instances/exports/{token}")
response.raise_for_status()

with open("export.zip", "wb") as f:
    f.write(response.content)
```

## See Also

- [Export Flow Runs](export-flow-instance.md)
- [API Overview](../overview.md)
