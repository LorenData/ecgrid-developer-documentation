---
title: "Get Custom Processes with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Custom Processes with Filtering and Pagination

Returns a paginated list of custom processes visible to the authenticated caller: all of them for a host, otherwise enabled ones available to the caller's account plus the caller's own disabled ones. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/custom-processes/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CustomProcessRead` |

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
      "id": "className",
      "desc": false
    }
  ],
  "filters": [
    {
      "id": "enabled",
      "values": [
        "true"
      ]
    }
  ]
}
```

## Response

`200 OK` with a page of custom processes.

```json
{
  "items": [
    {
      "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
      "className": "AddShipToAddress",
      "enabled": false,
      "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
      "docTypeName": "Purchase Order",
      "hasClassPath": true,
      "hasExe": false,
      "isOwner": true,
      "creator": "Alex Morgan",
      "creatorLevel": "Mine",
      "recipients": [
        {
          "name": "Dev Team",
          "email": "dev@example.com"
        }
      ],
      "status": "WaitingForApprove",
      "hasTestFile": true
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
| `items[].id` | guid | The id of the custom process. |
| `items[].className` | string | The class name of the process. |
| `items[].enabled` | boolean | Whether the process is enabled. |
| `items[].docTypeId` | guid | The id of the document type. |
| `items[].docTypeName` | string | The name of the document type. |
| `items[].hasClassPath` | boolean | Whether a source file is stored. |
| `items[].hasExe` | boolean | Whether a compiled file is stored. |
| `items[].isOwner` | boolean | Whether the process belongs to the caller's account. |
| `items[].creator` | string | Display name of the creator. |
| `items[].creatorLevel` | string | `Mine`, `Global`, `Reseller` or `Customer`. |
| `items[].rejectReason` | string | The reason given when the process was rejected. |
| `items[].recipients` | array | People notified about this process. |
| `items[].recipients[].name` | string | Recipient name. |
| `items[].recipients[].email` | string | Recipient email address. |
| `items[].status` | string | One of `WaitingForApprove`, `Approved`, `Rejected`. |
| `items[].hasTestFile` | boolean | Whether a test file is stored. |
| `meta` | object | Paging details. See the [Pagination](../overview.md#pagination) section of the overview. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/custom-processes/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page": 1, "pageSize": 50, "orders": [{"id": "className", "desc": false}], "filters": [{"id": "enabled", "values": ["true"]}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/custom-processes/grid", new { page = 1, pageSize = 50, orders = new[] { new { id = "className", desc = false } }, filters = new[] { new { id = "enabled", values = new[] { "true" } } } });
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
          "id": "className",
          "desc": false
        }
      ],
      "filters": [
        {
          "id": "enabled",
          "values": [
            "true"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-processes/grid"))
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
const response = await fetch("https://{host}/api/custom-processes/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    orders: [{ id: "className", desc: false }],
    filters: [{ id: "enabled", values: ["true"] }],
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
    "https://{host}/api/custom-processes/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "orders": [{"id": "className", "desc": False}],
        "filters": [{"id": "enabled", "values": ["true"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Enabled Custom Processes](get-custom-process-list.md)
- [Create a Custom Process](create-custom-process.md)
- [API Overview](../overview.md)
