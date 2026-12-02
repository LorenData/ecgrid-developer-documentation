---
title: "Get Connections with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Connections with Filtering and Pagination

Returns a paginated list of connections owned by the authenticated caller's account, each with the non-deleted flows that use it. Custom connector connections appear only while the connector is enabled. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/connections/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ConnectionRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. See [Pagination](../overview.md#pagination). |
| `pageSize` | integer | No | Rows per page. Default 50, maximum 100. |
| `orders[]` | array | No | Sort order. Each entry has `id` (a response field name) and `desc` (`true` for descending). |
| `filters[]` | array | No | Filters. Each entry has `id` (a response field name) and `values[]`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [
    {
      "id": "name",
      "desc": false
    }
  ],
  "filters": []
}
```

## Response

`200 OK` with one page of connections. The `meta` object is described in the [overview](../overview.md#pagination).

```json
{
  "items": [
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
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The connection id. |
| `items[].name` | string | The connection name. |
| `items[].apiKey` | string | The API key stored on the connection, if the integration uses one. |
| `items[].accessToken` | string | The OAuth access token, if any. |
| `items[].refreshToken` | string | The OAuth refresh token, if any. |
| `items[].metadataJson` | string | Integration-specific settings, as JSON. |
| `items[].externalId` | string | The external account or user identifier, if any. |
| `items[].password` | string | The password stored on the connection, if any. |
| `items[].integrationId` | string | The integration the connection belongs to, such as `shopify`. |
| `items[].authType` | string | `ApiKey`, `OAuth2`, `Basic`, `Certificate`, `OAuth1` or `None`. |
| `items[].environment` | string | `Production` or `Sandbox`. |
| `items[].customConnectorVersionSemVer` | string | For a custom connector connection, the version it is pinned to. |
| `items[].customConnectorVersionId` | guid | For a custom connector connection, the id of that version. |
| `items[].connectionFlows[]` | array | The active flows that use the connection. |
| `items[].connectionFlows[].id` | guid | The flow id. |
| `items[].connectionFlows[].name` | string | The flow name. |
| `items[].connectionFlows[].enabled` | boolean | Whether the flow is switched on. |
| `items[].connectionFlows[].steps[]` | array | The flow's steps in run order, each with `integrationId` and `alias`. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/connections/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "page": 1,
    "pageSize": 50,
    "orders": [
      {
        "id": "name",
        "desc": false
      }
    ],
    "filters": []
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/connections/grid", new
{
    page = 1,
    pageSize = 50,
    orders = new[]
    {
        new
        {
            id = "name",
            desc = false
        }
    },
    filters = new object[] { }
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
      "page": 1,
      "pageSize": 50,
      "orders": [
        {
          "id": "name",
          "desc": false
        }
      ],
      "filters": []
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/grid"))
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
const response = await fetch("https://{host}/api/connections/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "name", desc: false }],
    filters: [],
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
    "https://{host}/api/connections/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "name", "desc": False}],
        "filters": [],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Connections](get-connection-list.md)
- [Create a Connection](add-connection.md)
- [API Overview](../overview.md)
