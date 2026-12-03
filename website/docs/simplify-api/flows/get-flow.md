---
title: "Get a Flow"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Flow

Returns one flow of the authenticated caller's account with its steps, trigger configuration and status. Returns 404 if the flow is not found.

## Endpoint

`GET /api/flows/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the flow. |

## Response

`200 OK` with the flow.

```json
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
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The flow id. |
| `name` | string | The flow name. |
| `description` | string | Free-text description. |
| `steps` | array | The flow's steps in the order they run. |
| `steps[].integrationId` | string | The integration the step uses, such as `shopify`. |
| `steps[].connectionName` | string | The name of the connection the step uses. |
| `steps[].alias` | string | The action the step performs. |
| `steps[].actionName` | string | A readable name for the action. |
| `steps[].connectionMetadata` | string | Connection settings, as JSON. |
| `steps[].requiredPullAck` | boolean | Whether the step waits for an acknowledgement after pulling. |
| `steps[].integrationConnectionId` | guid | The connection the step uses. |
| `triggerConfig` | string | The configuration of the first step (the trigger), as JSON. |
| `enabled` | boolean | Whether the flow is switched on. |
| `enableCertificationProgram` | boolean | Whether the flow is used by a certification program. |
| `flowStatus` | string | The flow status, such as `Active`. |
| `createdBy` | guid | The account that owns the flow. |
| `isTriggerPull` | boolean | Whether the flow starts by pulling on a schedule. |
| `requiredPullAck` | boolean | Whether any step waits for an acknowledgement after pulling. |
| `hasSameConfig` | boolean | Whether another flow has the same trigger configuration. |
| `internalTesting` | boolean | Whether the flow is in internal testing mode. |

## Errors

| Status | When |
|---|---|
| `404` | The flow does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flows/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/flows/{flowId}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{id}"))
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
const response = await fetch("https://{host}/api/flows/{id}", {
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
    "https://{host}/api/flows/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Trigger a Flow](trigger-flow.md)
- [API Overview](../overview.md)
