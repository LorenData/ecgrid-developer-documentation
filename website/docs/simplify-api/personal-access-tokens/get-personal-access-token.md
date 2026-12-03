---
title: "Get a Personal Access Token"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Personal Access Token

Returns the details of a personal access token owned by the authenticated caller, including its status and scopes. The token value is never returned. Returns 404 if the token is not the caller's.

## Endpoint

`GET /api/personal-access-tokens/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the token. |

## Response

`200 OK` with the token details.

```json
{
  "id": "4c5d6e7f-8091-4a2b-b3c4-d5e6f7a8b9c0",
  "name": "Build server",
  "tokenHint": "a1b2c3",
  "status": "Active",
  "scopeType": "Custom",
  "scopes": [
    "FlowEdit",
    "FlowRead"
  ],
  "createdOn": "2026-10-01T08:30:00Z",
  "expiresOn": "2027-10-01T00:00:00Z",
  "lastUsedOn": "2026-10-20T14:05:00Z"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The token id. |
| `name` | string | The token name. |
| `tokenHint` | string | A short hint to recognize the token. |
| `status` | string | `Active`, `Revoked` or `Expired`. |
| `scopeType` | string | `FullAccess` or `Custom`. |
| `scopes` | array | The permission names of a `Custom` token. Empty for `FullAccess`. |
| `createdOn` | date-time | When the token was created. |
| `expiresOn` | date-time | When the token expires. Omitted when it does not expire. |
| `lastUsedOn` | date-time | When the token was last used. |
| `revokedOn` | date-time | When the token was revoked. Omitted when it is not revoked. |

## Errors

| Status | When |
|---|---|
| `404` | The token does not exist or belongs to another user. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/personal-access-tokens/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/personal-access-tokens/{id}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/personal-access-tokens/{id}"))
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
const response = await fetch("https://{host}/api/personal-access-tokens/{id}", {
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
    "https://{host}/api/personal-access-tokens/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Personal Access Tokens with Filtering and Pagination](get-personal-access-token-data-grid.md)
- [Revoke a Personal Access Token](revoke-personal-access-token.md)
- [API Overview](../overview.md)
