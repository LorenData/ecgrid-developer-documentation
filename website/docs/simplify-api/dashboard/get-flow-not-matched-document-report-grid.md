---
title: "Get a Report's Flow Not Matched Documents with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Report's Flow Not Matched Documents with Filtering and Pagination

Returns a paginated list of documents visible to the authenticated caller that were rejected in the selected period because no flow matched them, newest first. The period and other report options are passed in `reportRequest`.

## Endpoint

`POST /api/dashboard/reports/flow-not-matched-grid`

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
| `reportRequest.period` | string | No | `OneDay`, `ThreeDays`, `OneWeek`, `CurrentMonth`, `PreviousMonth` or `DateRange`. When omitted, the report covers today. |
| `reportRequest.from` | string | No | First day when `period` is `DateRange`. |
| `reportRequest.to` | string | No | Last day, included, when `period` is `DateRange`. |

```json
{
  "page": 1,
  "pageSize": 50,
  "reportRequest": {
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
      "id": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
      "sender": "Acme Retail",
      "status": "Rejected",
      "error": "No flow matched this document.",
      "externalId": "PO-10045",
      "docTypeName": "Purchase Order",
      "createdOn": "2026-10-28T14:05:12Z"
    }
  ],
  "meta": { "pageNumber": 1, "pageSize": 50 }
}
```

| Field | Type | Description |
|---|---|---|
| `items[].id` | guid | The document id. |
| `items[].sender` | string | The display name of the account that sent the document. |
| `items[].status` | string | The document status. For these reports it is `Rejected`. |
| `items[].error` | string | Why the document was rejected. |
| `items[].externalId` | string | The external id of the document. |
| `items[].docTypeName` | string | The document type name. |
| `items[].createdOn` | date-time | When the document was created. |

## Errors

| Status | When |
|---|---|
| `400` | `reportRequest` is missing, or `reportRequest.period` is `DateRange` and `reportRequest.from` is missing or is not a valid date, or `reportRequest.to` is given and is not a valid date. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/dashboard/reports/flow-not-matched-grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":50,"reportRequest":{"period":"OneWeek"}}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/dashboard/reports/flow-not-matched-grid", new { page = 1, pageSize = 50, reportRequest = new { period = "OneWeek" } });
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
        "period": "OneWeek"
      }
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/flow-not-matched-grid"))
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
const response = await fetch("https://{host}/api/dashboard/reports/flow-not-matched-grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ page: 1, pageSize: 50, reportRequest: { period: "OneWeek" } }),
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
    "https://{host}/api/dashboard/reports/flow-not-matched-grid",
    headers={"Authorization": "Bearer {token}"},
    json={"page": 1, "pageSize": 50, "reportRequest": {"period": "OneWeek"}},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flow Not Matched Count](get-flow-not-matched-document-report.md)
- [Download Flow Not Matched Report](download-flow-not-matched-report.md)
- [API Overview](../overview.md)
