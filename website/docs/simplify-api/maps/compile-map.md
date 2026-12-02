---
title: "Compile a Map"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Compile a Map

Compiles the links of a map owned by the authenticated caller against the destination structure so the map can run. Pass `isSnapshot` to also save a restorable snapshot of the links and rules. Fails if the compilation reports errors.

## Endpoint

`POST /api/maps/{id}/compile`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map. Send the same id as `id` in the body: the map is taken from the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map to compile. |
| `isSnapshot` | boolean | No | `true` to also save a snapshot that can be restored with [Restore a Map from a Backup](revert-map.md). Defaults to `false`. |

```json
{
  "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "isSnapshot": true
}
```

## Response

`204 No Content` when the map is compiled.

## Errors

| Status | When |
|---|---|
| `400` | The structure of the destination document type cannot be found, or the map code has errors (the messages are listed in the response). |
| `404` | The map does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/{id}/compile" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","isSnapshot":true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/maps/{mapId}/compile", new
{
    id = mapId,
    isSnapshot = true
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
      "isSnapshot": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{id}/compile"))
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
const response = await fetch("https://{host}/api/maps/{id}/compile", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ id: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b", isSnapshot: true }),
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
    "https://{host}/api/maps/{id}/compile",
    headers={"Authorization": "Bearer {token}"},
    json={"id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b", "isSnapshot": True},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Restore a Map from a Backup](revert-map.md)
- [Test a Map](run-map-test.md)
- [API Overview](../overview.md)
