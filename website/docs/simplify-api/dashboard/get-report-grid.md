---
title: "Get a Report's Documents with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Report's Documents with Filtering and Pagination

Returns a paginated list of the documents behind a dashboard report visible to the authenticated caller. The `reportType`, period and other report options are passed in `reportRequest`. Returns 400 for an unsupported report type.

## Endpoint

`POST /api/dashboard/reports/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Request Body

Pagination is described in [Pagination](../overview.md#pagination). Only `page` and `pageSize` are used here; `orders` and `filters` are ignored and the rows come back in a fixed order.

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. Default 1. |
| `pageSize` | integer | No | Items per page. Default 50, maximum 100. |
| `reportRequest` | object | No | The report to run. See the fields below. |
| `reportRequest.userId` | guid | No | Run the report for another user. Only allowed if the authenticated caller may act on that user's behalf. |
| `reportRequest.partnerId` | guid | No | Only include documents of this trading partner. |
| `reportRequest.period` | string | No | `OneDay`, `ThreeDays`, `OneWeek`, `CurrentMonth`, `PreviousMonth` or `DateRange`. When omitted, the report covers today. |
| `reportRequest.reportType` | string | Yes | `UnAcknowledged`, `Pending`, `InboundFailed`, `OutboundFailed`, `Completed`, `HasPartner`, `HasIntegration`, `TotalKCs` or `NoTransformationKCs`. Any other value is rejected with `400`. |
| `reportRequest.date` | string | No | A single day, such as `2026-10-29`. When set, the period is not used. |
| `reportRequest.integrationId` | string | No | Only include documents of this integration. Empty or `all` means no filter. |
| `reportRequest.from` | string | No | First day when `period` is `DateRange`. |
| `reportRequest.to` | string | No | Last day, included, when `period` is `DateRange`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "reportRequest": {
    "reportType": "Completed",
    "period": "OneWeek"
  }
}
```

## Response

`200 OK` with one page of documents. The response has the `{ "items": [...], "meta": {...} }` shape described in [Pagination](../overview.md#pagination); the table lists the fields of each item.

```json
{
  "items": [
    {
      "flowInstanceId": "3f2b8c1e-7a4d-4e5b-9c10-2d6e8f0a1b34",
      "docTypeName": "Purchase Order",
      "sender": "Acme Retail",
      "partner": "Northwind Traders",
      "flowName": "Shopify orders to NetSuite",
      "integration": "shopify",
      "createdOn": "2026-10-28T14:05:12Z",
      "flowInstanceStatus": "Completed",
      "identifiers": [
        { "id": 1201, "qualifier": "PO", "value": "PO-10045", "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab" }
      ],
      "fileSize": 2048
    }
  ],
  "meta": { "pageNumber": 1, "pageSize": 50 }
}
```

| Field | Type | Description |
|---|---|---|
| `items[].flowInstanceId` | guid | The flow run the document belongs to. |
| `items[].docTypeName` | string | The document type name. |
| `items[].sender` | string | The display name of the account that sent the document. |
| `items[].partner` | string | The trading partner, if any. |
| `items[].flowName` | string | The name of the flow. |
| `items[].integration` | string | The integration of the flow step, such as `shopify`. |
| `items[].integrationStatus` | string | The EDI acknowledgement status code, such as `A`, `R` or `EX` (expecting acknowledgement). Empty for non-EDI documents. |
| `items[].createdOn` | date-time | When the document was created. |
| `items[].flowInstanceStatus` | string | The status of the flow run: `Pending`, `Failed`, `FailureResolved`, `Completed` or `PartialSuccess`. |
| `items[].identifiers` | array | Values extracted from the document, such as an order number. |
| `items[].identifiers[].id` | integer | The id of the extracted value. |
| `items[].identifiers[].qualifier` | string | The kind of value, such as `PO`. |
| `items[].identifiers[].value` | string | The extracted value. |
| `items[].identifiers[].docTypeId` | guid | The document type the value belongs to. |
| `items[].fileSize` | integer | The size of the document content. |

## Errors

| Status | When |
|---|---|
| `400` | The report type is not supported. Use one of the values listed for `reportRequest.reportType`. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/dashboard/reports/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50,"reportRequest":{"reportType":"Completed","period":"OneWeek"}}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/dashboard/reports/grid", new { page = 1, pageSize = 50, reportRequest = new { reportType = "Completed", period = "OneWeek" } });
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
      "reportRequest": {
        "reportType": "Completed",
        "period": "OneWeek"
      }
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/grid"))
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
const response = await fetch("https://{host}/api/dashboard/reports/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    page: 1,
    pageSize: 50,
    reportRequest: { reportType: "Completed", period: "OneWeek" },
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
    "https://{host}/api/dashboard/reports/grid",
    headers={"Authorization": "Bearer {token}"},
    json={
        "page": 1,
        "pageSize": 50,
        "reportRequest": {"reportType": "Completed", "period": "OneWeek"},
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Dashboard Report Documents](get-report-detail.md)
- [Download Dashboard Report Documents](download-report.md)
- [API Overview](../overview.md)
