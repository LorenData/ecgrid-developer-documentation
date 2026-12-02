---
title: "Set Custom Connector Version Status"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Set Custom Connector Version Status

Sets a version of a custom connector owned by the authenticated caller to `Active`, `Deprecated` or `Disabled`. Disabling a version used by flow steps is not applied unless `force` is `true`; the response then lists the affected steps. The default version cannot be disabled.

## Endpoint

`PUT /api/custom-connectors/versions/{customConnectorVersionId:guid}/status`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `CustomConnectorEdit` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `customConnectorVersionId` | guid | Yes | The id of the version. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | string | Yes | `Active`, `Deprecated` or `Disabled`. |
| `force` | boolean | No | Set to `true` to disable the version even though flow steps use it. Default `false`. |

```json
{
  "status": "Disabled",
  "force": false
}
```

## Response

`200 OK` with the result. When `applied` is `false`, flow steps use the version and nothing was changed.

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
| `applied` | boolean | Whether the status was changed. |
| `impactedFlowSteps` | array | Flow steps that use the version. |
| `impactedFlowSteps[].flowStepId` | guid | The id of the affected step. |
| `impactedFlowSteps[].flowStepName` | string | The name of the affected step. |
| `impactedFlowSteps[].flowId` | guid | The id of the flow that holds the step. |
| `impactedFlowSteps[].actionTarget` | string | The connector action or trigger key the step uses. |

## Errors

| Status | When |
|---|---|
| `400` | `status` is not a valid value, or the caller is disabling the connector's default version. |
| `404` | The version does not exist, or its connector belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/custom-connectors/versions/{customConnectorVersionId}/status" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Disabled",
    "force": false
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/custom-connectors/versions/{customConnectorVersionId}/status", new
{
    status = "Disabled",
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
      "status": "Disabled",
      "force": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/versions/{customConnectorVersionId}/status"))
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
const response = await fetch("https://{host}/api/custom-connectors/versions/{customConnectorVersionId}/status", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ status: "Disabled", force: false }),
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
    "https://{host}/api/custom-connectors/versions/{customConnectorVersionId}/status",
    headers={"Authorization": "Bearer {token}"},
    json={"status": "Disabled", "force": False},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Custom Connector Versions](get-custom-connector-versions.md)
- [Set Default Custom Connector Version](set-default-custom-connector-version.md)
- [API Overview](../overview.md)
