---
title: "List Flows Using a Custom Connector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Flows Using a Custom Connector

Returns all flows in a single response that use connections of a custom connector visible to the authenticated caller, with the connector version each uses and the owning account name. Deleted flows are excluded. Returns 404 if the connector is not visible to the caller.

## Endpoint

`GET /api/custom-connectors/{customConnectorId}/dependent-flows`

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

`200 OK` with an array of flows, sorted by flow name.

```json
[
  {
    "flowId": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
    "flowName": "Orders to Acme ERP",
    "subAccountName": "Acme Customer Inc.",
    "connectorVersionSemVer": "1.0.0",
    "enabled": true
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].flowId` | guid | The flow id. |
| `[].flowName` | string | The flow name. |
| `[].subAccountName` | string | The company name of the account that owns the flow, or its display name when there is no company name. |
| `[].connectorVersionSemVer` | string | The connector version the flow's connection uses. |
| `[].enabled` | boolean | Whether the flow is switched on. |

## Errors

| Status | When |
|---|---|
| `404` | The connector does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-connectors/{customConnectorId}/dependent-flows" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-connectors/{customConnectorId}/dependent-flows");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}/dependent-flows"))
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
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}/dependent-flows", {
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
    "https://{host}/api/custom-connectors/{customConnectorId}/dependent-flows",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Custom Connector](get-custom-connector-detail.md)
- [Enable or Disable a Custom Connector](toggle-custom-connector.md)
- [API Overview](../overview.md)
