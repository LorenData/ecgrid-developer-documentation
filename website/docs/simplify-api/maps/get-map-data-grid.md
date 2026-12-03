---
title: "Get Maps with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Maps with Filtering and Pagination

Returns a paginated list of the maps visible to the authenticated caller. A customer sees only its own maps and the maps matching the document type pairs of its flows. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/maps/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Request Body

Paging, sorting and filtering follow the shared [Pagination](../overview.md#pagination) rules. In `orders[].id` and `filters[].id`, use a field name from the response items below.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order, each entry `{ "id": "sourceDocTypeName", "desc": false }`. |
| `filters` | array | No | Filters, each entry `{ "id": "mapPack", "values": ["Retail"] }`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [{ "id": "sourceDocTypeName", "desc": false }],
  "filters": [{ "id": "mapPack", "values": ["Retail"] }]
}
```

## Response

`200 OK` with a page of maps. See the [overview](../overview.md#pagination) for `meta`.

```json
{
  "items": [
    {
      "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
      "description": "Shopify order to X12 850",
      "mapPack": "Retail",
      "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
      "sourceDocTypeName": "Shopify Order",
      "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
      "destDocTypeName": "X12 850",
      "hasMapPath": true,
      "needsToCompile": false,
      "isStandalone": false,
      "isOwner": true,
      "creatorLevel": "Customer"
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The map id. |
| `items[].description` | string | The description. |
| `items[].mapPack` | string | The map pack name. |
| `items[].sourceDocTypeId` | guid | The source document type. |
| `items[].sourceDocTypeName` | string | The source document type name. |
| `items[].sourceDocTypeAlias` | string | The source document type alias. |
| `items[].destDocTypeId` | guid | The destination document type. |
| `items[].destDocTypeName` | string | The destination document type name. |
| `items[].destDocTypeAlias` | string | The destination document type alias. |
| `items[].hasMapPath` | boolean | Whether the map has been compiled. |
| `items[].needsToCompile` | boolean | Whether the map changed since it was last compiled. |
| `items[].isStandalone` | boolean | Whether the map can be called through the transform API on its own. |
| `items[].isOwner` | boolean | Whether the map belongs to the authenticated caller's account. |
| `items[].partnerId` | guid | The trading partner the map was made for, when set. |
| `items[].createdBy` | guid | The account that owns the map. Omitted for global maps. |
| `items[].creatorLevel` | string | `Global`, `Reseller`, `Customer`, `Partner` or `CustomPartner`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50,"orders":[{"id":"sourceDocTypeName","desc":false}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/maps/grid", new
{
    page = 1,
    pageSize = 50,
    orders = new[] { new { id = "sourceDocTypeName", desc = false } }
});
response.EnsureSuccessStatusCode();
var page = await response.Content.ReadAsStringAsync();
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
          "id": "sourceDocTypeName",
          "desc": false
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/grid"))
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
const response = await fetch("https://{host}/api/maps/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "sourceDocTypeName", desc: false }],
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
    "https://{host}/api/maps/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "sourceDocTypeName", "desc": False}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Maps](get-map-list.md)
- [Get a Map](get-map.md)
- [API Overview](../overview.md)
