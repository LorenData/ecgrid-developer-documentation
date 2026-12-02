---
title: "List Flows with Runs"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Flows with Runs

Returns all flows that have at least one flow run in a single response, as id, name and owner. Pass `isDeletedFlow=true` to list deleted flows instead of existing ones. A reseller gets the flows of all its customers.

## Endpoint

`GET /api/flows/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `isDeletedFlow` | boolean | No | `true` returns only deleted flows; otherwise only flows that are not deleted. Defaults to `false`. |

## Response

`200 OK` with an array of flows. For a reseller account the list covers the flows of all its customers.

```json
[
  {
    "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
    "name": "Shopify orders to NetSuite",
    "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The flow id. |
| `[].name` | string | The flow name. |
| `[].createdBy` | guid | The account that owns the flow. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flows/list?isDeletedFlow=false" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/flows/list?isDeletedFlow=false");
response.EnsureSuccessStatusCode();
var flows = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/list?isDeletedFlow=false"))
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
const response = await fetch("https://{host}/api/flows/list?isDeletedFlow=false", {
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
    "https://{host}/api/flows/list?isDeletedFlow=false",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flows with Filtering and Pagination](get-flow-data-grid.md)
- [Get a Flow](get-flow.md)
- [API Overview](../overview.md)
