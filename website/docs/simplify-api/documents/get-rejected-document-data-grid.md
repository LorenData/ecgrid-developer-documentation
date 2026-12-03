---
title: "Get Rejected Documents with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Rejected Documents with Filtering and Pagination

Returns a paginated list of rejected documents sent by the authenticated caller's account. Pass `rejectType` to narrow to one rejection reason; otherwise documents rejected because no flow matched are excluded. Filter values and the global filter are search words matched against external ID, document type name and extracted values.

## Endpoint

`POST /api/docs/rejected-grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `rejectType` | string | No | The rejection reason: `FlowNotMatched`, `ConditionFailed`, `PartnerNotFound`, `SystemError` or `CertificationProgramMismatch`. Not case-sensitive. An unrecognized value is treated like no reason: all rejected documents except `FlowNotMatched` are returned. |

## Request Body

Pagination is described in [Pagination](../overview.md#pagination). Sorting: `orders[].id` can be `id`, `createdOn`, `externalId` or `docTypeName`. Search: every entry of `filters[].values`, and `globalFilter`, is used as a search word; a document must contain all the words. The `id` of a filter is not used.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. Default 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `orders` | array | No | Sort order. Each item has `id` and `desc`. |
| `filters` | array | No | Search words, each item with `id` and `values`. |
| `globalFilter` | string | No | A search word applied together with the filters. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [{ "id": "createdOn", "desc": true }],
  "globalFilter": "PO-10045"
}
```

## Response

`200 OK` with one page of documents. The response has the `{ "items": [...], "meta": {...} }` shape described in [Pagination](../overview.md#pagination); the table lists the fields of each item.

```json
{
  "items": [
    {
      "id": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
      "stepName": "Receive Documents",
      "actionAlias": "simplify-api-receive-documents",
      "integrationId": "simplify-api",
      "extractedValues": [{ "qualifier": "PO", "value": "PO-10045" }],
      "externalId": "PO-10045",
      "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab",
      "docTypeName": "Purchase Order",
      "status": "Rejected",
      "createdOn": "2026-10-28T14:05:12Z",
      "internalTesting": false
    }
  ],
  "meta": { "pageNumber": 1, "pageSize": 50 }
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The document id. |
| `items[].stepName` | string | A readable name of the step that received the document. |
| `items[].actionAlias` | string | The action alias of the step. |
| `items[].integrationId` | string | The integration of the step. |
| `items[].extractedValues` | array | Values extracted from the rejected document. |
| `items[].extractedValues[].qualifier` | string | The kind of value. |
| `items[].extractedValues[].value` | string | The value. |
| `items[].externalId` | string | The external id. |
| `items[].docTypeId` | guid | The document type id. |
| `items[].docTypeName` | string | The document type name. |
| `items[].status` | string | The document status. Always `Rejected`. |
| `items[].createdOn` | date-time | When the document was created. |
| `items[].internalTesting` | boolean | Whether the document is an internal test. |
| `items[].parentId` | guid | The id of the document this one was split from, if any. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs/rejected-grid?rejectType=SystemError" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50,"globalFilter":"PO-10045"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/docs/rejected-grid?rejectType=SystemError", new { page = 1, pageSize = 50, globalFilter = "PO-10045" });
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
      "globalFilter": "PO-10045"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/rejected-grid?rejectType=SystemError"))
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
const response = await fetch("https://{host}/api/docs/rejected-grid?rejectType=SystemError", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ page: 1, pageSize: 50, globalFilter: "PO-10045" }),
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
    "https://{host}/api/docs/rejected-grid?rejectType=SystemError",
    headers={"Authorization": "Bearer {token}"},
    json={"page": 1, "pageSize": 50, "globalFilter": "PO-10045"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Reprocess a Rejected Document](rerun-rejected-document.md)
- [Reprocess Documents in Bulk](bulk-action-reject-document.md)
- [API Overview](../overview.md)
