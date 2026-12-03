---
title: "Get Top Partners Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Top Partners Report

Returns the five trading partners with the most documents visible to the authenticated caller for the `reportType` and period given, with their document counts. Returns 400 for an unsupported report type.

## Endpoint

`GET /api/dashboard/reports/partner`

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
| `reportType` | string | Yes | Which documents to include: `UnAcknowledged`, `Pending`, `InboundFailed`, `OutboundFailed`, `Completed`, `HasPartner`, `HasIntegration`, `TotalKCs` or `NoTransformationKCs`. Any other value is rejected with `400`. |
| `date` | string | No | A single day, such as `2026-10-29`. When set, only documents of that day are included and the period is not used. |
| `integrationId` | string | No | Only include documents that went through this integration, such as `shopify`. Empty or `all` means no filter. |
| `from` | string | No | First day of the range when `period` is `DateRange`, such as `2026-10-01`. Required in that case. |
| `to` | string | No | Last day of the range, included, when `period` is `DateRange`. When omitted, the range ends now. |

## Response

`200 OK` with up to five partners.

```json
[
  {
    "partnerId": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
    "partnerName": "Northwind Traders",
    "totalDocsCount": 84
  }
]
```

| Field | Type | Description |
|---|---|---|
| `partnerId` | guid | The trading partner id. An empty GUID (all zeros) is used for documents without a partner. |
| `partnerName` | string | The trading partner name. |
| `totalDocsCount` | integer | Number of documents for that partner. |

## Errors

| Status | When |
|---|---|
| `400` | The report type is not supported. Use one of the values listed for `reportType`. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/dashboard/reports/partner?reportType=HasPartner&period=OneWeek" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/dashboard/reports/partner?reportType=HasPartner&period=OneWeek");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/partner?reportType=HasPartner&period=OneWeek"))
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
const response = await fetch("https://{host}/api/dashboard/reports/partner?reportType=HasPartner&period=OneWeek", {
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
    "https://{host}/api/dashboard/reports/partner?reportType=HasPartner&period=OneWeek",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Dashboard Report Documents](get-report-detail.md)
- [API Overview](../overview.md)
