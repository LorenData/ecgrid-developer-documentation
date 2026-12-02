---
title: "Revoke Client Secret"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Revoke Client Secret

Revokes a client secret of a user the caller manages so it can no longer be used to obtain access tokens. Returns 400 if the secret is already revoked.

## Endpoint

`PUT /api/users/{userId}/client-secret/{clientSecretId}/revoke`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | Yes | The id of the user. Must equal `userId` in the body. |
| `clientSecretId` | guid | Yes | The id of the secret. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the secret. Must equal `clientSecretId` in the path. |
| `userId` | guid | Yes | The id of the user. Must equal `userId` in the path. |

```json
{
  "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"
}
```

## Response

`200 OK` with an empty body when the secret is revoked.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, or the secret is already revoked. |
| `403` | The user is not one the authenticated caller may manage. |
| `404` | The user or the secret does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/{userId}/client-secret/{clientSecretId}/revoke" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f", "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/users/{userId}/client-secret/{clientSecretId}/revoke", new { id = "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f", userId = "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a" });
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
      "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
      "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{userId}/client-secret/{clientSecretId}/revoke"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/users/{userId}/client-secret/{clientSecretId}/revoke", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
    userId: "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/users/{userId}/client-secret/{clientSecretId}/revoke",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
        "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create Client Secret](create-client-secret.md)
- [Get Client Secrets with Filtering and Pagination](get-user-client-secret-data-grid.md)
- [API Overview](../overview.md)
