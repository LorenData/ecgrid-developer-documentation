---
title: "Retrigger a Shopify Order"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Retrigger a Shopify Order

Downloads the latest version of the Shopify order behind a flow run owned by the authenticated caller and runs the flow's later steps again in the background. Returns 400 if the flow run is still pending or was not started by a Shopify updated-order trigger.

## Endpoint

`POST /api/flow-instances/{flowInstanceId}/retrigger-shopify-order`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowInstanceEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowInstanceId` | guid | Yes | The id of the flow run. |

## Request Body

None.

## Response

`204 No Content` when the order has been fetched again and the flow run is queued. The flow run goes back to `Pending`.

## Errors

| Status | When |
|---|---|
| `400` | The flow run is still in progress, it has no Shopify updated-order trigger, the trigger has no order id, or the trigger has no connection. |
| `404` | The flow run does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/{flowInstanceId}/retrigger-shopify-order" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsync($"/api/flow-instances/{flowInstanceId}/retrigger-shopify-order", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/{flowInstanceId}/retrigger-shopify-order"))
    .header("Authorization", "Bearer {token}")
    .POST(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/flow-instances/{flowInstanceId}/retrigger-shopify-order", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/flow-instances/{flowInstanceId}/retrigger-shopify-order",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Reprocess a Flow Run Document](rerun-flow-instance.md)
- [API Overview](../overview.md)
