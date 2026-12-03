---
title: "Create a Personal Access Token"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Personal Access Token

Creates a personal access token for the authenticated caller, with full access or limited to selected permissions the caller holds. The token value is returned only in this response. The name must be unique among the caller's non-revoked tokens.

## Endpoint

`POST /api/personal-access-tokens`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The token name. At most 100 characters and unique among the authenticated caller's tokens that are not revoked. |
| `expiresOn` | date-time | No | When the token expires. Must be in the future. Omit for a token that does not expire. |
| `scopeType` | string | No | `FullAccess` (default) or `Custom`. |
| `scopes` | array | No | Permission names the token is limited to. Required when `scopeType` is `Custom`; each must be a known permission that the caller holds. See [List Available Token Permissions](get-available-permissions.md). |

```json
{
  "name": "Build server",
  "expiresOn": "2027-10-01T00:00:00Z",
  "scopeType": "Custom",
  "scopes": [
    "FlowRead",
    "FlowEdit"
  ]
}
```

## Response

`200 OK` with the new token. The `token` value is shown only once.

```json
{
  "id": "4c5d6e7f-8091-4a2b-b3c4-d5e6f7a8b9c0",
  "name": "Build server",
  "token": "{personal_access_token}",
  "tokenHint": "a1b2c3",
  "expiresOn": "2027-10-01T00:00:00Z"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The token id. |
| `name` | string | The token name. |
| `token` | string | The token. Send it as `Authorization: Bearer {token}`. It cannot be shown again. |
| `tokenHint` | string | A short hint to recognize the token later. |
| `expiresOn` | date-time | When the token expires. Omitted when it does not expire. |

## Errors

| Status | When |
|---|---|
| `400` | `name` is empty or too long, `expiresOn` is not in the future, `scopes` is empty or contains an unknown permission for a `Custom` token, the name is already used, or a scope is not one of the caller's permissions. |
| `403` | The caller is not a host, reseller or customer, so it cannot own tokens. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/personal-access-tokens" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
  "name": "Build server",
  "expiresOn": "2027-10-01T00:00:00Z",
  "scopeType": "Custom",
  "scopes": [
    "FlowRead",
    "FlowEdit"
  ]
}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/personal-access-tokens", new
{
    name = "Build server",
    expiresOn = "2027-10-01T00:00:00Z",
    scopeType = "Custom",
    scopes = new[] { "FlowRead", "FlowEdit" }
});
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
      "name": "Build server",
      "expiresOn": "2027-10-01T00:00:00Z",
      "scopeType": "Custom",
      "scopes": [
        "FlowRead",
        "FlowEdit"
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/personal-access-tokens"))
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
const response = await fetch("https://{host}/api/personal-access-tokens", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Build server",
    expiresOn: "2027-10-01T00:00:00Z",
    scopeType: "Custom",
    scopes: ["FlowRead", "FlowEdit"],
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
    "https://{host}/api/personal-access-tokens",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "Build server",
        "expiresOn": "2027-10-01T00:00:00Z",
        "scopeType": "Custom",
        "scopes": ["FlowRead", "FlowEdit"],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Available Token Permissions](get-available-permissions.md)
- [Get Personal Access Tokens with Filtering and Pagination](get-personal-access-token-data-grid.md)
- [Revoke a Personal Access Token](revoke-personal-access-token.md)
- [API Overview](../overview.md)
