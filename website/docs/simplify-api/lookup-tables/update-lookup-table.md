---
title: "Update a Lookup Table"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Lookup Table

Updates the name and case sensitivity of a lookup table owned by the authenticated caller's account. The id in the path must match the body, and the name must be unique among the tables visible to the caller.

## Endpoint

`PUT /api/lookup-tables/{id}`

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
| `name` | string | Yes | The new name. Must be unique among the lookup tables visible to the authenticated caller, other than this one. |
| `caseSensitive` | boolean | No | Whether value matching is case sensitive. Defaults to `false` when omitted. |

```json
{
  "id": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
  "name": "Warehouse codes",
  "caseSensitive": true
}
```

## Response

`204 No Content` when the table is updated.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the path and body differ, `name` is empty, or another lookup table already has this name. |
| `404` | The table does not exist or does not belong to the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/lookup-tables/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01","name":"Warehouse codes","caseSensitive":true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/lookup-tables/{tableId}", new
{
    id = tableId,
    name = "Warehouse codes",
    caseSensitive = true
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
      "name": "Warehouse codes",
      "caseSensitive": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{id}"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/lookup-tables/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
    name: "Warehouse codes",
    caseSensitive: true,
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/lookup-tables/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
        "name": "Warehouse codes",
        "caseSensitive": True,
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Lookup Table](get-lookup-table.md)
- [Delete a Lookup Table](delete-lookup-table.md)
- [API Overview](../overview.md)
