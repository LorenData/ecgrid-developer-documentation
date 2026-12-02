---
title: "Get Partner Links with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Partner Links with Filtering and Pagination

Returns a paginated list of the partner links owned by the authenticated caller's account, with their integration keys. Filtering by partner name also matches integration keys. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/partner-links/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `PartnerLinkRead` |

## Request Body

Pagination is described in [Pagination](../overview.md#pagination). `orders[].id` and `filters[].id` are field names of the returned items, for example `partnerName` or `caseSensitive`.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. Default 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order. Each item has `id` and `desc`. |
| `filters` | array | No | Filters. Each item has `id` and `values`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [{ "id": "partnerName", "desc": false }],
  "filters": [{ "id": "partnerName", "values": ["north"] }]
}
```

## Response

`200 OK` with one page of links. The response has the `{ "items": [...], "meta": {...} }` shape described in [Pagination](../overview.md#pagination); the table lists the fields of each item.

```json
{
  "items": [
    {
      "id": "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
      "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "partnerId": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
      "partnerName": "Northwind Traders",
      "defaultIntegrationKey": "K7hD2mQx",
      "caseSensitive": true,
      "keys": ["NWT-001", "NWT-002"]
    }
  ],
  "meta": { "pageNumber": 1, "pageSize": 50 }
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The link id. |
| `items[].createdBy` | guid | The account that owns the link. |
| `items[].partnerId` | guid | The trading partner. |
| `items[].partnerName` | string | The trading partner's display name. |
| `items[].defaultIntegrationKey` | string | The partner's own integration key, if it has one. |
| `items[].caseSensitive` | boolean | Whether integration keys are matched with exact upper and lower case. |
| `items[].keys` | array | The integration keys of this link, across all document types, without duplicates. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/partner-links/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50,"filters":[{"id":"partnerName","values":["north"]}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/partner-links/grid", new { page = 1, pageSize = 50, filters = new[] { new { id = "partnerName", values = new[] { "north" } } } });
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
      "filters": [
        {
          "id": "partnerName",
          "values": [
            "north"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links/grid"))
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
const response = await fetch("https://{host}/api/partner-links/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    filters: [{ id: "partnerName", values: ["north"] }],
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
    "https://{host}/api/partner-links/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "filters": [{"id": "partnerName", "values": ["north"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Partner Link](get-partner-link.md)
- [Create a Partner Link](create-partner-link.md)
- [API Overview](../overview.md)
