---
title: "Set Default Custom Connector Version"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Set Default Custom Connector Version

Makes one version the default of a custom connector owned by the authenticated caller. If flow steps use actions the new default no longer offers, it is not applied unless `force` is `true`; the response then lists the affected steps. A disabled version cannot be the default.

## Endpoint

`PUT /api/custom-connectors/{customConnectorId}/default-version`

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
| `newDefaultVersionId` | guid | Yes | The id of the version to make the default. It must belong to the connector. |
| `force` | boolean | No | Set to `true` to switch even though some flow steps would lose their action. Default `false`. |

```json
{
  "newDefaultVersionId": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
  "force": false
}
```

## Response

`200 OK` with the result. When `applied` is `false`, nothing was changed.

```json
{
  "applied": false,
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
| `applied` | boolean | Whether the default was changed. |
| `impactedFlowSteps` | array | Flow steps that use an action the new version does not offer. |
| `impactedFlowSteps[].flowStepId` | guid | The id of the affected step. |
| `impactedFlowSteps[].flowStepName` | string | The name of the affected step. |
| `impactedFlowSteps[].flowId` | guid | The id of the flow that holds the step. |
| `impactedFlowSteps[].actionTarget` | string | The connector action or trigger key the step uses. |

## Errors

| Status | When |
|---|---|
| `400` | `newDefaultVersionId` is empty, or the version is disabled. |
| `404` | The connector does not exist or belongs to another account, or the version does not belong to the connector. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/custom-connectors/{customConnectorId}/default-version" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "newDefaultVersionId": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
    "force": false
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/custom-connectors/{customConnectorId}/default-version", new
{
    newDefaultVersionId = "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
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
      "newDefaultVersionId": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
      "force": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}/default-version"))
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
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}/default-version", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    newDefaultVersionId: "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
    force: false,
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

response = requests.put(
    "https://{host}/api/custom-connectors/{customConnectorId}/default-version",
    headers={"Authorization": "Bearer {token}"},
    json={
        "newDefaultVersionId": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
        "force": False,
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Custom Connector Versions](get-custom-connector-versions.md)
- [Set Custom Connector Version Status](set-custom-connector-version-status.md)
- [API Overview](../overview.md)
