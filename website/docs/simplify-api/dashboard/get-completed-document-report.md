---
title: "Get Completed Documents Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Completed Documents Report

Returns, for each day of the selected period, the number of documents of completed flow runs visible to the authenticated caller, split into inbound and outbound documents. Optionally narrow by `partnerId` or `integrationId`.

## Endpoint

`GET /api/dashboard/reports/completed`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | No | Run the report for another user instead of the authenticated caller. Only allowed if the caller may act on that user's behalf. |
| `partnerId` | guid | No | Only include documents of this trading partner. |
| `period` | string | No | The reporting period: `OneDay` (last 24 hours), `ThreeDays`, `OneWeek`, `CurrentMonth`, `PreviousMonth` or `DateRange`. When omitted, the report covers today. |
| `date` | string | No | A single day, such as `2026-10-29`. When set, only documents of that day are included and the period is not used. |
| `integrationId` | string | No | Only include documents that went through this integration, such as `shopify`. Empty or `all` means no filter. |
| `from` | string | No | First day of the range when `period` is `DateRange`, such as `2026-10-01`. Required in that case. |
| `to` | string | No | Last day of the range, included, when `period` is `DateRange`. When omitted, the range ends now. |

## Response

`200 OK` with one entry per day, oldest first. Days without documents are not listed.

```json
[
  {
    "date": "2026-10-27",
    "totalDocsCount": 42,
    "inboundDocsCount": 20,
    "outboundDocsCount": 22
  },
  {
    "date": "2026-10-28",
    "totalDocsCount": 37,
    "inboundDocsCount": 18,
    "outboundDocsCount": 19
  }
]
```

| Field | Type | Description |
|---|---|---|
| `date` | string | The day, as `yyyy-MM-dd`. |
| `totalDocsCount` | integer | Documents created that day. |
| `inboundDocsCount` | integer | Documents received by a trigger step. |
| `outboundDocsCount` | integer | Documents produced by an action step. |

## Errors

| Status | When |
|---|---|
| `400` | `period` is `DateRange` and `from` is missing or is not a valid date, or `to` is given and is not a valid date. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/dashboard/reports/completed?period=OneWeek" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/dashboard/reports/completed?period=OneWeek");
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/completed?period=OneWeek"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/dashboard/reports/completed?period=OneWeek", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/dashboard/reports/completed?period=OneWeek",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Dashboard Report Documents](get-report-detail.md)
- [API Overview](../overview.md)
