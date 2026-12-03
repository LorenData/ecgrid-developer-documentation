---
title: "Get Rejected Documents Count"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Rejected Documents Count

Returns the number of documents visible to the authenticated caller that were rejected in the selected period, excluding those rejected because no flow matched.

## Endpoint

`GET /api/dashboard/reports/rejected`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | No | Run the report for another user instead of the authenticated caller. Only allowed if the caller may act on that user's behalf. |
| `period` | string | No | The reporting period: `OneDay` (last 24 hours), `ThreeDays`, `OneWeek`, `CurrentMonth`, `PreviousMonth` or `DateRange`. When omitted, the report covers today. |
| `from` | string | No | First day of the range when `period` is `DateRange`, such as `2026-10-01`. Required in that case. |
| `to` | string | No | Last day of the range, included, when `period` is `DateRange`. When omitted, the range ends now. |

## Response

`200 OK` with the count.

```json
{
  "rejectedDocsCount": 12
}
```

| Field | Type | Description |
|---|---|---|
| `rejectedDocsCount` | integer | Number of rejected documents. |

## Errors

| Status | When |
|---|---|
| `400` | `period` is `DateRange` and `from` is missing or is not a valid date, or `to` is given and is not a valid date. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/dashboard/reports/rejected?period=OneWeek" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/dashboard/reports/rejected?period=OneWeek");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/rejected?period=OneWeek"))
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
const response = await fetch("https://{host}/api/dashboard/reports/rejected?period=OneWeek", {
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
    "https://{host}/api/dashboard/reports/rejected?period=OneWeek",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Report's Rejected Documents with Filtering and Pagination](get-rejected-document-report-grid.md)
- [Download Rejected Documents Report](download-rejected-report.md)
- [API Overview](../overview.md)
