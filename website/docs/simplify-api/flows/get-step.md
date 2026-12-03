---
title: "Get a Flow Step"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Flow Step

Returns one step of a flow with its configuration, condition and connection. Returns 404 if the flow or step is not found.

## Endpoint

`GET /api/flows/{flowId}/steps/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowId` | guid | Yes | The id of the flow. |
| `id` | guid | Yes | The id of the step. |

## Response

`200 OK` with the step.

```json
{
  "id": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
  "name": "Pull Orders",
  "actionAlias": "shopify-pull-orders",
  "actionConfigJson": "{\"cron\":\"0 */15 * * * ?\"}",
  "conditionJson": null,
  "sortOrder": 100,
  "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "actionId": "4b5c6d7e-8f9a-4b0c-9d1e-2f3a4b5c6d7e",
  "docTypeId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d",
  "integrationConnectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "hasDocuments": true,
  "isFlowEnabled": true,
  "requiredPullAck": false,
  "maps": [],
  "flowMapStatus": "None",
  "flowStatus": "Active"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The step id. |
| `name` | string | A readable name of the step's action. |
| `actionAlias` | string | The action the step performs. |
| `actionConfigJson` | string | The step configuration, as JSON text. |
| `conditionJson` | string | The condition that decides whether the step runs, as JSON text. |
| `sortOrder` | integer | The position of the step in the flow. |
| `flowId` | guid | The flow the step belongs to. |
| `actionId` | guid | The action id. |
| `docTypeId` | guid | The document type of the step. |
| `integrationConnectionId` | guid | The connection the step uses. |
| `hasDocuments` | boolean | Whether documents have been processed by this step. |
| `dependOn` | guid | For a system step, the step it belongs to. |
| `connectionMetadata` | string | Connection settings, as JSON text. |
| `isFlowEnabled` | boolean | Whether the flow is switched on. |
| `requiredPullAck` | boolean | Whether the step waits for an acknowledgement after pulling. |
| `maps` | array | The maps available for the step. Filled in by [List Flow Steps](get-step-list.md), empty here. |
| `parentId` | guid | The step before this one in the flow. |
| `flowMapStatus` | string | `None`, `NotCompiled` or `Compiled`. |
| `flowStatus` | string | The flow status: `Active`, `Archived`, `Deleted` or `WebhookProcessing`. |

## Errors

| Status | When |
|---|---|
| `404` | The step does not exist in that flow, or the flow belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flows/{flowId}/steps/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/flows/{flowId}/steps/{stepId}");
response.EnsureSuccessStatusCode();
var step = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{flowId}/steps/{id}"))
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
const response = await fetch("https://{host}/api/flows/{flowId}/steps/{id}", {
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
    "https://{host}/api/flows/{flowId}/steps/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Flow Steps](get-step-list.md)
- [Update a Flow Step](update-step.md)
- [Get a Flow](get-flow.md)
- [API Overview](../overview.md)
