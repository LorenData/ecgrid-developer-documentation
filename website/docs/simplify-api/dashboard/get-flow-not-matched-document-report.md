---
title: "Get Flow Not Matched Count"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Flow Not Matched Count

Returns the number of documents visible to the authenticated caller that were rejected in the selected period because no flow matched them.

## Endpoint

`GET /api/dashboard/reports/flow-not-matched`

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
  "flowNotMatchedDocsCount": 7
}
```

| Field | Type | Description |
|---|---|---|
| `flowNotMatchedDocsCount` | integer | Number of documents rejected because no flow matched them. |

## Errors

| Status | When |
|---|---|
| `400` | `period` is `DateRange` and `from` is missing or is not a valid date, or `to` is given and is not a valid date. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/dashboard/reports/flow-not-matched?period=OneWeek" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/dashboard/reports/flow-not-matched?period=OneWeek");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/flow-not-matched?period=OneWeek"))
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
const response = await fetch("https://{host}/api/dashboard/reports/flow-not-matched?period=OneWeek", {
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
    "https://{host}/api/dashboard/reports/flow-not-matched?period=OneWeek",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Report's Flow Not Matched Documents with Filtering and Pagination](get-flow-not-matched-document-report-grid.md)
- [Download Flow Not Matched Report](download-flow-not-matched-report.md)
- [API Overview](../overview.md)
