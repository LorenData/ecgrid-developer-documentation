---
title: "Update a Built-in Step"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Built-in Step

Replaces the configuration of a built-in step. The steps that depend on it are rebuilt when its document type differs from the preceding step or when `shouldMap` is true, and are removed otherwise.

## Endpoint

`PUT /api/flows/{flowId}/builtin-steps/{stepId}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowId` | guid | Yes | The id of the flow. Must equal `flowId` in the body. |
| `stepId` | guid | Yes | The id of the step. Must equal `stepId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `flowId` | guid | Yes | The flow. Must equal the path value. |
| `stepId` | guid | Yes | The step. Must equal the path value. |
| `shouldMap` | boolean | No | `true` to rebuild the map, validation and value-extraction steps that depend on this step. |
| `actionConfigJson` | string | No | The new step configuration as JSON text. Must be valid JSON when given. |

```json
{
  "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "stepId": "9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d",
  "shouldMap": true,
  "actionConfigJson": "{}"
}
```

## Response

`204 No Content` when the step is updated.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, an id is empty, or `actionConfigJson` is not valid JSON. |
| `404` | The flow, the step or the step's parent step does not exist in the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/flows/{flowId}/builtin-steps/{stepId}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"flowId":"{flowId}","stepId":"{stepId}","shouldMap":true,"actionConfigJson":"{}"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/flows/{flowId}/builtin-steps/{stepId}", new
{
    flowId,
    stepId,
    shouldMap = true,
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
      "flowId": "{flowId}",
      "stepId": "{stepId}",
      "shouldMap": true,
      "actionConfigJson": "{}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{flowId}/builtin-steps/{stepId}"))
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
const response = await fetch("https://{host}/api/flows/{flowId}/builtin-steps/{stepId}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    flowId: "{flowId}",
    stepId: "{stepId}",
    shouldMap: true,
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
    "https://{host}/api/flows/{flowId}/builtin-steps/{stepId}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "flowId": "{flowId}",
        "stepId": "{stepId}",
        "shouldMap": True,
        "actionConfigJson": "{}",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Create a Built-in Step](create-builtin-step.md)
- [Delete a Built-in Step](delete-builtin-step.md)
- [API Overview](../overview.md)
