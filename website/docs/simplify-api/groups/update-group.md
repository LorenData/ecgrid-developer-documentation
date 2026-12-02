---
title: "Update a Group"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Group

Renames a group owned by the authenticated caller's account. The id in the path must match the body, and the name must be unique among the caller's groups.

## Endpoint

`PUT /api/groups/{id}`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `GroupEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the group. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the group. |
| `name` | string | Yes | The new name. At most 100 characters and unique among the authenticated caller's groups. |

```json
{
  "id": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
  "name": "Senior order clerks"
}
```

## Response

`204 No Content` when the group is updated.

## Errors

| Status | When |
|---|---|
| `400` | The id in the path and in the body differ, or `name` is empty, longer than 100 characters, or already used by another of the caller's groups. |
| `404` | The group does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/groups/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
  "id": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
  "name": "Senior order clerks"
}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/groups/{id}", new
{
    id = "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
    name = "Senior order clerks"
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
      "id": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
      "name": "Senior order clerks"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/groups/{id}"))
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
const response = await fetch("https://{host}/api/groups/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
    name: "Senior order clerks",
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
    "https://{host}/api/groups/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
        "name": "Senior order clerks",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Group](get-group.md)
- [Delete a Group](delete-group.md)
- [API Overview](../overview.md)
