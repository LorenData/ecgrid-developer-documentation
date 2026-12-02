---
title: "Get Global Counters with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Global Counters with Filtering and Pagination

Returns a paginated list of global counters visible to the authenticated caller: its own, its reseller's and those provided by the platform. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/global-counters/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `GlobalCounterRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | The 1-based page number. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sorting. Each entry has `id` (a field name of the response items) and `desc` (true for descending). See [Pagination](../overview.md#pagination). |
| `filters` | array | No | Filters. Each entry has `id` (a field name of the response items) and `values` (the allowed values). See [Pagination](../overview.md#pagination). |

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

`200 OK` with a page of counters. The counters are in `items`; `meta` describes the page.

```json
{
  "items": [
    {
      "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
      "name": "InvoiceNumber",
      "current": 1,
      "increaseBy": 1,
      "format": "D6",
      "creatorName": "Example Corp",
      "isOwner": true
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The counter id. |
| `items[].name` | string | The counter name. |
| `items[].current` | integer | The current counter value. |
| `items[].increaseBy` | integer | How much the counter grows each time it is used. |
| `items[].format` | string | The number format used when the counter value is written, such as `D1`. |
| `items[].creatorName` | string | The display name of the owner of the counter. Counters provided by the platform show the host name. |
| `items[].isOwner` | boolean | Whether the counter belongs to the authenticated caller's account. |
| `meta` | object | Paging information. See [Pagination](../overview.md#pagination). |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/global-counters/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page": 1, "pageSize": 50, "orders": [{"id": "name", "desc": false}], "filters": []}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/global-counters/grid", new { page = 1, pageSize = 50, orders = new[] { new { id = "name", desc = false } }, filters = new object[0] });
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/global-counters/grid"))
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
const response = await fetch("https://{host}/api/global-counters/grid", {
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
    "https://{host}/api/global-counters/grid",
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

- [List Global Counters](get-global-counter-list.md)
- [Create a Global Counter](create-global-counter.md)
- [API Overview](../overview.md)
