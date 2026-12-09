---
title: Login
sidebar_position: 1
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: REST Auth login endpoint page created - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Fix request field name: `login` → `username` per LoginRequest schema (Swagger) and AuthController source - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Login

Authenticate with an ECGrid username and password to obtain a JWT Bearer token for subsequent API calls.

## Endpoint

```http
POST /v2/auth/login
```

:::info No authentication required
This endpoint does not require an `X-API-Key` or `Authorization` header — it is the entry point for obtaining credentials.
:::

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `username` | string | Yes | 1–128 chars | ECGrid login name (email address) |
| `password` | string | Yes | 1–256 chars | ECGrid account password |

```json
{
  "username": "jsmith@example.com",
  "password": "Sup3r$ecret!"
}
```

## Response

Returns an access token (short-lived JWT), a refresh token (48h, single-use), the access-token expiry, and the server-side authentication latency. The payload is **not** wrapped in the standard ApiResponse envelope.

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example-access-token",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example-refresh-token",
  "expires": "2026-06-02T15:00:00Z",
  "responseTimeMs": 312
}
```

| Field | Type | Description |
|---|---|---|
| `accessToken` | string | Short-lived JWT access token — pass as `Authorization: Bearer <accessToken>` on subsequent calls |
| `refreshToken` | string | Long-lived (48h) refresh token — use with [Refresh Token](./refresh-token.md) to obtain a new access token. Single-use — revoked on exchange. |
| `expires` | datetime (ISO 8601 UTC) | Expiry time of the access token |
| `responseTimeMs` | integer | Wall-clock latency of the ECGridOS SOAP authentication round-trip in ms |

:::tip Prefer API Key for server-to-server integrations
JWT tokens expire and require refresh. For long-running services or automated pipelines, use the `X-API-Key` header with a key obtained from [Generate API Key](../users/generate-api-key.md) instead.
:::

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/auth/login" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "username": "jsmith@example.com", "password": "Sup3r$ecret!" }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Login and capture the Bearer token for reuse
using System.Net.Http.Json;

var httpClient = httpClientFactory.CreateClient("ECGrid");

var loginResponse = await httpClient.PostAsJsonAsync(
    "https://rest.ecgrid.io/v2/auth/login",
    new { username = config["ECGrid:Login"], password = config["ECGrid:Password"] });

loginResponse.EnsureSuccessStatusCode();

// Login returns the token pair directly — NOT wrapped in ApiResponse
var tokens = await loginResponse.Content.ReadFromJsonAsync<LoginResponse>();

if (tokens is not null)
{
    httpClient.DefaultRequestHeaders.Authorization =
        new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", tokens.AccessToken);
    // Persist refreshToken somewhere safe for use before `expires`
}

record LoginResponse(string AccessToken, string RefreshToken, DateTime Expires, long ResponseTimeMs);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"login\": \"jsmith@example.com\", \"password\": \"Sup3r$ecret!\" }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/auth/login"))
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
const url = 'https://rest.ecgrid.io/v2/auth/login';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ "username": "jsmith@example.com", "password": "Sup3r$ecret!" }),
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
url = "https://rest.ecgrid.io/v2/auth/login"

response = requests.post(
    url,
    json={ "username": "jsmith@example.com", "password": "Sup3r$ecret!" },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Refresh Token](./refresh-token.md) — extend a token before it expires
- [Logout](./logout.md) — invalidate the current session
- [Session](./session.md) — inspect the current authenticated session
- [Authentication & Session Management](../../getting-started/authentication.md)
