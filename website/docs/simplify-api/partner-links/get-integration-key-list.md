---
title: "Get a Partner Link's Integration Keys with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Partner Link's Integration Keys with Filtering and Pagination

Returns a paginated list of the integration keys of a partner link owned by the authenticated caller's account, grouped by document type, with the partner XPath configured for each document type. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/partner-links/{id}/keys/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `PartnerLinkRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner link. |

## Request Body

Pagination is described in [Pagination](../overview.md#pagination). `orders[].id` and `filters[].id` are field names of the returned items, for example `docTypeName`.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. Default 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order. Each item has `id` and `desc`. |
| `filters` | array | No | Filters. Each item has `id` and `values`. |

```json
{
  "page": 1,
  "pageSize": 50
}
```

## Response

`200 OK` with one page of document types. The response has the `{ "items": [...], "meta": {...} }` shape described in [Pagination](../overview.md#pagination); the table lists the fields of each item.

```json
{
  "items": [
    {
      "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab",
      "docTypeName": "Purchase Order",
      "keys": ["NWT-001", "NWT-002"],
      "partnerXpath": "/Order/Buyer/Id"
    }
  ],
  "meta": { "pageNumber": 1, "pageSize": 50 }
}
```

| Field | Type | Description |
|---|---|---|
| `items[].docTypeId` | guid | The document type id. |
| `items[].docTypeName` | string | The document type name. |
| `items[].keys` | array | The integration keys of this link for the document type. |
| `items[].partnerXpath` | string | The XPath that reads the partner key from documents of this type. Omitted when none is configured. |

## Errors

| Status | When |
|---|---|
| `404` | The link does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/partner-links/{id}/keys/list" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/partner-links/{linkId}/keys/list", new { page = 1, pageSize = 50 });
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
      "pageSize": 50
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links/{id}/keys/list"))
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
const response = await fetch("https://{host}/api/partner-links/{id}/keys/list", {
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
    "https://{host}/api/partner-links/{id}/keys/list",
    headers={"Authorization": "Bearer {token}"},
    json={"page": 1, "pageSize": 50},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update Integration Keys of a Partner Link](add-integration-key.md)
- [Get a Partner Link](get-partner-link.md)
- [API Overview](../overview.md)
