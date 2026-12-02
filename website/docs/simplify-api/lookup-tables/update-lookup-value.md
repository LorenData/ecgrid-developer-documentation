---
title: "Update a Lookup Value"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Lookup Value

Updates the name, value and description of a value in a lookup table owned by the authenticated caller's account. The ids in the path must match the body, and the name must be unique within the table.

## Endpoint

`PUT /api/lookup-tables/{tableId}/values/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `LookupTableEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `tableId` | guid | Yes | The id of the lookup table. Must match `lookupTableId` in the body. |
| `id` | integer | Yes | The id of the value. Must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | integer | Yes | The id of the value. Must match the path. |
| `name` | string | Yes | The value name, up to 128 characters. Must be unique within the table. |
| `value` | string | Yes | The value, up to 700 characters. |
| `description` | string | No | Free-text description. |
| `lookupTableId` | guid | Yes | The id of the lookup table. Must match the path. |

```json
{
  "id": 12,
  "name": "WH-1",
  "value": "Dallas",
  "description": "Main warehouse",
  "lookupTableId": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01"
}
```

## Response

`204 No Content` when the value is updated.

## Errors

| Status | When |
|---|---|
| `400` | The path and body ids differ, `name` or `value` is empty or too long, or the name already exists in the table. |
| `404` | The value does not exist in this table, or the table does not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/lookup-tables/{tableId}/values/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":12,"name":"WH-1","value":"Dallas","description":"Main warehouse","lookupTableId":"3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/lookup-tables/{tableId}/values/{valueId}", new
{
    id = valueId,
    name = "WH-1",
    value = "Dallas",
    description = "Main warehouse",
    lookupTableId = tableId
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
      "id": 12,
      "name": "WH-1",
      "value": "Dallas",
      "description": "Main warehouse",
      "lookupTableId": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{tableId}/values/{id}"))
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
const response = await fetch("https://{host}/api/lookup-tables/{tableId}/values/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: 12,
    name: "WH-1",
    value: "Dallas",
    description: "Main warehouse",
    lookupTableId: "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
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
    "https://{host}/api/lookup-tables/{tableId}/values/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": 12,
        "name": "WH-1",
        "value": "Dallas",
        "description": "Main warehouse",
        "lookupTableId": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Create a Lookup Value](create-lookup-value.md)
- [Delete a Lookup Value](delete-lookup-value.md)
- [API Overview](../overview.md)
