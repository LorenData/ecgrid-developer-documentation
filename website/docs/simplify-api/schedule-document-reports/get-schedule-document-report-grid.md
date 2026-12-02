---
title: "Get Scheduled Document Reports with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Scheduled Document Reports with Filtering and Pagination

Returns a paginated list of the scheduled document reports of the authenticated caller's account. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/schedule-document-reports/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ScheduleDocumentReportRead` |

## Request Body

Paged request, see [Pagination](../overview.md#pagination).

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Number of items per page. |
| `orders[]` | array | No | Sort order. Each entry has `id` (a response field name) and `desc` (`true` for descending). |
| `filters[]` | array | No | Filters. Each entry has `id` (a response field name) and `values[]`. |

```json
{
  "page": 1,
  "pageSize": 20,
  "orders": [{ "id": "createdOn", "desc": true }]
}
```

## Response

`200 OK` with a page of reports: `{ "items": [...], "meta": {...} }`. The `meta` object is described in the [overview](../overview.md#pagination).

```json
{
  "items": [
    {
      "id": "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
      "name": "Daily orders",
      "enabled": true,
      "createdOn": "2026-10-29T09:00:00Z",
      "direction": "Income",
      "reportFrequency": "Daily",
      "dateRange": 0,
      "interval": 0,
      "businessDaysOnly": true,
      "includeIntegrationStatusChanges": false,
      "filterConfig": "{\"filters\":[]}",
      "emailConfig": {
        "subject": "Daily orders report",
        "excludeOwnerEmail": false,
        "recipients": [{ "name": "Ops team", "email": "ops@example.com" }]
      },
      "attachmentConfig": {
        "includedFields": ["flowName", "status"],
        "fileNamePattern": "orders-{date}",
        "fileExtension": "csv"
      },
      "timeConfig": { "deliveryHour": 7, "timeZoneId": "America/New_York" }
    }
  ],
  "meta": {}
}
```

Each item has the fields listed in [Create Scheduled Document Report](create-schedule-document-report.md#response).

## Errors

| Status | When |
|---|---|
| `400` | An `orders[].id` or `filters[].id` is not a field of the result, or a filter value does not fit its field. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/schedule-document-reports/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":20}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/schedule-document-reports/grid", new { page = 1, pageSize = 20 });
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
      "pageSize": 20
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/schedule-document-reports/grid"))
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
const response = await fetch("https://{host}/api/schedule-document-reports/grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ page: 1, pageSize: 20 }),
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
    "https://{host}/api/schedule-document-reports/grid",
    headers={"Authorization": "Bearer {token}"},
    json={"page": 1, "pageSize": 20},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create Scheduled Document Report](create-schedule-document-report.md)
- [Update Scheduled Document Report](update-schedule-document-report.md)
- [API Overview](../overview.md)
