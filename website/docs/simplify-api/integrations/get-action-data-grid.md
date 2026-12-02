---
title: "Get Actions with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Actions with Filtering and Pagination

Returns a paginated list of actions of all integrations except the built-in system integration, with the document types each action supports. Actions of custom connectors are included only when the connector is visible to the authenticated caller. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/integrations/actions/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ActionRead` |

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
  "filters": [
    {
      "id": "integrationId",
      "values": [
        "shopify"
      ]
    }
  ]
}
```

## Response

`200 OK` with one page of actions. The `meta` object is described in the [overview](../overview.md#pagination).

```json
{
  "items": [
    {
      "id": "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
      "alias": "shopify-pull-orders",
      "name": "Pull Orders",
      "description": "Pulls new orders from Shopify.",
      "enabled": true,
      "actionType": "Trigger",
      "integrationId": "shopify",
      "integrationName": "Shopify",
      "isTrigger": true,
      "docTypes": [
        {
          "id": "8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9",
          "name": "Shopify Order",
          "isOwner": false
        }
      ]
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The action id. |
| `items[].alias` | string | The action alias. |
| `items[].name` | string | A readable name for the action. |
| `items[].description` | string | The action description. |
| `items[].enabled` | boolean | Whether the action is switched on. |
| `items[].actionType` | string | `Trigger` or `Action`. |
| `items[].integrationId` | string | The integration the action belongs to. |
| `items[].integrationName` | string | The integration name. |
| `items[].isTrigger` | boolean | Whether the action is a trigger. |
| `items[].docTypes` | array | The document types the action supports. Empty when it supports all. |
| `items[].docTypes[].id` | guid | The document type id. |
| `items[].docTypes[].name` | string | The document type name. |
| `items[].docTypes[].isOwner` | boolean | Whether the document type belongs to the caller's account. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/integrations/actions/grid" \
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
    "filters": [
      {
        "id": "integrationId",
        "values": [
          "shopify"
        ]
      }
    ]
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/integrations/actions/grid", new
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
    filters = new[]
    {
        new
        {
            id = "integrationId",
            values = new[] { "shopify" }
        }
    }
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
      "filters": [
        {
          "id": "integrationId",
          "values": [
            "shopify"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/actions/grid"))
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
const response = await fetch("https://{host}/api/integrations/actions/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "name", desc: false }],
    filters: [{ id: "integrationId", values: ["shopify"] }],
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
    "https://{host}/api/integrations/actions/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "name", "desc": False}],
        "filters": [{"id": "integrationId", "values": ["shopify"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Actions](get-action-list.md)
- [Update Action Document Types](update-action.md)
- [API Overview](../overview.md)
