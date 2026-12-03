---
title: "Create a Connection"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Connection

Creates a connection of the integration named in the path for the authenticated caller's account, from the settings in the request body, and returns it. The body shape depends on the integration.

## Endpoint

`POST /api/connections/add/{integrationId}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `ConnectionEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `integrationId` | string | Yes | The integration to connect, such as `shopify`, or `cc_{alias}` for a custom connector. |

## Request Body

The fields depend on the integration in the path (for example an API key, a user name and password, or OAuth tokens). Each integration reads and validates its own fields, so they are not listed here.


## Response

`200 OK` with the new connection.

```json
{
  "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "name": "My Shopify store",
  "metadataJson": "{\"shopDomain\":\"example.myshopify.com\"}",
  "integrationId": "shopify",
  "authType": "OAuth2",
  "environment": "Production",
  "connectionFlows": [
    {
      "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
      "name": "Shopify orders to NetSuite",
      "enabled": true,
      "steps": [
        {
          "integrationId": "shopify",
          "alias": "shopify-pull-orders"
        }
      ]
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The connection id. |
| `name` | string | The connection name. |
| `apiKey` | string | The API key stored on the connection, if the integration uses one. |
| `accessToken` | string | The OAuth access token, if any. |
| `refreshToken` | string | The OAuth refresh token, if any. |
| `metadataJson` | string | Integration-specific settings, as JSON. |
| `externalId` | string | The external account or user identifier, if any. |
| `password` | string | The password stored on the connection, if any. |
| `integrationId` | string | The integration the connection belongs to, such as `shopify`. |
| `authType` | string | `ApiKey`, `OAuth2`, `Basic`, `Certificate`, `OAuth1` or `None`. |
| `environment` | string | `Production` or `Sandbox`. |
| `customConnectorVersionSemVer` | string | For a custom connector connection, the version it is pinned to. |
| `customConnectorVersionId` | guid | For a custom connector connection, the id of that version. |
| `connectionFlows[]` | array | The active flows that use the connection. |
| `connectionFlows[].id` | guid | The flow id. |
| `connectionFlows[].name` | string | The flow name. |
| `connectionFlows[].enabled` | boolean | Whether the flow is switched on. |
| `connectionFlows[].steps[]` | array | The flow's steps in run order, each with `integrationId` and `alias`. |

## Errors

| Status | When |
|---|---|
| `400` | The body is missing or invalid for the integration, or the integration rejects the connection. |
| `404` | The integration or custom connector does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/connections/add/{integrationId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsync($"/api/connections/add/{integrationId}", null);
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/add/{integrationId}"))
    .header("Authorization", "Bearer {token}")
    .POST(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/connections/add/{integrationId}", {
  method: "POST",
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

response = requests.post(
    "https://{host}/api/connections/add/{integrationId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update a Connection](update-connection.md)
- [Test a Connection](test-connection.md)
- [Delete a Connection](uninstall-connection.md)
- [API Overview](../overview.md)
