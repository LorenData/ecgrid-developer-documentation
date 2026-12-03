---
title: "Get a Connection Authorization URL"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Connection Authorization URL

Returns the URL where the user signs in to the external service to authorize a connection. Pass `id` when re-authorizing an existing connection. Returns 400 if another connection of the authenticated caller's account already has the given `name`. For custom connectors, `customConnectorVersionId` selects the version.

## Endpoint

`GET /api/connections/auth-url/{integrationId}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ConnectionEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `integrationId` | string | Yes | The integration to authorize, such as `shopify`, or `cc_{alias}` for a custom connector. Some integrations read extra query values; for example `http-connector` requires `authUrl` and `clientId`. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The name of the connection. Maximum 50 characters. Must not match another connection of the caller's account. |
| `id` | guid | No | The id of the connection being edited, so that its own name is not counted as a duplicate. |
| `customConnectorVersionId` | guid | No | For a custom connector, the version to use. Defaults to the connector's default version. |

## Response

`200 OK` with the authorization URL.

```json
{
  "url": "https://auth.example.com/authorize?client_id=abc123&state=xyz"
}
```

| Field | Type | Description |
|---|---|---|
| `url` | string | The URL to open in a browser. |

## Errors

| Status | When |
|---|---|
| `400` | `name` is longer than 50 characters, another connection already has that name, or the custom connector has no default version, has no active version, or does not use OAuth2. |
| `404` | The custom connector does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/connections/auth-url/{integrationId}?name=My%20Shopify%20store" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/connections/auth-url/{integrationId}?name=My%20Shopify%20store");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/auth-url/{integrationId}?name=My%20Shopify%20store"))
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
const response = await fetch("https://{host}/api/connections/auth-url/{integrationId}?name=My%20Shopify%20store", {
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
    "https://{host}/api/connections/auth-url/{integrationId}?name=My%20Shopify%20store",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Connection](add-connection.md)
- [List Connections](get-connection-list.md)
- [API Overview](../overview.md)
