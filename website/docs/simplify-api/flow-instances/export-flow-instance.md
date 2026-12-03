---
title: "Export Flow Runs"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Export Flow Runs

Exports the flow runs visible to the authenticated caller that match the request filters as CSV. Without `email`, returns the CSV directly and fails with 413 above 5000 rows. With `email`, the export runs in the background, a download link is emailed, and the call returns 202; it returns 409 if another export is running.

## Endpoint

`POST /api/flow-instances/export`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentRead` |

## Request Body

The filter fields work like the [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md); see [Pagination](../overview.md#pagination).

| Field | Type | Required | Description |
|---|---|---|---|
| `filters[]` | array | No | Filters. Each entry has `id` and `values[]`. Same ids as in the flow run list. |
| `globalFilter` | string | No | Free text search. |
| `orders[]` | array | No | Sort order for the inline file. Each entry has `id` and `desc`. |
| `page`, `pageSize` | integer | No | Accepted as part of the paged request. |
| `timezoneOffset` | integer | No | Time zone offset used to format dates in the file. Defaults to `0`. |
| `email` | string | No | When set, the export runs in the background and the download link is sent to this address. |

```json
{
  "filters": [{ "id": "status", "values": ["Failed"] }],
  "timezoneOffset": -420,
  "email": "ops@example.com"
}
```

## Response

Without `email`: `200 OK` with the file as `text/csv`. The file is named `FlowActivities_{yyyyMMdd_HHmmss}.csv`.

With `email`: `202 Accepted` with no body. The export is prepared in the background and a download link is sent by email.

## Errors

| Status | When |
|---|---|
| `409` | An export is already in progress for the caller's account. Wait for it to finish. |
| `413` | No `email` was given and the result has more than 5000 rows. Provide an `email` to receive the export by mail. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/export" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"filters":[{"id":"status","values":["Failed"]}],"timezoneOffset":0}' \
  -o flow-runs.csv
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flow-instances/export", new
{
    filters = new[] { new { id = "status", values = new[] { "Failed" } } },
    timezoneOffset = 0
});
response.EnsureSuccessStatusCode();
var csv = await response.Content.ReadAsStringAsync();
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
          "id": "status",
          "values": [
            "Failed"
          ]
        }
      ],
      "timezoneOffset": 0
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/export"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("flow-runs.csv")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/flow-instances/export", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    filters: [{ id: "status", values: ["Failed"] }],
    timezoneOffset: 0,
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("flow-runs.csv", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/flow-instances/export",
    headers={"Authorization": "Bearer {token}"},
    json={
        "filters": [{"id": "status", "values": ["Failed"]}],
        "timezoneOffset": 0,
    },
)
response.raise_for_status()

with open("flow-runs.csv", "wb") as f:
    f.write(response.content)
```

## See Also

- [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md)
- [Download a Flow Run Export](get-export.md)
- [API Overview](../overview.md)
