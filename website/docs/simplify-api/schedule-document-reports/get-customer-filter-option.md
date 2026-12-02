---
title: "List Report Filter Customers"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Report Filter Customers

Returns the customers that the authenticated caller can select as senders in a report filter, in a single response. The list is empty unless the caller is a reseller, who gets all of its top-level customers.

## Endpoint

`GET /api/schedule-document-reports/customer-filter-options`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ScheduleDocumentReportRead` |

## Response

`200 OK` with the customers.

```json
{
  "customers": [
    { "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", "displayName": "Contoso Ltd" }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `customers` | array | The customers of the caller's reseller account. Empty for other account types. |
| `customers[].id` | guid | The customer id. Use it as a `sender` value in a report filter. |
| `customers[].displayName` | string | The customer name. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/schedule-document-reports/customer-filter-options" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/schedule-document-reports/customer-filter-options");
response.EnsureSuccessStatusCode();
var customers = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/schedule-document-reports/customer-filter-options"))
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
const response = await fetch("https://{host}/api/schedule-document-reports/customer-filter-options", {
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
    "https://{host}/api/schedule-document-reports/customer-filter-options",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create Scheduled Document Report](create-schedule-document-report.md)
- [Get Scheduled Document Reports with Filtering and Pagination](get-schedule-document-report-grid.md)
- [API Overview](../overview.md)
