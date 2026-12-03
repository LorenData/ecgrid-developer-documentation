---
title: "Delete a Map Link with Children"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Delete a Map Link with Children

Deletes the given link and all of its child links from a map owned by the authenticated caller, and marks the map for recompilation.

## Endpoint

`POST /api/maps/{mapId}/links/delete-nested`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapDelete` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. Must match `mapId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. Must match the path. |
| `link` | object | Yes | The link to delete. Only `id` and `children` are used. |
| `link.id` | integer | Yes | The link id. |
| `link.children` | array | No | The child links to delete too, each with `id` and its own `children`. |

```json
{
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "link": {
    "id": 1042,
    "children": [
      { "id": 1043, "children": [] }
    ]
  }
}
```

## Response

`204 No Content` when the links are deleted.

## Errors

| Status | When |
|---|---|
| `400` | The `mapId` in the path and body differ. |
| `404` | None of the given links exist in the map, or the map belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/{mapId}/links/delete-nested" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"mapId":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","link":{"id":1042,"children":[{"id":1043,"children":[]}]}}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/maps/{mapId}/links/delete-nested", new
{
    mapId = mapId,
    link = new { id = 1042, children = new[] { new { id = 1043, children = Array.Empty<object>() } } }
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
      "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
      "link": {
        "id": 1042,
        "children": [
          {
            "id": 1043,
            "children": []
          }
        ]
      }
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{mapId}/links/delete-nested"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/maps/{mapId}/links/delete-nested", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    mapId: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    link: { id: 1042, children: [{ id: 1043, children: [] }] },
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

response = requests.post(
    "https://{host}/api/maps/{mapId}/links/delete-nested",
    headers={"Authorization": "Bearer {token}"},
    json={
        "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "link": {"id": 1042, "children": [{"id": 1043, "children": []}]},
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Delete a Map Link](delete-map-link.md)
- [Get Map Link Tree](get-map-link-list.md)
- [API Overview](../overview.md)
