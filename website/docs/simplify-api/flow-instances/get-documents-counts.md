---
title: "Get Flow Run and Document Counts"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Flow Run and Document Counts

Returns counts visible to the authenticated caller: flow runs, flow runs of removed flows, rejected documents, documents rejected because no flow matched, and archived documents. Rejected documents exclude those that matched no flow.

## Endpoint

`GET /api/flow-instances/documents-counts`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowInstanceRead` |

## Response

`200 OK` with the counts.

```json
{
  "flowActivitiesCount": 1520,
  "removedActivitiesCount": 14,
  "rejectedDocumentsCount": 8,
  "flowNotMatchedCount": 3,
  "archivedDocumentsCount": 240
}
```

| Field | Type | Description |
|---|---|---|
| `flowActivitiesCount` | integer | Flow runs that have not been deleted. |
| `removedActivitiesCount` | integer | Flow runs that belong to a deleted flow. |
| `rejectedDocumentsCount` | integer | Rejected documents, excluding those that matched no flow. |
| `flowNotMatchedCount` | integer | Rejected documents that matched no flow. |
| `archivedDocumentsCount` | integer | Archived documents. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flow-instances/documents-counts" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/flow-instances/documents-counts");
response.EnsureSuccessStatusCode();
var counts = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/documents-counts"))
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
const response = await fetch("https://{host}/api/flow-instances/documents-counts", {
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
    "https://{host}/api/flow-instances/documents-counts",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md)
- [Get Document Usage](get-documents-usage.md)
- [API Overview](../overview.md)
