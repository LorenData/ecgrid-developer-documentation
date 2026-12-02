---
title: "Enable Certification Program"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Enable Certification Program

Enables the certification program for the listed users that the authenticated caller manages. Listed users outside the caller's scope are ignored.

## Endpoint

`PUT /api/users/enable-certification-program`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CertificationProgramEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `userIds` | array | Yes | The ids of the users. Must not be empty. |

```json
{
  "userIds": [
    "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"
  ]
}
```

## Response

`204 No Content` when the users are updated.

## Errors

| Status | When |
|---|---|
| `400` | `userIds` is empty or contains an empty id. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/enable-certification-program" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"userIds": ["9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync("/api/users/enable-certification-program", new { userIds = new[] { "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a" } });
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
      "userIds": [
        "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/enable-certification-program"))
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
const response = await fetch("https://{host}/api/users/enable-certification-program", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ userIds: ["9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"] }),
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
    "https://{host}/api/users/enable-certification-program",
    headers={"Authorization": "Bearer {token}"},
    json={"userIds": ["9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"]},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Toggle Certification Program](toggle-user-certification-program.md)
- [Get User](get-user.md)
- [API Overview](../overview.md)
