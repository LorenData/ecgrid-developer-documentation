---
title: "Get User Log Filter Options"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get User Log Filter Options

Returns the users, routes and actions that can be used to filter the user activity log for the authenticated caller. The users listed are limited to those the caller can see in the log.

## Endpoint

`GET /api/user-logs/filter-options`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserLogRead` |

## Response

`200 OK` with the filter options.

```json
{
  "users": {
    "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a": "Jane Doe"
  },
  "routes": [
    "flows",
    "maps"
  ],
  "actions": [
    "CreateMap",
    "ToggleFlow"
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `users` | object | The users visible to the authenticated caller, as user id to display name. |
| `routes` | array | The logged routes, in alphabetical order. |
| `actions` | array | The logged actions, in alphabetical order. |

## Errors

| Status | When |
|---|---|
| `400` | The caller is banned. |
| `403` | The caller's role is not allowed to see the log. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/user-logs/filter-options" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/user-logs/filter-options");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/user-logs/filter-options"))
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
const response = await fetch("https://{host}/api/user-logs/filter-options", {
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
    "https://{host}/api/user-logs/filter-options",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get User Log Entries with Filtering and Pagination](get-user-log-data-grid.md)
- [Download User Log as CSV](download-user-log.md)
- [API Overview](../overview.md)
