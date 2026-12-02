---
title: "Update Scheduled Document Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Scheduled Document Report

Replaces all settings of a scheduled document report of the authenticated caller's account. Returns 400 if another report of the account already has the same name.

## Endpoint

`PUT /api/schedule-document-reports/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `ScheduleDocumentReportEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the report. Must equal `id` in the body. |

## Request Body

The same fields as [Create Scheduled Document Report](create-schedule-document-report.md#request-body), plus `id`. Send the complete report.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The report. Must equal the path value. |
| `name` | string | Yes | The report name. Must be unique among the caller's other reports. |
| `enabled` | boolean | No | Whether the report is sent. |
| `reportConfig` | object | Yes | `direction`, `reportFrequency`, `dateRange`, `interval`, `businessDaysOnly`, `includeIntegrationStatusChanges`. |
| `filterConfig` | string | No | Filters as JSON text. |
| `emailConfig` | object | Yes | `subject`, `excludeOwnerEmail`, `recipients[]`. |
| `attachmentConfig` | object | Yes | `fileExtension` (`csv` or `xlsx`), `fileNamePattern`, `includedFields[]`. |
| `timeConfig` | object | Yes | `deliveryHour` (0 to 23), `timeZoneId`. |

```json
{
  "id": "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
  "name": "Daily orders",
  "enabled": true,
  "reportConfig": { "direction": "Both", "reportFrequency": "Daily" },
  "emailConfig": {
    "subject": "Daily orders report",
    "recipients": [{ "name": "Ops team", "email": "ops@example.com" }]
  },
  "attachmentConfig": {
    "fileExtension": "xlsx",
    "fileNamePattern": "orders-{date}",
    "includedFields": ["flowName", "status"]
  },
  "timeConfig": { "deliveryHour": 7, "timeZoneId": "America/New_York" }
}
```

## Response

`204 No Content` when the report is updated.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, a setting is invalid (same rules as when creating), another report already has the name, or a selected sender is not visible to the caller. |
| `404` | The report does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/schedule-document-reports/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","name":"Daily orders","enabled":true,"reportConfig":{"direction":"Both","reportFrequency":"Daily"},"emailConfig":{"subject":"Daily orders report","recipients":[{"email":"ops@example.com"}]},"attachmentConfig":{"fileExtension":"xlsx","fileNamePattern":"orders-{date}","includedFields":["flowName","status"]},"timeConfig":{"deliveryHour":7,"timeZoneId":"America/New_York"}}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/schedule-document-reports/{reportId}", new
{
    id = reportId,
    name = "Daily orders",
    enabled = true,
    reportConfig = new { direction = "Both", reportFrequency = "Daily" },
    emailConfig = new { subject = "Daily orders report", recipients = new[] { new { email = "ops@example.com" } } },
    attachmentConfig = new { fileExtension = "xlsx", fileNamePattern = "orders-{date}", includedFields = new[] { "flowName", "status" } },
    timeConfig = new { deliveryHour = 7, timeZoneId = "America/New_York" }
});
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "id": "{id}",
      "name": "Daily orders",
      "enabled": true,
      "reportConfig": {
        "direction": "Both",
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
        "fileExtension": "xlsx",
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/schedule-document-reports/{id}"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/schedule-document-reports/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
    name: "Daily orders",
    enabled: true,
    reportConfig: { direction: "Both", reportFrequency: "Daily" },
    emailConfig: {
      subject: "Daily orders report",
      recipients: [{ email: "ops@example.com" }],
    },
    attachmentConfig: {
      fileExtension: "xlsx",
      fileNamePattern: "orders-{date}",
      includedFields: ["flowName", "status"],
    },
    timeConfig: { deliveryHour: 7, timeZoneId: "America/New_York" },
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/schedule-document-reports/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
        "name": "Daily orders",
        "enabled": True,
        "reportConfig": {"direction": "Both", "reportFrequency": "Daily"},
        "emailConfig": {
            "subject": "Daily orders report",
            "recipients": [{"email": "ops@example.com"}],
        },
        "attachmentConfig": {
            "fileExtension": "xlsx",
            "fileNamePattern": "orders-{date}",
            "includedFields": ["flowName", "status"],
        },
        "timeConfig": {"deliveryHour": 7, "timeZoneId": "America/New_York"},
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Create Scheduled Document Report](create-schedule-document-report.md)
- [Toggle Scheduled Document Report](toggle-schedule-document-report.md)
- [API Overview](../overview.md)
