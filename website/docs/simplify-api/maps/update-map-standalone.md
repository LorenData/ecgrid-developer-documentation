---
title: "Update Map Standalone Setting"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Map Standalone Setting

Sets whether a map can be called on its own through the transform API. Only the Host and system partners can change it, and others get 403; a system partner can change only its own copy.

## Endpoint

`PUT /api/maps/{id}/standalone`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `isStandalone` | boolean | Yes | `true` to allow the map to be called through the transform API on its own, `false` to stop that. |

```json
{
  "isStandalone": true
}
```

## Response

`200 OK` with the resulting setting.

```json
{
  "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "isStandalone": true
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The map id. |
| `isStandalone` | boolean | The setting after the change. |

## Errors

| Status | When |
|---|---|
| `403` | The authenticated caller's account is not the host or a system partner. |
| `404` | The map does not exist or cannot be changed by the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/maps/{id}/standalone" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"isStandalone":true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/maps/{mapId}/standalone", new
{
    isStandalone = true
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
      "isStandalone": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{id}/standalone"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/maps/{id}/standalone", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ isStandalone: true }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/maps/{id}/standalone",
    headers={"Authorization": "Bearer {token}"},
    json={"isStandalone": True},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Map Rule Resolution Report](get-map-rule-resolution.md)
- [Update a Map](update-map.md)
- [API Overview](../overview.md)
