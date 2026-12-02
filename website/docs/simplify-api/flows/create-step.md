---
title: "Create a Flow Step"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Flow Step

Adds an action step to a flow, after its parent step, together with the system steps it needs, and returns the step. If the flow is enabled, the step's webhook is registered. Returns 404 if the flow or action is not found.

## Endpoint

`POST /api/flows/{flowId}/steps`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowId` | guid | Yes | The id of the flow. Must equal `flowId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `flowId` | guid | Yes | The flow. Must equal the path value. |
| `actionId` | guid | Yes | The action the step performs. |
| `docTypeId` | guid | Yes | The document type of the step. |
| `integrationConnectionId` | guid | Conditional | The connection the step uses. Required unless the action is a system action. |
| `parentId` | guid | Conditional | The step this one follows. Required when the flow already has steps; omit it for the first (trigger) step. |
| `actionConfigJson` | string | No | The step configuration as JSON text. Must be valid JSON, with a valid file name prefix, and email subject and body within their length limits. |
| `conditionJson` | string | No | A condition for running the step, as JSON text. Must be valid JSON. |
| `requiredPullAck` | boolean | No | Whether the step waits for an acknowledgement after pulling. |

```json
{
  "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "actionId": "4b5c6d7e-8f9a-4b0c-9d1e-2f3a4b5c6d7e",
  "docTypeId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d",
  "integrationConnectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "parentId": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
  "actionConfigJson": "{}"
}
```

## Response

`200 OK` with the new step. The step has the fields listed in [Get a Flow Step](get-step.md#response).

## Errors

| Status | When |
|---|---|
| `400` | `flowId` in the path differs from the body, `actionId` or `docTypeId` is empty, a JSON field is not valid JSON, the connection is missing, the parent step is missing, the action is not available for the connection, or the action configuration is missing required mappings. |
| `404` | The flow does not exist in the authenticated caller's account, or the action cannot be found. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flows/{flowId}/steps" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"flowId":"{flowId}","actionId":"{actionId}","docTypeId":"{docTypeId}","integrationConnectionId":"{connectionId}","parentId":"{parentId}","actionConfigJson":"{}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/flows/{flowId}/steps", new
{
    flowId,
    actionId,
    docTypeId,
    integrationConnectionId,
    parentId,
    actionConfigJson = "{}"
});
response.EnsureSuccessStatusCode();
var step = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "flowId": "{flowId}",
      "actionId": "{actionId}",
      "docTypeId": "{docTypeId}",
      "integrationConnectionId": "{connectionId}",
      "parentId": "{parentId}",
      "actionConfigJson": "{}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{flowId}/steps"))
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
const response = await fetch("https://{host}/api/flows/{flowId}/steps", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    flowId: "{flowId}",
    actionId: "{actionId}",
    docTypeId: "{docTypeId}",
    integrationConnectionId: "{connectionId}",
    parentId: "{parentId}",
    actionConfigJson: "{}",
  }),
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
    "https://{host}/api/flows/{flowId}/steps",
    headers={"Authorization": "Bearer {token}"},
    json={
        "flowId": "{flowId}",
        "actionId": "{actionId}",
        "docTypeId": "{docTypeId}",
        "integrationConnectionId": "{connectionId}",
        "parentId": "{parentId}",
        "actionConfigJson": "{}",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Flow Step](get-step.md)
- [Update a Flow Step](update-step.md)
- [Delete a Flow Step](delete-step.md)
- [API Overview](../overview.md)
