---
title: "Enable or Disable a Custom Connector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Enable or Disable a Custom Connector

Enables or disables a custom connector owned by the authenticated caller, without changing its versions' own statuses. Disabling a connector used by flow steps is not applied unless `force` is `true`; the response then lists the affected steps.

## Endpoint

`PUT /api/custom-connectors/{customConnectorId:guid}/toggle`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `CustomConnectorEdit` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `customConnectorId` | guid | Yes | The id of the connector. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `enabled` | boolean | Yes | `true` to enable, `false` to disable. |
| `force` | boolean | No | Set to `true` to disable the connector even though flow steps use it. Default `false`. |

```json
{
  "enabled": false,
  "force": false
}
```

## Response

`200 OK` with the result. When `applied` is `false`, flow steps use the connector and nothing was changed.

```json
{
  "applied": false,
  "enabled": true,
  "impactedFlowSteps": [
    {
      "flowStepId": "3a2b1c0d-9e8f-4a7b-8c6d-5e4f3a2b1c0d",
      "flowStepName": "Send orders",
      "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
      "actionTarget": "send-order"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `applied` | boolean | Whether the change was made. |
| `enabled` | boolean | The state of the connector after the call. |
| `impactedFlowSteps` | array | Flow steps that use the connector. |
| `impactedFlowSteps[].flowStepId` | guid | The id of the affected step. |
| `impactedFlowSteps[].flowStepName` | string | The name of the affected step. |
| `impactedFlowSteps[].flowId` | guid | The id of the flow that holds the step. |
| `impactedFlowSteps[].actionTarget` | string | The connector action or trigger key the step uses. |

## Errors

| Status | When |
|---|---|
| `404` | The connector does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/custom-connectors/{customConnectorId}/toggle" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "enabled": false,
    "force": false
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/custom-connectors/{customConnectorId}/toggle", new
{
    enabled = false,
    force = false
});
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
      "enabled": false,
      "force": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}/toggle"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}/toggle", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ enabled: false, force: false }),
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
    "https://{host}/api/custom-connectors/{customConnectorId}/toggle",
    headers={"Authorization": "Bearer {token}"},
    json={"enabled": False, "force": False},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Delete a Custom Connector](delete-custom-connector.md)
- [Get a Custom Connector](get-custom-connector-detail.md)
- [API Overview](../overview.md)
