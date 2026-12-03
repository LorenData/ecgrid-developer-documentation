---
title: "Update a Connection"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Connection

Updates a connection owned by the authenticated caller's account with the settings in the request body, then discards its cached access tokens so the new settings apply immediately. The body shape depends on the integration.

## Endpoint

`PUT /api/connections/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `ConnectionEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the connection to update. |

## Request Body

The fields depend on the integration of the connection (for example an API key, a user name and password, or OAuth tokens). Each integration reads and validates its own fields, so they are not listed here.


## Response

`204 No Content` when the connection is updated.

## Errors

| Status | When |
|---|---|
| `400` | The body is missing or invalid for the integration, or the integration rejects the connection. |
| `404` | The connection does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/connections/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsync($"/api/connections/{connectionId}", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/{id}"))
    .header("Authorization", "Bearer {token}")
    .PUT(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/connections/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
  },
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
    "https://{host}/api/connections/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Test a Connection](test-connection.md)
- [Create a Connection](add-connection.md)
- [Delete a Connection](uninstall-connection.md)
- [API Overview](../overview.md)
