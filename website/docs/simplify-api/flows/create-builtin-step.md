---
title: "Create a Built-in Step"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Built-in Step

Adds a built-in step such as a map to a flow, after the step identified by `stepId`, and returns it. A map step also gets its validation and value-extraction steps. Returns 404 if the flow, step or action is not found.

## Endpoint

`POST /api/flows/{flowId}/builtin-steps`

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
| `actionId` | guid | Yes | The built-in action to add. |
| `stepId` | guid | Yes | The existing step the new step is attached to. It must have a parent step in the same flow. |
| `actionConfigJson` | string | No | The step configuration as JSON text. Must be valid JSON when given. |

```json
{
  "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "actionId": "4b5c6d7e-8f9a-4b0c-9d1e-2f3a4b5c6d7e",
  "stepId": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
  "actionConfigJson": "{}"
}
```

## Response

`200 OK` with the new step.

```json
{
  "id": "9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d",
  "name": "Execute Map",
  "actionAlias": "system-execute-map",
  "actionConfigJson": "{}",
  "sortOrder": 250,
  "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "actionId": "4b5c6d7e-8f9a-4b0c-9d1e-2f3a4b5c6d7e",
  "docTypeId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d",
  "hasDocuments": false,
  "dependOn": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
  "isFlowEnabled": false,
  "requiredPullAck": false,
  "maps": [],
  "flowMapStatus": "None",
  "flowStatus": "Active"
}
```

The response has the same fields as [Get a Flow Step](get-step.md#response).

## Errors

| Status | When |
|---|---|
| `400` | `flowId` in the path differs from the body, `actionId` is empty, or `actionConfigJson` is not valid JSON. |
| `404` | The flow, the step, its parent step or the action does not exist in the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flows/{flowId}/builtin-steps" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"flowId":"{flowId}","actionId":"{actionId}","stepId":"{stepId}","actionConfigJson":"{}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/flows/{flowId}/builtin-steps", new
{
    flowId,
    actionId,
    stepId,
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
      "stepId": "{stepId}",
      "actionConfigJson": "{}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{flowId}/builtin-steps"))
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
const response = await fetch("https://{host}/api/flows/{flowId}/builtin-steps", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    flowId: "{flowId}",
    actionId: "{actionId}",
    stepId: "{stepId}",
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
    "https://{host}/api/flows/{flowId}/builtin-steps",
    headers={"Authorization": "Bearer {token}"},
    json={
        "flowId": "{flowId}",
        "actionId": "{actionId}",
        "stepId": "{stepId}",
        "actionConfigJson": "{}",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update a Built-in Step](update-builtin-step.md)
- [Delete a Built-in Step](delete-builtin-step.md)
- [List Flow Steps](get-step-list.md)
- [API Overview](../overview.md)
