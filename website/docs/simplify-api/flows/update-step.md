---
title: "Update a Flow Step"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Flow Step

Updates the configuration, condition, action, connection or document type of a step. When the action or document type changes, the step and its system steps are replaced. If the flow is enabled and the action or connection changes, the new webhook is registered and the old one removed.

## Endpoint

`PUT /api/flows/{flowId}/steps/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowId` | guid | Yes | The id of the flow. Must equal `flowId` in the body. |
| `id` | guid | Yes | The id of the step. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The step. Must not be empty and must equal the path value. |
| `flowId` | guid | Yes | The flow. Must equal the path value. |
| `actionId` | guid | Yes | The action the step performs. |
| `docTypeId` | guid | Yes | The document type of the step. |
| `integrationConnectionId` | guid | No | The connection the step uses. |
| `parentId` | guid | No | The step this one follows. |
| `name` | string | No | Ignored when the action is known; the name is taken from the action. |
| `actionConfigJson` | string | No | The step configuration as JSON text. Must be valid JSON, with a valid file name prefix, and email subject and body within their length limits. |
| `conditionJson` | string | No | A condition for running the step, as JSON text. Must be valid JSON. |
| `requiredPullAck` | boolean | No | Whether the step waits for an acknowledgement after pulling. |

```json
{
  "id": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
  "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "actionId": "4b5c6d7e-8f9a-4b0c-9d1e-2f3a4b5c6d7e",
  "docTypeId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d",
  "integrationConnectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "actionConfigJson": "{}"
}
```

## Response

`204 No Content` when the step is updated. When the action or document type changes, the step is replaced by a new step with a new id.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, `id` is empty, a JSON field is not valid JSON, the action is not available for the connection, or the action configuration is missing required mappings. |
| `404` | The flow or the step does not exist in the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/flows/{flowId}/steps/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","flowId":"{flowId}","actionId":"{actionId}","docTypeId":"{docTypeId}","integrationConnectionId":"{connectionId}","actionConfigJson":"{}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/flows/{flowId}/steps/{stepId}", new
{
    id = stepId,
    flowId,
    actionId,
    docTypeId,
    integrationConnectionId,
    actionConfigJson = "{}"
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
      "flowId": "{flowId}",
      "actionId": "{actionId}",
      "docTypeId": "{docTypeId}",
      "integrationConnectionId": "{connectionId}",
      "actionConfigJson": "{}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{flowId}/steps/{id}"))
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
const response = await fetch("https://{host}/api/flows/{flowId}/steps/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
    flowId: "{flowId}",
    actionId: "{actionId}",
    docTypeId: "{docTypeId}",
    integrationConnectionId: "{connectionId}",
    actionConfigJson: "{}",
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
    "https://{host}/api/flows/{flowId}/steps/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
        "flowId": "{flowId}",
        "actionId": "{actionId}",
        "docTypeId": "{docTypeId}",
        "integrationConnectionId": "{connectionId}",
        "actionConfigJson": "{}",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Flow Step](get-step.md)
- [Create a Flow Step](create-step.md)
- [Delete a Flow Step](delete-step.md)
- [API Overview](../overview.md)
