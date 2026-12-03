---
title: "Get Flows with Filtering and Pagination"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Flows with Filtering and Pagination

Returns a paginated list of the active flows of the authenticated caller's account, with their steps and trigger configuration. Supports filtering and sorting by the fields of the result.

## Endpoint

`POST /api/flows/grid`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowRead` |

## Request Body

Paged request, see [Pagination](../overview.md#pagination).

| Field | Type | Required | Description |
|---|---|---|---|
| `page` | integer | No | Page number, starting at 1. |
| `pageSize` | integer | No | Number of items per page. |
| `orders[]` | array | No | Sort order. Each entry has `id` (a response field name) and `desc` (`true` for descending). |
| `filters[]` | array | No | Filters. Each entry has `id` (a response field name) and `values[]`. |

```json
{
  "page": 1,
  "pageSize": 20,
  "orders": [{ "id": "name", "desc": false }]
}
```

## Response

`200 OK` with a page of flows: `{ "items": [...], "meta": {...} }`. Flows that are active or being registered are listed; deleted and archived flows are not. The `meta` object is described in the [overview](../overview.md#pagination).

```json
{
  "items": [
    {
      "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
      "name": "Shopify orders to NetSuite",
      "description": "Sends new Shopify orders to NetSuite as sales orders.",
      "steps": [
        {
          "integrationId": "shopify",
          "connectionName": "My Shopify store",
          "alias": "shopify-pull-orders",
          "actionName": "Pull Orders",
          "requiredPullAck": false,
          "integrationConnectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f"
        }
      ],
      "triggerConfig": "{\"cron\":\"0 */15 * * * ?\"}",
      "enabled": true,
      "enableCertificationProgram": false,
      "flowStatus": "Active",
      "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "isTriggerPull": true,
      "requiredPullAck": false,
      "hasSameConfig": false,
      "internalTesting": false
    }
  ],
  "meta": {}
}
```

Each item has the same fields as [Get a Flow](get-flow.md#response), with `flowStatus` being `Active` or `WebhookProcessing`.

## Errors

No endpoint-specific errors.

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flows/grid" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"page":1,"pageSize":20}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flows/grid", new { page = 1, pageSize = 20 });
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/grid"))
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
const response = await fetch("https://{host}/api/flows/grid", {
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
    "https://{host}/api/flows/grid",
    headers={"Authorization": "Bearer {token}"},
    json={"page": 1, "pageSize": 20},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Flow](get-flow.md)
- [List Flows with Runs](get-flow-list.md)
- [API Overview](../overview.md)
