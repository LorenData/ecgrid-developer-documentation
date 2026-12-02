---
title: "Download Flow Not Matched Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download Flow Not Matched Report

Returns, as a CSV file, the documents visible to the authenticated caller that were rejected because no flow matched them in the selected period. Pass `period` (with `from` and `to` for a date range). Pass `userId` to report on behalf of another user the caller may act for.

## Endpoint

`GET /api/dashboard/reports/download-flow-not-matched`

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

`200 OK` with the report as a CSV file (`text/csv`). The first row holds the column names. Rows are sorted by document type name, then newest first.

| Field | Type | Description |
|---|---|---|
| `sender` | string | The display name of the account that sent the document. |
| `docTypeName` | string | The document type name. |
| `externalId` | string | The external id of the document. |
| `error` | string | Why the document was rejected. |
| `createdOn` | date-time | When the document was created. |
| `identifiers` | string | Values extracted from the document, separated by commas. |

The table lists the CSV columns.

## Errors

| Status | When |
|---|---|
| `400` | `period` is `DateRange` and `from` is missing or is not a valid date, or `to` is given and is not a valid date. |
| `403` | A `userId` is given and that user does not exist or the caller may not act on that user's behalf. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/dashboard/reports/download-flow-not-matched?period=OneWeek" \
  -o flow-not-matched.csv \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/dashboard/reports/download-flow-not-matched?period=OneWeek");
response.EnsureSuccessStatusCode();
await File.WriteAllBytesAsync("flow-not-matched.csv", await response.Content.ReadAsByteArrayAsync());
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/dashboard/reports/download-flow-not-matched?period=OneWeek"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("flow-not-matched.csv")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/dashboard/reports/download-flow-not-matched?period=OneWeek", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("flow-not-matched.csv", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/dashboard/reports/download-flow-not-matched?period=OneWeek",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("flow-not-matched.csv", "wb") as f:
    f.write(response.content)
```

## See Also

- [Get Flow Not Matched Count](get-flow-not-matched-document-report.md)
- [Get a Report's Flow Not Matched Documents with Filtering and Pagination](get-flow-not-matched-document-report-grid.md)
- [API Overview](../overview.md)
