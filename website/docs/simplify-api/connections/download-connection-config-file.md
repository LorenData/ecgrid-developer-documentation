---
title: "Download a Connection Config File"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download a Connection Config File

Downloads the configuration file stored with a connection visible to the authenticated caller. Only DTNA connections have one; the call returns 400 for any other integration.

## Endpoint

`GET /api/connections/{id}/download-config`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ConnectionEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the connection. |

## Response

`200 OK` with the file as the response body (binary content).

## Errors

| Status | When |
|---|---|
| `400` | The connection's integration has no downloadable config file. |
| `404` | The connection does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/connections/{id}/download-config" \
  -o connection-config \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/connections/{connectionId}/download-config");
response.EnsureSuccessStatusCode();
var bytes = await response.Content.ReadAsByteArrayAsync();
await File.WriteAllBytesAsync("connection-config", bytes);
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/{id}/download-config"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("connection-config")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/connections/{id}/download-config", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("connection-config", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/connections/{id}/download-config",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("connection-config", "wb") as f:
    f.write(response.content)
```

## See Also

- [Update a Connection](update-connection.md)
- [List Connections](get-connection-list.md)
- [API Overview](../overview.md)
