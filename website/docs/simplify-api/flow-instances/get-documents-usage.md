---
title: "Get Document Usage"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Document Usage

Returns the number of documents used by the authenticated caller in the current counting period, with the count type, the document allowance and the date of the period counter. Returns empty values if no usage record applies.

## Endpoint

`GET /api/flow-instances/documents-usage`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ResellersOrCustomers` |
| Role | Reseller or customer |

## Response

`200 OK` with the usage. When no usage information is found for the caller's account, all fields are returned with their default values (`0` and `Monthly`).

```json
{
  "documentsUsage": 1240,
  "documentCountType": "Monthly",
  "numberOfDocuments": 5000,
  "counterDate": "2026-10-01T00:00:00Z"
}
```

| Field | Type | Description |
|---|---|---|
| `documentsUsage` | number | Documents used in the current period. |
| `documentCountType` | string | How the period is counted: `Monthly` or `Yearly`. |
| `numberOfDocuments` | integer | The document allowance for the period. Omitted when there is none. |
| `counterDate` | date-time | The date the current period counts from. Omitted when not set. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flow-instances/documents-usage" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/flow-instances/documents-usage");
response.EnsureSuccessStatusCode();
var usage = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/documents-usage"))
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
const response = await fetch("https://{host}/api/flow-instances/documents-usage", {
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
    "https://{host}/api/flow-instances/documents-usage",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flow Run and Document Counts](get-documents-counts.md)
- [API Overview](../overview.md)
