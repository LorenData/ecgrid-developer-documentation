---
title: "Update a Map"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Map

Changes the description, map pack and parallel-run setting of a map owned by the authenticated caller.

## Endpoint

`PUT /api/maps/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map. Must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map. Must match the path. |
| `description` | string | No | Free-text description. |
| `mapPack` | string | No | The map pack name. |
| `isRunInParallel` | boolean | No | Whether the map runs in parallel. Defaults to `false` when omitted. |

```json
{
  "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "description": "Shopify order to X12 850",
  "mapPack": "Retail",
  "isRunInParallel": false
}
```

## Response

`204 No Content` when the map is updated.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the path and body differ. |
| `404` | The map does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/maps/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","description":"Shopify order to X12 850","mapPack":"Retail","isRunInParallel":false}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/maps/{mapId}", new
{
    id = mapId,
    description = "Shopify order to X12 850",
    mapPack = "Retail",
    isRunInParallel = false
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
      "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
      "description": "Shopify order to X12 850",
      "mapPack": "Retail",
      "isRunInParallel": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{id}"))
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
const response = await fetch("https://{host}/api/maps/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    description: "Shopify order to X12 850",
    mapPack: "Retail",
    isRunInParallel: false,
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
    "https://{host}/api/maps/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "description": "Shopify order to X12 850",
        "mapPack": "Retail",
        "isRunInParallel": False,
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Map](get-map.md)
- [Delete a Map](delete-map.md)
- [API Overview](../overview.md)
