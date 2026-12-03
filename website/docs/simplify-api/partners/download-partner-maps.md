---
title: "Download Partner Maps"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download Partner Maps

Returns the maps of trading partners visible to the authenticated caller as a CSV file. Callers other than the host see only maps of partners shared across all accounts and of partners in their own organization.

## Endpoint

`GET /api/partners/download`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `PartnerRead` |

## Response

`200 OK` with the maps as a CSV file (`text/csv`). The first row holds the column names.

| Field | Type | Description |
|---|---|---|
| `partner` | string | The partner's display name. |
| `sourceDocTypeName` | string | The source document type name. |
| `destDocTypeName` | string | The destination document type name. |
| `description` | string | The map description. |
| `mapPack` | string | The map pack the map belongs to. |
| `createdOn` | date-time | When the map was created. |

The table lists the CSV columns.

## Errors

| Status | When |
|---|---|
| `400` | The CSV file cannot be generated. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/partners/download" \
  -o partner-maps.csv \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/partners/download");
response.EnsureSuccessStatusCode();
await File.WriteAllBytesAsync("partner-maps.csv", await response.Content.ReadAsByteArrayAsync());
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partners/download"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("partner-maps.csv")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/partners/download", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("partner-maps.csv", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/partners/download",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("partner-maps.csv", "wb") as f:
    f.write(response.content)
```

## See Also

- [List Partners with Details](get-partner-data-grid.md)
- [API Overview](../overview.md)
