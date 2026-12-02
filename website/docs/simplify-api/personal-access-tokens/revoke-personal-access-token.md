---
title: "Revoke a Personal Access Token"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Revoke a Personal Access Token

Revokes a personal access token owned by the authenticated caller so it can no longer be used, and frees its name for reuse. Returns 400 if the token is already revoked.

## Endpoint

`PUT /api/personal-access-tokens/{id}/revoke`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the token to revoke. |

## Request Body

None.

## Response

`204 No Content` when the token is revoked.

## Errors

| Status | When |
|---|---|
| `400` | The token is already revoked. |
| `404` | The token does not exist or belongs to another user. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/personal-access-tokens/{id}/revoke" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsync($"/api/personal-access-tokens/{id}/revoke", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/personal-access-tokens/{id}/revoke"))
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
const response = await fetch("https://{host}/api/personal-access-tokens/{id}/revoke", {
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
    "https://{host}/api/personal-access-tokens/{id}/revoke",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Personal Access Token](get-personal-access-token.md)
- [Create a Personal Access Token](create-personal-access-token.md)
- [API Overview](../overview.md)
