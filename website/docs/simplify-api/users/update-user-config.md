---
title: "Update User Configuration"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update User Configuration

Sets the text encoding used for a user the authenticated caller manages.

## Endpoint

`PUT /api/users/{id}/user-config`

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
| `encodeName` | string | Yes | The encoding name. Must be one returned by [List Text Encodings](get-encode-list.md). |

```json
{
  "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "encodeName": "utf-8"
}
```

## Response

`204 No Content` when the configuration is saved.

## Errors

| Status | When |
|---|---|
| `400` | The ids differ, or `encodeName` is empty or not a known encoding. |
| `403` | The user is not one the authenticated caller may manage. |
| `404` | The user does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/{id}/user-config" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", "encodeName": "utf-8"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/users/{id}/user-config", new { id = "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", encodeName = "utf-8" });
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
      "encodeName": "utf-8"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{id}/user-config"))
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
const response = await fetch("https://{host}/api/users/{id}/user-config", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ id: "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", encodeName: "utf-8" }),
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
    "https://{host}/api/users/{id}/user-config",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
        "encodeName": "utf-8",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [List Text Encodings](get-encode-list.md)
- [Update User Settings](update-setting.md)
- [API Overview](../overview.md)
