---
title: "List Custom Connector Versions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Custom Connector Versions

Returns all versions of a custom connector visible to the authenticated caller, newest first, in a single response. Each item shows its status, whether it is the default, its action and trigger keys, the number of connections using it and its build outcome. Returns 404 if the connector is not visible.

## Endpoint

`GET /api/custom-connectors/{customConnectorId}/versions`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CustomConnectorRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `customConnectorId` | guid | Yes | The id of the connector. |

## Response

`200 OK` with an array of versions.

```json
[
  {
    "id": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
    "semVer": "1.0.0",
    "status": "Active",
    "createdOn": "2026-10-20T09:15:00Z",
    "isDefault": true,
    "connectorEnabled": true,
    "actionKeys": [
      "send-order"
    ],
    "triggerKeys": [
      "order-created"
    ],
    "connectionCount": 3,
    "buildOutcome": "Succeeded",
    "durationMs": 4200,
    "warnings": []
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The version id. |
| `[].semVer` | string | The version number. |
| `[].status` | string | `Active`, `Deprecated` or `Disabled`. |
| `[].createdOn` | date-time | When the version was added. |
| `[].isDefault` | boolean | Whether this is the default version. |
| `[].connectorEnabled` | boolean | Whether the connector is switched on. |
| `[].actionKeys` | array | The actions the version offers. |
| `[].triggerKeys` | array | The triggers the version offers. |
| `[].connectionCount` | integer | How many connections use the version. |
| `[].buildOutcome` | string | `Succeeded`, `SucceededWithWarnings` or `Failed`. |
| `[].durationMs` | integer | How long the build took, in milliseconds. |
| `[].warnings[]` | array | Build warnings. Each entry has `code`, `affectedComponent` and `message`. |

## Errors

| Status | When |
|---|---|
| `404` | The connector does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-connectors/{customConnectorId}/versions" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-connectors/{customConnectorId}/versions");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}/versions"))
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
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}/versions", {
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
    "https://{host}/api/custom-connectors/{customConnectorId}/versions",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Custom Connector](get-custom-connector-detail.md)
- [Upload a Custom Connector Version](upload-custom-connector-version.md)
- [Delete a Custom Connector Version](delete-custom-connector-version.md)
- [API Overview](../overview.md)
