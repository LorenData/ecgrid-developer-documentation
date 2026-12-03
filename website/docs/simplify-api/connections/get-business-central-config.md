---
title: "Get Business Central Connection Setup Data"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Business Central Connection Setup Data

Exchanges the Microsoft authorization `code` for access and refresh tokens and returns them with the companies available in the given `tenant`. Use it while setting up a Business Central connection; nothing is saved. Returns an empty result if `code` or `tenant` is blank.

## Endpoint

`GET /api/connections/business-central-config`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ConnectionRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `code` | string | Yes | The authorization code returned by Business Central after sign-in. |
| `tenant` | string | Yes | The Business Central tenant to connect to. |

## Response

`200 OK` with the tokens and companies.

```json
{
  "companies": [
    {
      "id": "5f4d3c2b-1a09-4e8d-9c7b-6a5f4e3d2c1b",
      "name": "CRONUS USA, Inc."
    }
  ],
  "accessToken": "{access-token}",
  "refreshToken": "{refresh-token}"
}
```

| Field | Type | Description |
|---|---|---|
| `companies` | array | The companies available in the tenant. |
| `companies[].id` | string | The company id. |
| `companies[].name` | string | The company name. |
| `accessToken` | string | The OAuth access token. |
| `refreshToken` | string | The OAuth refresh token. |

## Errors

| Status | When |
|---|---|
| `400` | The provider rejects the `code` or `tenant`, so the tokens or the companies cannot be read. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/connections/business-central-config?code={code}&tenant={tenant}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/connections/business-central-config?code={code}&tenant={tenant}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/business-central-config?code={code}&tenant={tenant}"))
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
const response = await fetch("https://{host}/api/connections/business-central-config?code={code}&tenant={tenant}", {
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
    "https://{host}/api/connections/business-central-config?code={code}&tenant={tenant}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Connection](add-connection.md)
- [Get a Connection Authorization URL](get-auth-url.md)
- [API Overview](../overview.md)
