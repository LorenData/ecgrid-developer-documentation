---
title: "Get Archived Documents with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Archived Documents with Filtering and Pagination

Returns a paginated list of archived documents visible to the authenticated caller. Filter by flow, partner, status, creation date range or identifiers, or pass `globalFilter` to search identifiers. Supports sorting by the fields of the result.

## Endpoint

`POST /api/flow-instances/archived-documents-grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Request Body

Paged request, see [Pagination](../overview.md#pagination).

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Number of items per page. |
| `orders[]` | array | No | Sort order. Each entry has `id` (a response field name) and `desc` (`true` for descending). |
| `filters[]` | array | No | Filters. Each entry has `id` and `values[]`. Supported ids: `flowId`, `partnerId`, `status` (any number of values), `createdOn` (first value is the start, second value the end of the period) and `identifiers`. |
| `globalFilter` | string | No | Free text searched in the external id and extracted values of the documents. |

```json
{
  "page": 1,
  "pageSize": 20,
  "orders": [{ "id": "createdOn", "desc": true }],
  "filters": [{ "id": "status", "values": ["Completed"] }],
  "globalFilter": "PO-1001"
}
```

## Response

`200 OK` with a page of archived documents: `{ "items": [...], "meta": {...} }`. The `meta` object is described in the [overview](../overview.md#pagination).

```json
{
  "items": [
    {
      "id": "3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c",
      "flowInstanceId": "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
      "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
      "flowName": "Shopify orders to NetSuite",
      "status": "Completed",
      "createdOn": "2026-09-01T10:15:00Z",
      "externalId": "1001",
      "partnerId": "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a",
      "partnerName": "Contoso",
      "extractedValues": [{ "id": 1, "qualifier": "PO", "value": "PO-1001" }],
      "identifiers": ["PO-1001"]
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The archived document id. |
| `items[].flowInstanceId` | guid | The flow run the document belonged to. |
| `items[].flowId` | guid | The flow. |
| `items[].flowName` | string | The flow name. |
| `items[].status` | string | The flow run status: `Pending`, `Failed`, `FailureResolved`, `Completed` or `PartialSuccess`. |
| `items[].createdOn` | date-time | When the document was created. |
| `items[].externalId` | string | The id of the document in the source system. |
| `items[].partnerId` | guid | The partner, if any. |
| `items[].partnerName` | string | The partner display name. |
| `items[].extractedValues` | array | Values extracted from the document. Each has `id`, `qualifier`, `value` and `docTypeId`. |
| `items[].identifiers` | array | Identifier strings of the document. |

## Errors

No endpoint-specific errors.

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/archived-documents-grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":20,"filters":[{"id":"status","values":["Completed"]}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flow-instances/archived-documents-grid", new
{
    page = 1,
    pageSize = 20,
    filters = new[] { new { id = "status", values = new[] { "Completed" } } }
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
      "pageSize": 20,
      "filters": [
        {
          "id": "status",
          "values": [
            "Completed"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/archived-documents-grid"))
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
const response = await fetch("https://{host}/api/flow-instances/archived-documents-grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 20,
    filters: [{ id: "status", values: ["Completed"] }],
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
    "https://{host}/api/flow-instances/archived-documents-grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 20,
        "filters": [{"id": "status", "values": ["Completed"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md)
- [Get Flow Run and Document Counts](get-documents-counts.md)
- [API Overview](../overview.md)
