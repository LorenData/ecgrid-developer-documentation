---
title: "Clone a Map"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Clone a Map

Copies a map with its links and rules for the authenticated caller, optionally for a trading partner. A Host cloning for a partner creates a copy owned by that partner, which keeps the standalone setting. Returns 400 if that copy already exists and 404 if the map is not one the caller may copy.

## Endpoint

`POST /api/maps/{id}/clone`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map to copy. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `partnerId` | guid | No | The trading partner to make the copy for. It must be a partner available to the authenticated caller's account. |

```json
{
  "partnerId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d"
}
```

## Response

`200 OK` with the id of the copy.

```json
{
  "mapId": "f2a3b4c5-d6e7-4f8a-9b0c-1d2e3f4a5b6c",
  "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f"
}
```

| Field | Type | Description |
|---|---|---|
| `mapId` | guid | The id of the new map. |
| `destDocTypeId` | guid | The destination document type of the map. |

## Errors

| Status | When |
|---|---|
| `400` | The same copy already exists. |
| `404` | The map does not exist or cannot be copied by the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/{id}/clone" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/maps/{mapId}/clone", new { });
response.EnsureSuccessStatusCode();
var copy = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {}
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{id}/clone"))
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
const response = await fetch("https://{host}/api/maps/{id}/clone", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({}),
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
    "https://{host}/api/maps/{id}/clone",
    headers={"Authorization": "Bearer {token}"},
    json={},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Map](get-map.md)
- [Compile a Map](compile-map.md)
- [API Overview](../overview.md)
