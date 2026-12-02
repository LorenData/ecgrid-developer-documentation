---
title: "Toggle a Flow"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Toggle a Flow

Switches a flow of the authenticated caller's account on when it is off and off when it is on, and returns its new state. Switching on registers the flow's webhooks and requires a detector for the trigger document type. A flow needs a trigger and at least one action.

## Endpoint

`PUT /api/flows/{id}/toggle`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the flow. |

## Request Body

None.

## Response

`200 OK` with the flow and its new state.

```json
{
  "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "name": "Shopify orders to NetSuite",
  "enabled": true
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The flow id. |
| `name` | string | The flow name. |
| `enabled` | boolean | Whether the flow is now switched on. |

## Errors

| Status | When |
|---|---|
| `400` | The flow has fewer than two steps, or the authenticated caller is switching it on and its trigger document type has no detector configured. Registering the webhooks can also fail. |
| `404` | The flow does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/flows/{id}/toggle" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsync($"/api/flows/{flowId}/toggle", null);
response.EnsureSuccessStatusCode();
var flow = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{id}/toggle"))
    .header("Authorization", "Bearer {token}")
    .PUT(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/flows/{id}/toggle", {
  method: "PUT",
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

response = requests.put(
    "https://{host}/api/flows/{id}/toggle",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Toggle Flow Test Mode](toggle-internal-testing.md)
- [Toggle Flows in Bulk](bulk-action-flows.md)
- [Trigger a Flow](trigger-flow.md)
- [API Overview](../overview.md)
