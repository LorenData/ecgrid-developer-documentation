---
title: "Download Dashboard Report Documents"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download Dashboard Report Documents

Returns, as a CSV file, the documents behind a dashboard report visible to the authenticated caller, for the `reportType` and period given. Optionally narrow by `partnerId`, `integrationId` or a single `date`. Returns 400 for an unsupported report type.

## Endpoint

`GET /api/dashboard/reports/download`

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

`200 OK` with the report as a CSV file (`text/csv`). The first row holds the column names.

| Field | Type | Description |
|---|---|---|
| `sender` | string | The display name of the account that sent the document. |
| `flowName` | string | The name of the flow. |
| `partner` | string | The trading partner, if any. |
| `docTypeName` | string | The document type name. |
| `integrationStatus` | string | The EDI acknowledgement status code, such as `A`, `R` or `EX`. |
| `flowInstanceStatus` | string | The status of the flow run. |
| `createdOn` | date-time | When the document was created. |
| `identifiers` | string | Values extracted from the document, separated by commas. |
| `integration` | string | The integration of the flow step. |

The table lists the CSV columns.

## Errors

| Status | When |
|---|---|
| `400` | The report type is not supported. Use one of the values listed for `reportType`. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/dashboard/reports/download?reportType=Completed&period=OneWeek" \
  -o report.csv \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/dashboard/reports/download?reportType=Completed&period=OneWeek");
response.EnsureSuccessStatusCode();
await File.WriteAllBytesAsync("report.csv", await response.Content.ReadAsByteArrayAsync());
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/download?reportType=Completed&period=OneWeek"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("report.csv")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/dashboard/reports/download?reportType=Completed&period=OneWeek", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("report.csv", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/dashboard/reports/download?reportType=Completed&period=OneWeek",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("report.csv", "wb") as f:
    f.write(response.content)
```

## See Also

- [List Dashboard Report Documents](get-report-detail.md)
- [API Overview](../overview.md)
