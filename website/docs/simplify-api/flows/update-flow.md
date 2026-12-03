---
title: "Update a Flow"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Flow

Updates the name and description of a flow of the authenticated caller's account. The id in the path must match the id in the body, and the name must be unique among the account's flows.

## Endpoint

`PUT /api/flows/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the flow. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The flow. Must equal the path value. |
| `name` | string | Yes | The new name. Up to 400 characters. Must be unique among the authenticated caller's other active flows. |
| `description` | string | No | The new description. Up to 400 characters. |

```json
{
  "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "name": "Shopify orders to NetSuite (v2)",
  "description": "Sends new Shopify orders to NetSuite as sales orders."
}
```

## Response

`204 No Content` when the flow is updated.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, `name` is empty, too long or already used by another active flow, or `description` is too long. |
| `404` | The flow does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/flows/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","name":"Shopify orders to NetSuite (v2)","description":"Sends new Shopify orders to NetSuite as sales orders."}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/flows/{flowId}", new
{
    id = flowId,
    name = "Shopify orders to NetSuite (v2)",
    description = "Sends new Shopify orders to NetSuite as sales orders."
});
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "id": "{id}",
      "name": "Shopify orders to NetSuite (v2)",
      "description": "Sends new Shopify orders to NetSuite as sales orders."
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{id}"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/flows/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
    name: "Shopify orders to NetSuite (v2)",
    description: "Sends new Shopify orders to NetSuite as sales orders.",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/flows/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
        "name": "Shopify orders to NetSuite (v2)",
        "description": "Sends new Shopify orders to NetSuite as sales orders.",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Flow](get-flow.md)
- [Create a Flow](create-flow.md)
- [API Overview](../overview.md)
