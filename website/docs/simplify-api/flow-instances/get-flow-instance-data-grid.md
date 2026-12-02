---
title: "Get Flow Runs with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Flow Runs with Filtering and Pagination

Returns a paginated list of flow runs visible to the authenticated caller, excluding flow runs of removed flows. Pass `globalFilter` to search by text or identifier. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/flow-instances/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowInstanceRead` |

## Request Body

Paged request, see [Pagination](../overview.md#pagination).

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Number of items per page. |
| `orders[]` | array | No | Sort order. Each entry has `id` (a response field name) and `desc` (`true` for descending). |
| `filters[]` | array | No | Filters. Each entry has `id` and `values[]`. Supported ids: `status`, `integrationStatuses`, `flowId`, `partnerId`, `triggerDocTypeId`, `actionDocTypeIds`, `createdOn` (first value is the start, second value the end of the period), `identifiers`, `isReprocessed`. |
| `globalFilter` | string | No | Free text search. |

```json
{
  "page": 1,
  "pageSize": 20,
  "orders": [{ "id": "createdOn", "desc": true }],
  "filters": [
    { "id": "status", "values": ["Failed"] },
    { "id": "createdOn", "values": ["2026-10-01T00:00:00Z", "2026-10-31T23:59:59Z"] }
  ]
}
```

## Response

`200 OK` with a page of flow runs: `{ "items": [...], "meta": {...} }`. The `meta` object is described in the [overview](../overview.md#pagination).

```json
{
  "items": [
    {
      "id": "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
      "sender": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "flowName": "Shopify orders to NetSuite",
      "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
      "createdOn": "2026-10-05T08:00:00Z",
      "modifiedOn": "2026-10-05T08:00:12Z",
      "status": "Completed",
      "identifiers": ["PO-1001"],
      "documents": [],
      "integrationStatuses": [],
      "isDeletedFlow": false,
      "isCertificationProgram": false,
      "isReprocessed": false
    }
  ],
  "meta": {}
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The flow run id. |
| `items[].sender` | string | The account the flow run belongs to. |
| `items[].flowName` | string | The flow name. |
| `items[].flowId` | guid | The flow. |
| `items[].partnerId` | guid | The partner, if any. |
| `items[].partnerName` | string | The partner name. |
| `items[].createdOn` | date-time | When the flow run started. |
| `items[].modifiedOn` | date-time | When the flow run last changed. |
| `items[].status` | string | `Pending`, `Failed`, `FailureResolved`, `Completed` or `PartialSuccess`. |
| `items[].extractedValues` | string | Extracted values, comma separated. |
| `items[].identifiers` | array | The extracted values as a list. |
| `items[].documents` | array | The documents of the flow run, excluding pending ones, ordered by id. |
| `items[].documents[].id` | guid | The document id. |
| `items[].documents[].stepName` | string | A readable name of the step. |
| `items[].documents[].actionAlias` | string | The action the step performs. |
| `items[].documents[].actionType` | string | The action type, such as `Trigger` or `Action`. |
| `items[].documents[].actionVerb` | string | The action verb, such as `Send`. |
| `items[].documents[].integrationId` | string | The integration the step uses. |
| `items[].documents[].externalId` | string | The id of the document in the connected system. |
| `items[].documents[].docTypeId` | guid | The document type. |
| `items[].documents[].docTypeName` | string | The document type name. |
| `items[].documents[].formatType` | string | The document format. |
| `items[].documents[].status` | string | The document status. |
| `items[].documents[].integrationStatus` | string | The status reported by the connected system. |
| `items[].documents[].ediStatus` | string | The EDI acknowledgement status. |
| `items[].documents[].createdOn` | date-time | When the document was created. |
| `items[].documents[].modifiedOn` | date-time | When the document last changed. |
| `items[].documents[].fileSize` | integer | Size of the document file in bytes. |
| `items[].documents[].hasAck` | boolean | Whether an acknowledgement exists. |
| `items[].documents[].hasContent` | boolean | Whether the document has content. |
| `items[].documents[].hasResponse` | boolean | Whether the connected system returned a response file. |
| `items[].documents[].hasMappingLog` | boolean | Whether a mapping log exists. |
| `items[].documents[].isDeleted` | boolean | Whether the step of the document was deleted. |
| `items[].documents[].extractedValues` | array | Extracted values of the document. |
| `items[].documents[].parentId` | guid | The document this one comes from, if any. |
| `items[].documents[].flowStepId` | guid | The flow step. |
| `items[].integrationStatuses` | array | The integration statuses of the documents. |
| `items[].triggerDocTypeId` | guid | The document type of the trigger step. |
| `items[].actionDocTypeIds` | array | The document types of the send steps. |
| `items[].isDeletedFlow` | boolean | Whether the flow was deleted. Always `false` in this list. |
| `items[].isCertificationProgram` | boolean | Whether the flow is used by a certification program. |
| `items[].isReprocessed` | boolean | Whether the flow run was reprocessed. |

Some additional internal fields (`documentsJson`, `extractedValueSort`) may also be present.

## Errors

No endpoint-specific errors.

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":20,"filters":[{"id":"status","values":["Failed"]}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flow-instances/grid", new
{
    page = 1,
    pageSize = 20,
    filters = new[] { new { id = "status", values = new[] { "Failed" } } }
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
            "Failed"
          ]
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/grid"))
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
const response = await fetch("https://{host}/api/flow-instances/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 20,
    filters: [{ id: "status", values: ["Failed"] }],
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
    "https://{host}/api/flow-instances/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 20,
        "filters": [{"id": "status", "values": ["Failed"]}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flow Runs of Removed Flows with Filtering and Pagination](get-removed-flow-instance-data-grid.md)
- [Export Flow Runs](export-flow-instance.md)
- [List Flow Run Audit Events](get-flow-instance-audit-list.md)
- [API Overview](../overview.md)
