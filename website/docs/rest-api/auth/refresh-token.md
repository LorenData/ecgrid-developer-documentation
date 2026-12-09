---
title: Refresh Token
sidebar_position: 2
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: REST Auth refresh-token endpoint page created - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Fix request field name: `token` → `refreshToken` per RefreshRequest schema; clarify this is the refresh token (not Bearer), valid 48h, single-use - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Refresh Token

Exchange a refresh token for a new Bearer / refresh token pair without re-authenticating with a username and password. Refresh tokens are valid for 48 hours and are **single-use** — they are revoked on exchange.

## Endpoint

```http
POST /v2/auth/refresh
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `refreshToken` | string | Yes | Min length 1 | The refresh token issued by a previous `login` or `refresh` call. Not the Bearer token. |

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example-refresh-token"
}
```

## Response

Returns a new access-token + refresh-token pair and the access-token expiry. The payload is **not** wrapped in the standard ApiResponse envelope.

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example-new-access-token",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example-new-refresh-token",
  "expires": "2026-06-02T16:00:00Z",
  "responseTimeMs": 4
}
```

| Field | Type | Description |
|---|---|---|
| `accessToken` | string | New short-lived JWT access token — replaces the previous access token immediately |
| `refreshToken` | string | New refresh token (48h). The refresh token used in the request is revoked on exchange. |
| `expires` | datetime (ISO 8601 UTC) | Expiry time of the new access token |
| `responseTimeMs` | integer | Wall-clock time in milliseconds for token generation |

> 📝 **Note:** Both the previous access token and the previous refresh token are invalidated after a successful refresh. Update both stored values immediately from the response.

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/auth/refresh" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example-refresh-token" }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Exchange a refresh token for a new token pair
using System.Net.Http.Json;

/// <summary>
/// Refreshes the token pair and updates the client's default auth header.
/// Returns the new refresh token (persist it — it replaces the previous one).
/// </summary>
async Task<string?> RefreshTokenAsync(HttpClient httpClient, string currentRefreshToken)
{
    var response = await httpClient.PostAsJsonAsync(
        "https://rest.ecgrid.io/v2/auth/refresh",
        new { refreshToken = currentRefreshToken });

    response.EnsureSuccessStatusCode();

    // Refresh returns the token pair directly — NOT wrapped in ApiResponse
    var tokens = await response.Content.ReadFromJsonAsync<RefreshResponse>();

    if (tokens is not null)
    {
        httpClient.DefaultRequestHeaders.Authorization =
            new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", tokens.AccessToken);
    }
    return tokens?.RefreshToken;
}

record RefreshResponse(string AccessToken, string RefreshToken, DateTime Expires, long ResponseTimeMs);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"token\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...\" }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/auth/refresh"))
    .header("X-API-Key", apiKey)
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpClient client = HttpClient.newHttpClient();
HttpResponse<String> response = client.send(
    request, HttpResponse.BodyHandlers.ofString());

System.out.println(response.body());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
const apiKey = process.env.ECGRID_API_KEY;
const url = 'https://rest.ecgrid.io/v2/auth/refresh';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example-refresh-token" }),
});

const data = await response.json();
console.log(data);
```

</TabItem>
<TabItem value="python" label="Python">

```python
import os, requests

api_key = os.environ["ECGRID_API_KEY"]
headers = {"X-API-Key": api_key}
url = "https://rest.ecgrid.io/v2/auth/refresh"

response = requests.post(
    url,
    json={ "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example-refresh-token" },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Login](./login.md) — obtain an initial Bearer token
- [Logout](./logout.md) — invalidate the current session
- [Session](./session.md) — check the current token's session details
