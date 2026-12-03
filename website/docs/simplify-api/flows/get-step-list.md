---
title: "List Flow Steps"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Flow Steps

Returns all steps of a flow in a single response, ordered as they run. Steps that convert documents also list the maps that can be applied between the preceding step and that step.

## Endpoint

`GET /api/flows/{flowId}/steps`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowId` | guid | Yes | The id of the flow. |

## Response

`200 OK` with an array of steps ordered by `sortOrder`. The list is empty when the flow does not exist or belongs to another account.

```json
[
  {
    "id": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
    "name": "Pull Orders",
    "actionAlias": "shopify-pull-orders",
    "actionConfigJson": "{\"cron\":\"0 */15 * * * ?\"}",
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
]
```

Each step has the fields listed in [Get a Flow Step](get-step.md#response).

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flows/{flowId}/steps" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/flows/{flowId}/steps");
response.EnsureSuccessStatusCode();
var steps = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{flowId}/steps"))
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
const response = await fetch("https://{host}/api/flows/{flowId}/steps", {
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
    "https://{host}/api/flows/{flowId}/steps",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Flow Step](get-step.md)
- [Create a Flow Step](create-step.md)
- [Get a Flow](get-flow.md)
- [API Overview](../overview.md)
