---
title: "Update User Settings"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update User Settings

Updates the settings of a user the authenticated caller manages. Currently the only setting controls whether the user can view all lookup tables.

## Endpoint

`PUT /api/users/{id}/settings`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the user. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the user. Must equal the id in the path. |
| `viewAllLookupTables` | boolean | No | Whether the user can view all lookup tables. |

```json
{
  "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "viewAllLookupTables": true
}
```

## Response

`204 No Content` when the settings are saved.

## Errors

| Status | When |
|---|---|
| `400` | The ids differ or `id` is empty. |
| `403` | The user is not one the authenticated caller may manage. |
| `404` | The user does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/{id}/settings" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", "viewAllLookupTables": true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/users/{id}/settings", new { id = "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", viewAllLookupTables = true });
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
      "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "viewAllLookupTables": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{id}/settings"))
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
const response = await fetch("https://{host}/api/users/{id}/settings", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    viewAllLookupTables: true,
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
    "https://{host}/api/users/{id}/settings",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
        "viewAllLookupTables": True,
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get User](get-user.md)
- [Update User Configuration](update-user-config.md)
- [API Overview](../overview.md)
