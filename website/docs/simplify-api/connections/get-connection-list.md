---
title: "List Connections"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Connections

Returns all connections owned by the authenticated caller's account in a single response; for a reseller, all connections of its customers. Pass `integrationId` to list only one integration. Each entry names the trigger actions used by enabled flows.

## Endpoint

`GET /api/connections/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `integrationId` | string | No | Return only the connections of this integration, such as `shopify`. Leave out to return all. |

## Response

`200 OK` with an array of connections.

```json
[
  {
    "id": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
    "name": "My Shopify store",
    "integrationId": "shopify",
    "metadataJson": "{\"shopDomain\":\"example.myshopify.com\"}",
    "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    "actionAliases": [
      "shopify-pull-orders"
    ]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The connection id. |
| `[].name` | string | The connection name. |
| `[].integrationId` | string | The integration of the connection. |
| `[].metadataJson` | string | Integration-specific settings, as JSON. |
| `[].createdBy` | guid | The account that owns the connection. |
| `[].customConnectorVersionSemVer` | string | For a custom connector connection, the version it is pinned to. |
| `[].actionAliases` | array | Aliases of trigger actions from enabled flows that use the connection. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/connections/list?integrationId=shopify" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/connections/list?integrationId=shopify");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/list?integrationId=shopify"))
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
const response = await fetch("https://{host}/api/connections/list?integrationId=shopify", {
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
    "https://{host}/api/connections/list?integrationId=shopify",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Connections with Filtering and Pagination](get-connection-data-grid.md)
- [Create a Connection](add-connection.md)
- [API Overview](../overview.md)
