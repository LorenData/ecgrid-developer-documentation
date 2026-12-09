---
title: Network Status Summary
sidebar_position: 9
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: Add missing REST API page for GET /v2/reports/{ShowInactive} (Report_GetNetworkStatusSummary) — covered by Swagger and ReportController but undocumented until now - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Network Status Summary

Returns a summary of network node statuses across the platform, scoped to the caller's network based on their API key. Pass `ShowInactive = true` to include nodes that are currently inactive; `false` returns only active nodes.

The response wraps a `TableResult` array — each table carries a `columns` list and a `rows` array where each row is a dictionary keyed by column name. This shape comes from the underlying SOAP `DataSet`.

## Endpoint

```http
GET /v2/reports/{ShowInactive}
```

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `ShowInactive` | boolean | Yes | `true` to include inactive network nodes; `false` returns only active nodes |

## Response

Returns a `TableResult` array in `data`. Wrapped in the standard ApiResponse envelope.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000001",
  "success": true,
  "data": [
    {
      "columns": [
        "NetworkID",
        "NetworkName",
        "ActiveMailboxes",
        "PendingParcels",
        "LastActivity"
      ],
      "rows": [
        {
          "NetworkID": 12,
          "NetworkName": "Acme Corp Network",
          "ActiveMailboxes": 5,
          "PendingParcels": 3,
          "LastActivity": "2026-07-13T11:52:00Z"
        }
      ]
    }
  ]
}
```

### Response Fields

| Field | Type | Description |
|---|---|---|
| `httpStatus` | integer | HTTP status code mirrored into the body |
| `message` | string \| null | Optional message; empty on routine success |
| `traceId` | string \| null | Trace identifier for support correlation |
| `success` | boolean | True when the lookup completed successfully |
| `data` | array of `TableResult` | One entry per DataTable in the SOAP DataSet |
| `data[].columns` | array of string | Column names in the order returned by the SOAP DataSet |
| `data[].rows` | array of object | Rows as dictionaries keyed by column name |

> 📝 **Note:** Column names and the row schema are driven by the ECGridOS SOAP response — they are not statically typed. Treat the response as a dynamic tabular result, not a fixed object shape.

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
# Active nodes only
curl -X GET "https://rest.ecgrid.io/v2/reports/false" \
  -H "X-API-Key: $ECGRID_API_KEY"

# Include inactive nodes
curl -X GET "https://rest.ecgrid.io/v2/reports/true" \
  -H "X-API-Key: $ECGRID_API_KEY"
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Fetch the network status summary
using System.Net.Http.Json;

bool showInactive = false;
var response = await httpClient.GetAsync(
    $"https://rest.ecgrid.io/v2/reports/{showInactive.ToString().ToLowerInvariant()}");

response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<List<TableResult>>>();

foreach (var table in result?.Data ?? [])
{
    Console.WriteLine($"Columns: {string.Join(", ", table.Columns ?? [])}");
    foreach (var row in table.Rows ?? [])
    {
        Console.WriteLine(string.Join(" | ", row.Values));
    }
}

record TableResult(IReadOnlyList<string>? Columns, IReadOnlyList<Dictionary<string, object>>? Rows);
record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");
boolean showInactive = false;

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/reports/" + showInactive))
    .header("X-API-Key", apiKey)
    .GET()
    .build();

HttpClient client = HttpClient.newHttpClient();
HttpResponse<String> response = client.send(
    request, HttpResponse.BodyHandlers.ofString());

System.out.println(response.body());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
const apiKey = process.env.ECGRID_API_KEY;
const showInactive = false;
const url = `https://rest.ecgrid.io/v2/reports/${showInactive}`;

const response = await fetch(url, {
  method: 'GET',
  headers: { 'X-API-Key': apiKey },
});

const data = await response.json();
console.log(data);
```

</TabItem>
<TabItem value="python" label="Python">

```python
import os, requests

api_key = os.environ["ECGRID_API_KEY"]
headers = {"X-API-Key": api_key}
show_inactive = False
url = f"https://rest.ecgrid.io/v2/reports/{str(show_inactive).lower()}"

response = requests.get(url, headers=headers)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Report List](./report-list) — enumerate available reports
- [Instant Stats](./instant-stats) — quick traffic snapshot
- [Mailbox Stats](./mailbox-stats) — per-mailbox statistics
