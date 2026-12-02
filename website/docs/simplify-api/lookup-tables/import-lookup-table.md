---
title: "Import Lookup Table Values"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Import Lookup Table Values

Loads values from a CSV file without a header row (name, value, description) into a lookup table owned by the authenticated caller's account. Pass `isAppend` to replace only the existing values whose name appears in the file; otherwise all existing values are replaced. The import is all or nothing.

## Endpoint

`POST /api/lookup-tables/{id}/import`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `LookupTableEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the lookup table. Must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the lookup table. Must match the path. |
| `file` | string | Yes | The CSV file content, base64 encoded. |
| `isAppend` | boolean | No | `false` (default) replaces all existing values with the file's rows. `true` keeps existing values and only replaces those whose name appears in the file. |

```json
{
  "id": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
  "file": "V0gtMSxEYWxsYXMsTWFpbiB3YXJlaG91c2U=",
  "isAppend": false
}
```

## Response

`200 OK` with an empty body when the values are imported. The import is all or nothing.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the path and body differ, the file is missing or invalid, or the import failed and nothing was changed. |
| `404` | The table does not exist or does not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/lookup-tables/{id}/import" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01","file":"V0gtMSxEYWxsYXMsTWFpbiB3YXJlaG91c2U=","isAppend":false}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var bytes = await File.ReadAllBytesAsync("lookup-values.csv");
var response = await client.PostAsJsonAsync($"/api/lookup-tables/{tableId}/import", new
{
    id = tableId,
    file = Convert.ToBase64String(bytes),
    isAppend = false
});
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "id": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
      "file": "V0gtMSxEYWxsYXMsTWFpbiB3YXJlaG91c2U=",
      "isAppend": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{id}/import"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/lookup-tables/{id}/import", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
    file: "V0gtMSxEYWxsYXMsTWFpbiB3YXJlaG91c2U=",
    isAppend: false,
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/lookup-tables/{id}/import",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
        "file": "V0gtMSxEYWxsYXMsTWFpbiB3YXJlaG91c2U=",
        "isAppend": False,
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Export Lookup Table Values](export-lookup-table.md)
- [Get Lookup Values with Filtering and Pagination](get-lookup-value-data-grid.md)
- [API Overview](../overview.md)
