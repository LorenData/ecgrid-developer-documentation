---
title: "Create Scheduled Document Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create Scheduled Document Report

Creates a report that is emailed on a schedule with the matching documents attached as a CSV or XLSX file. Returns 400 if the caller's account already has a report with the same name.

## Endpoint

`POST /api/schedule-document-reports`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `ScheduleDocumentReportEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The report name. Must be unique among the authenticated caller's reports. |
| `enabled` | boolean | No | Whether the report is sent. Defaults to `false`. |
| `reportConfig` | object | Yes | What to report and how often. |
| `reportConfig.direction` | string | Yes | `Income`, `Outcome` or `Both`. |
| `reportConfig.reportFrequency` | string | Yes | `Daily`, `Weekly`, `Monthly`, `SpecificRange`, `Hourly` or `Minutely`. `NoReports` is not accepted. |
| `reportConfig.dateRange` | integer | When `SpecificRange` | Number of days covered. Must be greater than 0 for `SpecificRange`. |
| `reportConfig.interval` | integer | When `Hourly` or `Minutely` | Hours between reports (`1`, `2`, `3`, `4`, `6`, `8` or `12`) for `Hourly`; `30` minutes for `Minutely`. |
| `reportConfig.businessDaysOnly` | boolean | No | Send only on business days. |
| `reportConfig.includeIntegrationStatusChanges` | boolean | No | Include documents whose integration status changed in the period. |
| `filterConfig` | string | No | Filters as JSON text: `{"filters":[{"id":"sender","value":["..."]}]}`. Each filter has a string `id` and an array of string `value`. Sender ids must belong to accounts visible to the caller. |
| `emailConfig` | object | Yes | Email settings. |
| `emailConfig.subject` | string | Yes | The email subject. |
| `emailConfig.excludeOwnerEmail` | boolean | No | Do not send the report to the owner. Then at least one recipient is required. |
| `emailConfig.recipients[]` | array | No | Recipients. Each has `email` (required, valid address) and `name`. |
| `attachmentConfig` | object | Yes | Attachment settings. |
| `attachmentConfig.fileExtension` | string | Yes | `csv` or `xlsx`. |
| `attachmentConfig.fileNamePattern` | string | Yes | The file name pattern. |
| `attachmentConfig.includedFields[]` | array | Yes | The columns to include. At least one. |
| `timeConfig` | object | Yes | Delivery time. |
| `timeConfig.deliveryHour` | integer | Yes | Hour of the day, 0 to 23. |
| `timeConfig.timeZoneId` | string | Yes | A time zone id, such as `America/New_York`. |

```json
{
  "name": "Daily orders",
  "enabled": true,
  "reportConfig": {
    "direction": "Income",
    "reportFrequency": "Daily",
    "businessDaysOnly": true
  },
  "filterConfig": "{\"filters\":[]}",
  "emailConfig": {
    "subject": "Daily orders report",
    "excludeOwnerEmail": false,
    "recipients": [{ "name": "Ops team", "email": "ops@example.com" }]
  },
  "attachmentConfig": {
    "fileExtension": "csv",
    "fileNamePattern": "orders-{date}",
    "includedFields": ["flowName", "status", "createdOn"]
  },
  "timeConfig": { "deliveryHour": 7, "timeZoneId": "America/New_York" }
}
```

## Response

`200 OK` with the new report. The report is returned with its schedule settings flattened.

```json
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
    "includedFields": ["flowName", "status", "createdOn"],
    "fileNamePattern": "orders-{date}",
    "fileExtension": "csv"
  },
  "timeConfig": { "deliveryHour": 7, "timeZoneId": "America/New_York" }
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The report id. |
| `name` | string | The report name. |
| `enabled` | boolean | Whether the report is sent. |
| `createdOn` | date-time | When the report was created. |
| `direction` | string | `Income`, `Outcome` or `Both`. |
| `reportFrequency` | string | The report frequency. |
| `dateRange` | integer | Days covered for `SpecificRange`. |
| `interval` | integer | Interval for `Hourly` or `Minutely`. |
| `businessDaysOnly` | boolean | Whether the report is sent only on business days. |
| `includeIntegrationStatusChanges` | boolean | Whether integration status changes are included. |
| `filterConfig` | string | The filters, as JSON text. |
| `emailConfig` | object | Email settings, as sent. |
| `attachmentConfig` | object | Attachment settings, as sent. |
| `timeConfig` | object | Delivery time, as sent. |

## Errors

| Status | When |
|---|---|
| `400` | A required field is missing or invalid: empty name, unsupported file extension, empty file name pattern or field list, invalid recipient email, no recipient while `excludeOwnerEmail` is `true`, unsupported frequency, interval or time zone, `deliveryHour` outside 0 to 23, or a `filterConfig` that is not in the filter format. |
| `400` | A report with the same name already exists in the caller's account, or a selected sender is not visible to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/schedule-document-reports" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"Daily orders","enabled":true,"reportConfig":{"direction":"Income","reportFrequency":"Daily"},"emailConfig":{"subject":"Daily orders report","recipients":[{"email":"ops@example.com"}]},"attachmentConfig":{"fileExtension":"csv","fileNamePattern":"orders-{date}","includedFields":["flowName","status"]},"timeConfig":{"deliveryHour":7,"timeZoneId":"America/New_York"}}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/schedule-document-reports", new
{
    name = "Daily orders",
    enabled = true,
    reportConfig = new { direction = "Income", reportFrequency = "Daily" },
    emailConfig = new { subject = "Daily orders report", recipients = new[] { new { email = "ops@example.com" } } },
    attachmentConfig = new { fileExtension = "csv", fileNamePattern = "orders-{date}", includedFields = new[] { "flowName", "status" } },
    timeConfig = new { deliveryHour = 7, timeZoneId = "America/New_York" }
});
response.EnsureSuccessStatusCode();
var report = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "name": "Daily orders",
      "enabled": true,
      "reportConfig": {
        "direction": "Income",
        "reportFrequency": "Daily"
      },
      "emailConfig": {
        "subject": "Daily orders report",
        "recipients": [
          {
            "email": "ops@example.com"
          }
        ]
      },
      "attachmentConfig": {
        "fileExtension": "csv",
        "fileNamePattern": "orders-{date}",
        "includedFields": [
          "flowName",
          "status"
        ]
      },
      "timeConfig": {
        "deliveryHour": 7,
        "timeZoneId": "America/New_York"
      }
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/schedule-document-reports"))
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
const response = await fetch("https://{host}/api/schedule-document-reports", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Daily orders",
    enabled: true,
    reportConfig: { direction: "Income", reportFrequency: "Daily" },
    emailConfig: {
      subject: "Daily orders report",
      recipients: [{ email: "ops@example.com" }],
    },
    attachmentConfig: {
      fileExtension: "csv",
      fileNamePattern: "orders-{date}",
      includedFields: ["flowName", "status"],
    },
    timeConfig: { deliveryHour: 7, timeZoneId: "America/New_York" },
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
    "https://{host}/api/schedule-document-reports",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "Daily orders",
        "enabled": True,
        "reportConfig": {"direction": "Income", "reportFrequency": "Daily"},
        "emailConfig": {
            "subject": "Daily orders report",
            "recipients": [{"email": "ops@example.com"}],
        },
        "attachmentConfig": {
            "fileExtension": "csv",
            "fileNamePattern": "orders-{date}",
            "includedFields": ["flowName", "status"],
        },
        "timeConfig": {"deliveryHour": 7, "timeZoneId": "America/New_York"},
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update Scheduled Document Report](update-schedule-document-report.md)
- [Get Scheduled Document Reports with Filtering and Pagination](get-schedule-document-report-grid.md)
- [List Report Filter Customers](get-customer-filter-option.md)
- [API Overview](../overview.md)
