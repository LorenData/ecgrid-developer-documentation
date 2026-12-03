---
title: "Export Lookup Table Values"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Export Lookup Table Values

Downloads the values of a lookup table owned by the authenticated caller's account as a CSV file with no header row. Each row holds the name, value and description. Returns 404 if the table is not owned by the caller's account.

## Endpoint

`GET /api/lookup-tables/{id}/export`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `LookupTableRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the lookup table. |

## Response

`200 OK` with the file as the response body, content type `text/csv`. Columns, in order: `name`, `value`, `description`.

```csv
WH-1,Dallas,Main warehouse
WH-2,Reno,Overflow warehouse
```

## Errors

| Status | When |
|---|---|
| `404` | The table does not exist or does not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/lookup-tables/{id}/export" \
  -H "Authorization: Bearer {token}" \
  -o lookup-values.csv
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/lookup-tables/{tableId}/export");
response.EnsureSuccessStatusCode();
var csv = await response.Content.ReadAsByteArrayAsync();
await File.WriteAllBytesAsync("lookup-values.csv", csv);
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{id}/export"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("lookup-values.csv")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/lookup-tables/{id}/export", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("lookup-values.csv", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/lookup-tables/{id}/export",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("lookup-values.csv", "wb") as f:
    f.write(response.content)
```

## See Also

- [Import Lookup Table Values](import-lookup-table.md)
- [Get a Lookup Table](get-lookup-table.md)
- [API Overview](../overview.md)
