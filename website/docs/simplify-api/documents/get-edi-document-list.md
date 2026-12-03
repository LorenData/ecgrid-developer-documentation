---
title: "List EDI Documents Sent to a VAN"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List EDI Documents Sent to a VAN

Returns all completed EDI documents that flows of the authenticated caller's account sent to a VAN, with their acknowledgement status, oldest first. By default only unacknowledged documents are returned; pass `acknowledged=true` for acknowledged ones. Pass `dateRange` to limit results to the last given number of hours.

## Endpoint

`GET /api/docs/edi-list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `dateRange` | integer | No | Only include documents created in the last this many hours. When omitted, all documents are included. |
| `acknowledged` | boolean | No | `false` (default) returns documents still waiting for an acknowledgement; `true` returns documents that have been acknowledged. |

## Response

`200 OK` with an array of documents.

```json
[
  {
    "documentType": "Purchase Order",
    "identifiers": "PO-10045",
    "destIdentifiers": "0000123",
    "documentProcessedDate": "2026-10-28T14:05:12Z",
    "acknowledgedDate": "2026-10-28T15:00:03Z",
    "ackStatus": "Accepted"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `documentType` | string | The document type name. |
| `identifiers` | string | The external id of the first document of the flow run, which is the document that entered the flow. |
| `destIdentifiers` | string | The external id of the document that was sent. |
| `documentProcessedDate` | date-time | When the sent document was created. |
| `acknowledgedDate` | date-time | When the acknowledgement was received. Omitted when none has arrived. |
| `ackStatus` | string | A readable acknowledgement status, such as `Accepted`, `Rejected` or `Expecting Ack`. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/docs/edi-list?dateRange=24&acknowledged=false" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/docs/edi-list?dateRange=24&acknowledged=false");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/edi-list?dateRange=24&acknowledged=false"))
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
const response = await fetch("https://{host}/api/docs/edi-list?dateRange=24&acknowledged=false", {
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
    "https://{host}/api/docs/edi-list?dateRange=24&acknowledged=false",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get EDI Document Status](get-edi-document-status.md)
- [Get VAN Acknowledgement Report](get-van-report.md)
- [API Overview](../overview.md)
