---
title: "Update User Scheduled Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update User Scheduled Report

Creates or updates the scheduled report of the given target for a user the authenticated caller manages, including recipients, period, delivery hour and time zone.

## Endpoint

`POST /api/users/{id}/schedule`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the user. Must equal `userId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | Yes | The id of the user. Must equal the id in the path. |
| `target` | string | No | The report: `EdiMetadata` or `CertificationProgram`. |
| `emails` | array | No | The recipients. Each has `name` and `email`. |
| `period` | integer | No | The reporting period. |
| `enable` | boolean | No | Whether the report is switched on. |
| `config` | string | No | Report settings, as a string. |
| `deliveryHour` | integer | Yes | The hour of the day to deliver, from 0 to 23. |
| `timeZoneId` | string | Yes | The time zone of the delivery hour. See [List Time Zones](get-time-zone-list.md). |

```json
{
  "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "target": "EdiMetadata",
  "emails": [
    {
      "name": "Jane Doe",
      "email": "jane@example.com"
    }
  ],
  "period": 1,
  "enable": true,
  "deliveryHour": 8,
  "timeZoneId": "America/Chicago"
}
```

## Response

`204 No Content` when the schedule is saved.

## Errors

| Status | When |
|---|---|
| `400` | The ids differ, `deliveryHour` is outside 0 to 23, or `timeZoneId` is empty. |
| `403` | The user is not one the authenticated caller may manage. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/users/{id}/schedule" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", "target": "EdiMetadata", "emails": [{"name": "Jane Doe", "email": "jane@example.com"}], "period": 1, "enable": true, "deliveryHour": 8, "timeZoneId": "America/Chicago"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/users/{id}/schedule", new { userId = "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", target = "EdiMetadata", emails = new[] { new { name = "Jane Doe", email = "jane@example.com" } }, period = 1, enable = true, deliveryHour = 8, timeZoneId = "America/Chicago" });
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
      "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "target": "EdiMetadata",
      "emails": [
        {
          "name": "Jane Doe",
          "email": "jane@example.com"
        }
      ],
      "period": 1,
      "enable": true,
      "deliveryHour": 8,
      "timeZoneId": "America/Chicago"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{id}/schedule"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/users/{id}/schedule", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    userId: "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    target: "EdiMetadata",
    emails: [{ name: "Jane Doe", email: "jane@example.com" }],
    period: 1,
    enable: true,
    deliveryHour: 8,
    timeZoneId: "America/Chicago",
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

response = requests.post(
    "https://{host}/api/users/{id}/schedule",
    headers={"Authorization": "Bearer {token}"},
    json={
        "userId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
        "target": "EdiMetadata",
        "emails": [{"name": "Jane Doe", "email": "jane@example.com"}],
        "period": 1,
        "enable": True,
        "deliveryHour": 8,
        "timeZoneId": "America/Chicago",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [List Time Zones](get-time-zone-list.md)
- [Get User](get-user.md)
- [API Overview](../overview.md)
