---
title: "List Available Token Permissions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Available Token Permissions

Returns all permission names held by the authenticated caller in a single response, which are the permissions a personal access token of the caller can be limited to.

## Endpoint

`GET /api/personal-access-tokens/available-permissions`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Response

`200 OK` with an array of permission names, sorted alphabetically.

```json
[
  "FlowEdit",
  "FlowRead"
]
```

| Field | Type | Description |
|---|---|---|
| `[]` | string | A permission name. |

## Errors

| Status | When |
|---|---|
| `403` | The caller's user account cannot be found. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/personal-access-tokens/available-permissions" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/personal-access-tokens/available-permissions");
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/personal-access-tokens/available-permissions"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/personal-access-tokens/available-permissions", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/personal-access-tokens/available-permissions",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Personal Access Token](create-personal-access-token.md)
- [API Overview](../overview.md)
