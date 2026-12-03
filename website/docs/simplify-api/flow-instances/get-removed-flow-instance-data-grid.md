---
title: "Get Flow Runs of Removed Flows with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Flow Runs of Removed Flows with Filtering and Pagination

Returns a paginated list of flow runs visible to the authenticated caller that belong to flows that have been deleted. Pass `globalFilter` to search by text or identifier. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/flow-instances/removed-grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowInstanceRead` |

## Request Body

Same request as [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md): `page`, `pageSize`, `orders[]`, `filters[]` and `globalFilter`. See [Pagination](../overview.md#pagination).

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Number of items per page. |
| `orders[]` | array | No | Sort order. Each entry has `id` and `desc`. |
| `filters[]` | array | No | Filters. Each entry has `id` and `values[]`. Same ids as in the flow run list. |
| `globalFilter` | string | No | Free text search. |

```json
{
  "page": 1,
  "pageSize": 20,
  "orders": [{ "id": "createdOn", "desc": true }]
}
```

## Response

`200 OK` with a page of flow runs: `{ "items": [...], "meta": {...} }`. Items have the same fields as in [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md); `isDeletedFlow` is always `true`. The `meta` object is described in the [overview](../overview.md#pagination).

## Errors

No endpoint-specific errors.

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/removed-grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":20}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flow-instances/removed-grid", new { page = 1, pageSize = 20 });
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
      "page": 1,
      "pageSize": 20
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/removed-grid"))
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
const response = await fetch("https://{host}/api/flow-instances/removed-grid", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ page: 1, pageSize: 20 }),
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
    "https://{host}/api/flow-instances/removed-grid",
    headers={"Authorization": "Bearer {token}"},
    json={"page": 1, "pageSize": 20},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md)
- [API Overview](../overview.md)
