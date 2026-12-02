---
title: "Download User Log as CSV"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download User Log as CSV

Exports the user activity log entries visible to the authenticated caller and matching the given filters as a CSV file named user-log.csv. The export is not limited to one page. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/user-logs/download`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserLogRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `filters` | array | No | Filters. Each entry has `id` and `values`, as in [Get User Log Entries with Filtering and Pagination](get-user-log-data-grid.md). `createdOn` takes the start and end of a date range. |
| `page` | integer | No | Ignored by the export. |
| `pageSize` | integer | No | Ignored by the export. |
| `orders` | array | No | Ignored by the export. |

```json
{
  "filters": [
    {
      "id": "createdOn",
      "values": [
        "2026-10-01T00:00:00Z",
        "2026-10-28T23:59:59Z"
      ]
    }
  ]
}
```

## Response

`200 OK`. The body is the CSV file (`text/csv`), downloaded as `user-log.csv`. Columns: `Source`, `TokenName`, `ClientId`, `Actor`, `Creator`, `Impersonator`, `Route`, `Action`, `ScopeType`, `Scopes`, `MapId`, `ResponseStatus`, `CreatedOn`.

## Errors

| Status | When |
|---|---|
| `400` | The authenticated caller is banned. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/user-logs/download" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"filters": [{"id": "createdOn", "values": ["2026-10-01T00:00:00Z", "2026-10-28T23:59:59Z"]}]}' \
  -o user-log.csv
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/user-logs/download", new { filters = new[] { new { id = "createdOn", values = new[] { "2026-10-01T00:00:00Z", "2026-10-28T23:59:59Z" } } } });
response.EnsureSuccessStatusCode();
await File.WriteAllBytesAsync("user-log.csv", await response.Content.ReadAsByteArrayAsync());
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

String body = """
    {
      "filters": [
        {
          "id": "createdOn",
          "values": [
            "2026-10-01T00:00:00Z",
            "2026-10-28T23:59:59Z"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/user-logs/download"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("user-log.csv")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/user-logs/download", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    filters: [
      {
        id: "createdOn",
        values: ["2026-10-01T00:00:00Z", "2026-10-28T23:59:59Z"],
      },
    ],
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("user-log.csv", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/user-logs/download",
    headers={"Authorization": "Bearer {token}"},
    json={
        "filters": [
            {
                "id": "createdOn",
                "values": ["2026-10-01T00:00:00Z", "2026-10-28T23:59:59Z"],
            },
        ],
    },
)
response.raise_for_status()

with open("user-log.csv", "wb") as f:
    f.write(response.content)
```

## See Also

- [Get User Log Entries with Filtering and Pagination](get-user-log-data-grid.md)
- [Get User Log Filter Options](get-user-log-filter-options.md)
- [API Overview](../overview.md)
