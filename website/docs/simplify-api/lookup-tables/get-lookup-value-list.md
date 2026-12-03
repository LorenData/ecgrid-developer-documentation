---
title: "Get Lookup Values with Field Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Lookup Values with Field Filtering and Pagination

Returns a paginated list of values of a lookup table visible to the authenticated caller. Supports filtering and sorting by the fields of the result; a filter on `value` matches the value only, not the name.

## Endpoint

`POST /api/lookup-tables/{tableId}/values/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `LookupTableRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `tableId` | guid | Yes | The id of the lookup table. |

## Request Body

Paging, sorting and filtering follow the shared [Pagination](../overview.md#pagination) rules. In `orders[].id` and `filters[].id`, use a field name from the response items below.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order, each entry `{ "id": "name", "desc": false }`. |
| `filters` | array | No | Filters, each entry `{ "id": "name", "values": ["WH"] }`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [{ "id": "name", "desc": false }]
}
```

## Response

`200 OK` with a page of values. See the [overview](../overview.md#pagination) for `meta`.

```json
{
  "items": [
    {
      "id": 12,
      "name": "WH-1",
      "value": "Dallas",
      "description": "Main warehouse",
      "lookupTableId": "3f1a7c52-8d4e-4b6a-9c10-2e5f7a8b9c01"
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | integer | The value id. |
| `items[].name` | string | The value name. |
| `items[].value` | string | The value. |
| `items[].description` | string | Free-text description. |
| `items[].lookupTableId` | guid | The table the value belongs to. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/lookup-tables/{tableId}/values/list" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/lookup-tables/{tableId}/values/list", new
{
    page = 1,
    pageSize = 50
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
      "pageSize": 50
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/lookup-tables/{tableId}/values/list"))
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
const response = await fetch("https://{host}/api/lookup-tables/{tableId}/values/list", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ page: 1, pageSize: 50 }),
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
    "https://{host}/api/lookup-tables/{tableId}/values/list",
    headers={"Authorization": "Bearer {token}"},
    json={"page": 1, "pageSize": 50},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Lookup Values with Filtering and Pagination](get-lookup-value-data-grid.md)
- [Create a Lookup Value](create-lookup-value.md)
- [API Overview](../overview.md)
