---
title: "Get Personal Access Tokens with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Personal Access Tokens with Filtering and Pagination

Returns a paginated list of the personal access tokens owned by the authenticated caller. Revoked tokens are not listed, and tokens expired for more than 30 days drop off the list. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/personal-access-tokens/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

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
      "id": "createdOn",
      "desc": true
    }
  ],
  "filters": [
    {
      "id": "name",
      "values": [
        "Build server"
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
      "id": "4c5d6e7f-8091-4a2b-b3c4-d5e6f7a8b9c0",
      "name": "Build server",
      "tokenHint": "a1b2c3",
      "createdOn": "2026-10-01T08:30:00Z",
      "expiresOn": "2027-10-01T00:00:00Z",
      "status": "Active"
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
| `items[].id` | guid | The token id. |
| `items[].name` | string | The token name. |
| `items[].tokenHint` | string | A short hint to recognize the token. The token itself is never shown again. |
| `items[].createdOn` | date-time | When the token was created. |
| `items[].expiresOn` | date-time | When the token expires. Omitted when it does not expire. |
| `items[].lastUsedOn` | date-time | When the token was last used. |
| `items[].status` | string | `Active` or `Expired`. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/personal-access-tokens/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
  "page": 1,
  "pageSize": 50,
  "orders": [
    {
      "id": "createdOn",
      "desc": true
    }
  ],
  "filters": [
    {
      "id": "name",
      "values": [
        "Build server"
      ]
    }
  ]
}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/personal-access-tokens/grid", new
{
    page = 1,
    pageSize = 50,
    orders = new[] { new { id = "createdOn", desc = true } },
    filters = new[] { new { id = "name", values = new[] { "Build server" } } }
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
          "id": "createdOn",
          "desc": true
        }
      ],
      "filters": [
        {
          "id": "name",
          "values": [
            "Build server"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/personal-access-tokens/grid"))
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
const response = await fetch("https://{host}/api/personal-access-tokens/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "createdOn", desc: true }],
    filters: [{ id: "name", values: ["Build server"] }],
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
    "https://{host}/api/personal-access-tokens/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "createdOn", "desc": True}],
        "filters": [{"id": "name", "values": ["Build server"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Personal Access Token](get-personal-access-token.md)
- [Create a Personal Access Token](create-personal-access-token.md)
- [API Overview](../overview.md)
