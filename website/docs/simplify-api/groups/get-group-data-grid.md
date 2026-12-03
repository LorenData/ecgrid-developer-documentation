---
title: "Get Groups with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Groups with Filtering and Pagination

Returns a paginated list of groups owned by the authenticated caller's account, each with the number of users assigned to it. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/groups/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `GroupRead` |

## Request Body

See [Pagination](../overview.md#pagination) for paging, sorting and filtering.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | The page number, starting at 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order. Each entry has `id` (a response field name) and `desc` (`true` for descending). |
| `filters` | array | No | Filters. Each entry has `id` (a response field name) and `values` (the values to match). |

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
      "id": "name",
      "values": [
        "Order"
      ]
    }
  ]
}
```

## Response

`200 OK` with one page of items. The response has `items` and `meta`; see [Pagination](../overview.md#pagination) for `meta`.

```json
{
  "items": [
    {
      "id": "2b4d6f80-1a3c-4e5f-9a7b-8c9d0e1f2a3b",
      "alias": "order_clerks",
      "name": "Order clerks",
      "assigneeCount": 3
    }
  ],
  "meta": {
    "pageCount": 1,
    "totalItemCount": 1,
    "pageNumber": 1,
    "pageSize": 50,
    "hasPreviousPage": false,
    "hasNextPage": false,
    "isFirstPage": true,
    "isLastPage": true,
    "firstItemOnPage": 1,
    "lastItemOnPage": 1
  }
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The group id. |
| `items[].alias` | string | A short name generated from the group name. |
| `items[].name` | string | The group name. |
| `items[].assigneeCount` | integer | The number of users assigned to the group. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/groups/grid" \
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
      "id": "name",
      "values": [
        "Order"
      ]
    }
  ]
}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/groups/grid", new
{
    page = 1,
    pageSize = 50,
    orders = new[] { new { id = "name", desc = false } },
    filters = new[] { new { id = "name", values = new[] { "Order" } } }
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
          "id": "name",
          "values": [
            "Order"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/groups/grid"))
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
const response = await fetch("https://{host}/api/groups/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "name", desc: false }],
    filters: [{ id: "name", values: ["Order"] }],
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
    "https://{host}/api/groups/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "name", "desc": False}],
        "filters": [{"id": "name", "values": ["Order"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Groups](get-group-list.md)
- [Get a Group](get-group.md)
- [API Overview](../overview.md)
