---
title: "Create a Lookup Value"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Lookup Value

Adds a value to a lookup table owned by the authenticated caller's account and returns it. The table id in the path must match the body, and the name must be unique within the table.

## Endpoint

`POST /api/lookup-tables/{tableId}/values`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `LookupTableEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `tableId` | guid | Yes | The id of the lookup table. Must match `lookupTableId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The value name, up to 128 characters. Must be unique within the table. |
| `value` | string | Yes | The value, up to 750 characters. |
| `description` | string | No | Free-text description. |
| `lookupTableId` | guid | Yes | The id of the lookup table. Must match the path. |

```json
{
  "name": "WH-1",
  "value": "Dallas",
  "description": "Main warehouse",
  "lookupTableId": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01"
}
```

## Response

`200 OK` with the new value.

```json
{
  "id": 12,
  "name": "WH-1",
  "value": "Dallas",
  "description": "Main warehouse",
  "lookupTableId": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | integer | The value id. |
| `name` | string | The value name. |
| `value` | string | The value. |
| `description` | string | Free-text description. |
| `lookupTableId` | guid | The table the value belongs to. |

## Errors

| Status | When |
|---|---|
| `400` | The `tableId` in the path and `lookupTableId` in the body differ, `name` or `value` is empty or too long, the name already exists in the table, or the table does not exist or does not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/lookup-tables/{tableId}/values" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"WH-1","value":"Dallas","description":"Main warehouse","lookupTableId":"3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/lookup-tables/{tableId}/values", new
{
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
      "name": "WH-1",
      "value": "Dallas",
      "description": "Main warehouse",
      "lookupTableId": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{tableId}/values"))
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
const response = await fetch("https://{host}/api/lookup-tables/{tableId}/values", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "WH-1",
    value: "Dallas",
    description: "Main warehouse",
    lookupTableId: "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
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
    "https://{host}/api/lookup-tables/{tableId}/values",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "WH-1",
        "value": "Dallas",
        "description": "Main warehouse",
        "lookupTableId": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update a Lookup Value](update-lookup-value.md)
- [Get Lookup Values with Filtering and Pagination](get-lookup-value-data-grid.md)
- [Import Lookup Table Values](import-lookup-table.md)
- [API Overview](../overview.md)
