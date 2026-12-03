---
title: "Toggle Flows in Bulk"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Toggle Flows in Bulk

Switches the enabled state or the internal testing mode of several flows of the authenticated caller's account to the opposite of their current value, and returns the new state of each flow. Flows with fewer than two steps and flows not found are skipped. The `actionType` in the path must match the body.

## Endpoint

`POST /api/flows/bulk-action/{actionType}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `actionType` | string | Yes | `ToggleEnabled` or `ToggleInternalTesting`. Must equal `bulkActionType` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `bulkActionType` | string | Yes | `ToggleEnabled` or `ToggleInternalTesting`. Must equal the `actionType` in the path. |
| `ids` | array | Yes | The ids of the flows to toggle. Must not be empty. |

```json
{
  "bulkActionType": "ToggleEnabled",
  "ids": [
    "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
    "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"
  ]
}
```

## Response

`200 OK` with the new state of each flow that was changed.

```json
{
  "stateKind": "Enabled",
  "flows": [
    { "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10", "state": true }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `stateKind` | string | Which setting was toggled: the enabled state or the internal testing state. |
| `flows` | array | The flows that were changed. |
| `flows[].id` | guid | The flow id. |
| `flows[].state` | boolean | The new value of the setting. |

This call only changes the flag. Unlike [Toggle a Flow](toggle-flow.md), it does not register or remove webhooks and does not check for a detector.

## Errors

| Status | When |
|---|---|
| `400` | `actionType` in the path differs from `bulkActionType` in the body, `bulkActionType` is not a valid value, or `ids` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flows/bulk-action/ToggleEnabled" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"bulkActionType":"ToggleEnabled","ids":["0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10"]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flows/bulk-action/ToggleEnabled", new
{
    bulkActionType = "ToggleEnabled",
    ids = new[] { flowId }
});
response.EnsureSuccessStatusCode();
var result = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "bulkActionType": "ToggleEnabled",
      "ids": [
        "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10"
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/bulk-action/ToggleEnabled"))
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
const response = await fetch("https://{host}/api/flows/bulk-action/ToggleEnabled", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    bulkActionType: "ToggleEnabled",
    ids: ["0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10"],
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
    "https://{host}/api/flows/bulk-action/ToggleEnabled",
    headers={"Authorization": "Bearer {token}"},
    json={
        "bulkActionType": "ToggleEnabled",
        "ids": ["0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10"],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Toggle a Flow](toggle-flow.md)
- [Toggle Flow Test Mode](toggle-internal-testing.md)
- [API Overview](../overview.md)
