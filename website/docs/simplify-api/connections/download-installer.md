---
title: "Download a Windows Service Installer"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download a Windows Service Installer

Returns a zip with the Windows service installer for a Windows service or SAP connection visible to the authenticated caller, and a `config.json` that signs the installed service in as the caller. Returns 404 if the connection is not found or is not a Windows service or SAP connection.

## Endpoint

`GET /api/connections/{id}/download-service`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `ConnectionRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of a Windows service or SAP connection. |

## Response

`200 OK` with a zip archive (`application/zip`) as the response body. It holds the service file and `config.json`.

## Errors

| Status | When |
|---|---|
| `400` | `id` is not a valid GUID, or the installer cannot be read. |
| `404` | No Windows service or SAP connection with that id exists. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/connections/{id}/download-service" \
  -o windows-service.zip \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/connections/{connectionId}/download-service");
response.EnsureSuccessStatusCode();
var bytes = await response.Content.ReadAsByteArrayAsync();
await File.WriteAllBytesAsync("windows-service.zip", bytes);
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/{id}/download-service"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("windows-service.zip")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/connections/{id}/download-service", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("windows-service.zip", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/connections/{id}/download-service",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("windows-service.zip", "wb") as f:
    f.write(response.content)
```

## See Also

- [API Overview](../overview.md)
