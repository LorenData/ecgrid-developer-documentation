{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download a Custom Connector SDK File

Downloads one file of the custom connector SDK package, identified by `fileName`. Returns 404 if the file does not exist.

## Endpoint

`GET /api/custom-connectors/download-sdk`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `fileName` | string | Yes | The name of the SDK file. Any folder part is ignored. |

## Response

`200 OK` with the file as the response body (`application/octet-stream`).

## Errors

| Status | When |
|---|---|
| `404` | `fileName` is empty or no SDK file has that name. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-connectors/download-sdk?fileName={fileName}" \
  -o sdk-file \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-connectors/download-sdk?fileName={fileName}");
response.EnsureSuccessStatusCode();
var bytes = await response.Content.ReadAsByteArrayAsync();
await File.WriteAllBytesAsync("sdk-file", bytes);
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/download-sdk?fileName={fileName}"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("sdk-file")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/custom-connectors/download-sdk?fileName={fileName}", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("sdk-file", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/custom-connectors/download-sdk?fileName={fileName}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("sdk-file", "wb") as f:
    f.write(response.content)
```

## See Also

- [Create a Custom Connector](add-custom-connector.md)
- [Get a Custom Connector Schema](get-custom-connector-schema.md)
- [API Overview](../overview.md)
- [How to Build a Custom Connector Using Simplify.Connectors.SDK (SimplifyV2 Integration Guide)](https://ecgrid.freshdesk.com/support/solutions/articles/6000286651)
