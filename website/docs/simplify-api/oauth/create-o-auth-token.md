---
title: "Create Access Token"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create Access Token

Exchanges a client id and client secret for a short-lived access token using the `client_credentials` grant. Send the values as form fields (`application/x-www-form-urlencoded`). Failures return an error object with `error` and `error_description`.

## Endpoint

`POST /api/oauth/token`

## Access

| | |
|---|---|
| Account token | Not needed. This endpoint does not require authentication. |

## Request Body

Send these as form fields, not as JSON.

| Field | Type | Required | Description |
|---|---|---|---|
| `grant_type` | string | Yes | Must be `client_credentials`. |
| `client_id` | string | Yes | The client id, which is the id of the user the secret belongs to (a guid). |
| `client_secret` | string | Yes | The client secret. It must be active and not expired or revoked. |

## Response

`200 OK` with the access token.

```json
{
  "access_token": "{access_token}",
  "token_type": "bearer",
  "expires_in": 3600
}
```

| Field | Type | Description |
|---|---|---|
| `access_token` | string | The token to send as `Authorization: Bearer {token}`. |
| `token_type` | string | Always `bearer`. |
| `expires_in` | number | Seconds until the token expires. |

## Errors

| Status | When |
|---|---|
| `400` | A field is missing, `grant_type` is not `client_credentials` (`invalid_request`), or the client id or secret is not valid, expired or revoked, or the user is banned (`invalid_client`). Failures from these checks return `{ "error": "...", "error_description": "..." }`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/oauth/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials" \
  -d "client_id={client_id}" \
  -d "client_secret={client_secret}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };

var response = await client.PostAsync("/api/oauth/token", new FormUrlEncodedContent(new Dictionary<string, string>
{
    ["grant_type"] = "client_credentials",
    ["client_id"] = clientId,
    ["client_secret"] = clientSecret
}));
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = "grant_type=client_credentials&client_id={client_id}&client_secret={client_secret}";

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/oauth/token"))
    .header("Content-Type", "application/x-www-form-urlencoded")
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
const response = await fetch("https://{host}/api/oauth/token", {
  method: "POST",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded",
  },
  body: new URLSearchParams({
    grant_type: "client_credentials",
    client_id: "{client_id}",
    client_secret: "{client_secret}",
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
    "https://{host}/api/oauth/token",
    data={
        "grant_type": "client_credentials",
        "client_id": "{client_id}",
        "client_secret": "{client_secret}",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Personal Access Token](../personal-access-tokens/create-personal-access-token.md)
- [API Overview](../overview.md)
