---
title: "Delete a Custom Connector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Delete a Custom Connector

Deletes a custom connector owned by the authenticated caller, with all its versions and actions. Fails if connections use any version or if it is in an integration pack. If flow steps use its actions, nothing is deleted and the response lists those steps. Upload history is kept.

## Endpoint

`DELETE /api/custom-connectors/{customConnectorId:guid}`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `CustomConnectorDelete` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `customConnectorId` | guid | Yes | The id of the connector to delete. |

## Request Body

None.

## Response

`200 OK` with the result. When `deleted` is `false`, flow steps block the deletion and nothing was changed.

```json
{
  "deleted": false,
  "blockedByFlowSteps": [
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
| `deleted` | boolean | Whether the connector was deleted. |
| `blockedByFlowSteps` | array | Flow steps that use the connector's actions. |
| `blockedByFlowSteps[].flowStepId` | guid | The id of the affected step. |
| `blockedByFlowSteps[].flowStepName` | string | The name of the affected step. |
| `blockedByFlowSteps[].flowId` | guid | The id of the flow that holds the step. |
| `blockedByFlowSteps[].actionTarget` | string | The connector action or trigger key the step uses. |

## Errors

| Status | When |
|---|---|
| `400` | Connections are still pinned to one of its versions, or it is still part of an integration pack. |
| `404` | The connector does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/custom-connectors/{customConnectorId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/custom-connectors/{customConnectorId}");
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}"))
    .header("Authorization", "Bearer {token}")
    .DELETE()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}", {
  method: "DELETE",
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

response = requests.delete(
    "https://{host}/api/custom-connectors/{customConnectorId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Custom Connector](get-custom-connector-detail.md)
- [Enable or Disable a Custom Connector](toggle-custom-connector.md)
- [API Overview](../overview.md)
