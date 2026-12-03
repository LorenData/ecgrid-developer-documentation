---
title: "Update Action Document Types"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Action Document Types

Sets which document types an action supports, either all of them or a specific list; document types not in the list are removed from the action. The id in the path must match the `id` in the body.

## Endpoint

`POST /api/integrations/actions/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `ActionEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the action. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the action. |
| `isSupportAllDocTypes` | boolean | No | Set to `true` to support all document types; the `docTypes` list is then ignored and existing entries are removed. |
| `docTypes` | array | No | The ids of the supported document types. Each must be a valid id. |

```json
{
  "id": "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
  "isSupportAllDocTypes": false,
  "docTypes": [
    "8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9"
  ]
}
```

## Response

`204 No Content` when the action is updated.

## Errors

| Status | When |
|---|---|
| `400` | The id in the path differs from the body, an id in `docTypes` is empty, or a document type does not exist. |
| `404` | The action does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/integrations/actions/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
    "isSupportAllDocTypes": false,
    "docTypes": [
      "8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9"
    ]
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/integrations/actions/{actionId}", new
{
    id = "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
    isSupportAllDocTypes = false,
    docTypes = new[] { "8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9" }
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
      "id": "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
      "isSupportAllDocTypes": false,
      "docTypes": [
        "8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9"
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/actions/{id}"))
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
const response = await fetch("https://{host}/api/integrations/actions/{id}", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
    isSupportAllDocTypes: false,
    docTypes: ["8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9"],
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
    "https://{host}/api/integrations/actions/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
        "isSupportAllDocTypes": False,
        "docTypes": ["8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9"],
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Actions with Filtering and Pagination](get-action-data-grid.md)
- [List Actions](get-action-list.md)
- [API Overview](../overview.md)
