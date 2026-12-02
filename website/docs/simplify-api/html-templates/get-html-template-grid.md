---
title: "Get HTML Templates with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get HTML Templates with Filtering and Pagination

Returns a paginated list of the HTML templates of one document type visible to the authenticated caller. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/html-templates/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `HtmlTemplateRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |

## Request Body

Use the field names of the response items as `id` in `orders` and `filters`.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. Default 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order. Each item has `id` (a field of the returned items) and `desc` (boolean). |
| `filters` | array | No | Filters. Each item has `id` (a field of the returned items) and `values` (array of strings). |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [
    {
      "id": "templateName",
      "desc": false
    }
  ],
  "filters": []
}
```

## Response

`200 OK` with a page of templates.

```json
{
  "items": [
    {
      "id": "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e8f",
      "templateName": "Invoice layout",
      "description": "Printable invoice.",
      "docTypeName": "Invoice",
      "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
      "createdBy": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
      "isOwner": true,
      "level": "Customer"
    }
  ],
  "meta": {
    "pageCount": 1,
    "totalItemCount": 1,
    "pageNumber": 1,
    "pageSize": 50,
    "hasPreviousPage": false,
    "hasNextPage": false
  }
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The id of the template. |
| `items[].templateName` | string | The template name. |
| `items[].description` | string | The template description. |
| `items[].docTypeName` | string | The name of the document type. |
| `items[].docTypeId` | guid | The id of the document type. |
| `items[].createdBy` | guid | The id of the user who owns the template. Not present for global templates. |
| `items[].isOwner` | boolean | Whether the template belongs to the caller's account. |
| `items[].level` | string | Who owns the template: `Global`, `Reseller` or `Customer`. |
| `meta` | object | Paging details. See the [Pagination](../overview.md#pagination) section of the overview. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/html-templates/grid?docTypeId={docTypeId}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page": 1, "pageSize": 50, "orders": [{"id": "templateName", "desc": false}], "filters": []}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/html-templates/grid?docTypeId={docTypeId}", new { page = 1, pageSize = 50, orders = new[] { new { id = "templateName", desc = false } }, filters = new object[0] });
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
          "id": "templateName",
          "desc": false
        }
      ],
      "filters": []
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/html-templates/grid?docTypeId={docTypeId}"))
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
const response = await fetch("https://{host}/api/html-templates/grid?docTypeId={docTypeId}", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "templateName", desc: false }],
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
    "https://{host}/api/html-templates/grid?docTypeId={docTypeId}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "templateName", "desc": False}],
        "filters": [],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List HTML Templates](get-html-template-list.md)
- [Create an HTML Template](create-html-template.md)
- [API Overview](../overview.md)
