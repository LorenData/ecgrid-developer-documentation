---
title: "Get Lookup Tables with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Lookup Tables with Filtering and Pagination

Returns a paginated list of lookup tables visible to the authenticated caller, including shared and global tables. Automatically generated tables are excluded. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/lookup-tables/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `LookupTableRead` |

## Request Body

Paging, sorting and filtering follow the shared [Pagination](../overview.md#pagination) rules. In `orders[].id` and `filters[].id`, use a field name from the response items below.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order, each entry `{ "id": "name", "desc": false }`. |
| `filters` | array | No | Filters, each entry `{ "id": "name", "values": ["warehouse"] }`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [{ "id": "name", "desc": false }],
  "filters": [{ "id": "name", "values": ["warehouse"] }]
}
```

## Response

`200 OK` with a page of lookup tables. See the [overview](../overview.md#pagination) for `meta`.

```json
{
  "items": [
    {
      "id": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01",
      "name": "Warehouse codes",
      "caseSensitive": false,
      "defaultValueId": 12,
      "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "roleId": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
      "creatorName": "Example Customer",
      "isOwner": true
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The lookup table id. |
| `items[].name` | string | The table name. |
| `items[].caseSensitive` | boolean | Whether value matching is case sensitive. |
| `items[].defaultValueId` | integer | The id of the default value, when one is set. |
| `items[].createdBy` | guid | The account that owns the table. Omitted for global tables. |
| `items[].roleId` | guid | The role of the owning account. |
| `items[].creatorName` | string | The display name of the owner. |
| `items[].isOwner` | boolean | Whether the table belongs to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/lookup-tables/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50,"orders":[{"id":"name","desc":false}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/lookup-tables/grid", new
{
    page = 1,
    pageSize = 50,
    orders = new[] { new { id = "name", desc = false } }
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
          "id": "name",
          "desc": false
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/grid"))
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
const response = await fetch("https://{host}/api/lookup-tables/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ page: 1, pageSize: 50, orders: [{ id: "name", desc: false }] }),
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
    "https://{host}/api/lookup-tables/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "name", "desc": False}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Lookup Tables](get-lookup-table-list.md)
- [Get a Lookup Table](get-lookup-table.md)
- [API Overview](../overview.md)
