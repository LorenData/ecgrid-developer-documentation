---
title: "Create Client Secret"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create Client Secret

Creates a client secret for a user the caller manages and returns it, including the secret value. The value is shown only in this response.

## Endpoint

`POST /api/users/{userId}/client-secret`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | Yes | The id of the user. Must equal `userId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | Yes | The id of the user. Must equal the id in the path. |
| `name` | string | No | A name for the secret. Maximum 200 characters. |
| `expirationYears` | integer | No | `1` (default) or `2`. |

```json
{
  "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "name": "ERP integration",
  "expirationYears": 1
}
```

## Response

`200 OK` with the new secret.

```json
{
  "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "name": "ERP integration",
  "createdOn": "2026-10-28T14:05:11Z",
  "expires": "2027-10-28T14:05:11Z",
  "status": "Active",
  "clientSecret": "s3cr3t-value-shown-once"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The secret id. |
| `userId` | guid | The user the secret belongs to. |
| `name` | string | The name given to the secret. |
| `clientSecret` | string | The secret value. Only returned when the secret is created. |
| `createdOn` | date-time | When the secret was created. |
| `expires` | date-time | When the secret expires. |
| `revokedOn` | date-time | When the secret was revoked. Missing if it was not. |
| `status` | string | `Active`, `Revoked` or `Expired`. |

## Errors

| Status | When |
|---|---|
| `400` | The ids differ, `name` is longer than 200 characters or `expirationYears` is not 1 or 2. |
| `403` | The user is not one the authenticated caller may manage. |
| `404` | The user does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/users/{userId}/client-secret" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", "name": "ERP integration", "expirationYears": 1}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/users/{userId}/client-secret", new { userId = "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", name = "ERP integration", expirationYears = 1 });
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "name": "ERP integration",
      "expirationYears": 1
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{userId}/client-secret"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/users/{userId}/client-secret", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    userId: "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    name: "ERP integration",
    expirationYears: 1,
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

response = requests.post(
    "https://{host}/api/users/{userId}/client-secret",
    headers={"Authorization": "Bearer {token}"},
    json={
        "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
        "name": "ERP integration",
        "expirationYears": 1,
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Client Secrets with Filtering and Pagination](get-user-client-secret-data-grid.md)
- [Revoke Client Secret](revoke-client-secret.md)
- [API Overview](../overview.md)
