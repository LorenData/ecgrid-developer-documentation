---
title: "Get VAN Acknowledgement Report"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get VAN Acknowledgement Report

Returns all documents sent by the authenticated caller's account that have an acknowledgement status, with flow name, status, processed time and extracted values. Pass `vanStatuses` to limit by acknowledgement status and `dayRange` to limit to the last given number of days.

## Endpoint

`POST /api/docs/van/report`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `vanStatuses` | array | No | Only include documents with one of these acknowledgement status codes, such as `A`, `R` or `EX`. When empty, all statuses are included. |
| `dayRange` | integer | No | Only include documents created in the last this many days. `0` or omitted includes all documents. |

```json
{
  "vanStatuses": ["R", "EX"],
  "dayRange": 7
}
```

## Response

`200 OK` with an array of documents.

```json
[
  {
    "flowName": "NetSuite orders to Trading Partner",
    "flowStatus": "Rejected",
    "processedTime": "2026-10-28T14:05:12.000+00:00",
    "extractedValues": [{ "name": "PO", "value": "PO-10045" }]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `flowName` | string | The name of the flow. |
| `flowStatus` | string | A readable acknowledgement status, such as `Accepted`, `Rejected` or `Expecting Ack`. |
| `processedTime` | string | When the document was created, as `yyyy-MM-ddTHH:mm:ss.fffzzz`. |
| `extractedValues` | array | Values extracted from the document. |
| `extractedValues[].name` | string | The kind of value. |
| `extractedValues[].value` | string | The value. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs/van/report" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"vanStatuses":["R","EX"],"dayRange":7}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/docs/van/report", new { vanStatuses = new[] { "R", "EX" }, dayRange = 7 });
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "vanStatuses": [
        "R",
        "EX"
      ],
      "dayRange": 7
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/van/report"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/docs/van/report", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ vanStatuses: ["R", "EX"], dayRange: 7 }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/docs/van/report",
    headers={"Authorization": "Bearer {token}"},
    json={"vanStatuses": ["R", "EX"], "dayRange": 7},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List EDI Documents Sent to a VAN](get-edi-document-list.md)
- [Update an Acknowledgement Status](update-ack.md)
- [API Overview](../overview.md)
