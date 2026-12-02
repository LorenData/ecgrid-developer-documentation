---
title: "Get a Custom Connector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Custom Connector

Returns a custom connector visible to the authenticated caller, with its default version, authentication type, action and trigger keys, uploader and the outcome of the default version's build. Includes whether the caller can edit it. Returns 404 if not visible.

## Endpoint

`GET /api/custom-connectors/{customConnectorId}/detail`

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

`200 OK` with the connector.

```json
{
  "id": "4e3d2c1b-0a9f-4e8d-8c7b-6a5f4e3d2c1b",
  "alias": "acme-erp",
  "name": "Acme ERP",
  "description": "Sends orders to Acme ERP.",
  "logoPath": "custom-connectors/logos/acme-erp.png",
  "createdOn": "2026-10-20T09:15:00Z",
  "defaultVersionSemVer": "1.0.0",
  "defaultVersionStatus": "Active",
  "enabled": true,
  "authType": "ApiKey",
  "actionKeys": [
    "send-order"
  ],
  "triggerKeys": [
    "order-created"
  ],
  "uploadedByName": "Host",
  "canEdit": true,
  "buildOutcome": "Succeeded",
  "durationMs": 4200,
  "warnings": []
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The connector id. |
| `alias` | string | The connector alias. |
| `name` | string | The connector name. |
| `description` | string | The connector description. |
| `logoPath` | string | The path of the logo, if any. |
| `createdOn` | date-time | When the connector was created. |
| `defaultVersionSemVer` | string | The default version number. |
| `defaultVersionStatus` | string | `Active`, `Deprecated` or `Disabled`. |
| `enabled` | boolean | Whether the connector is switched on. |
| `authType` | string | `ApiKey`, `Basic` or `OAuth2`. |
| `actionKeys` | array | The actions the default version offers. |
| `triggerKeys` | array | The triggers the default version offers. |
| `uploadedByName` | string | The name of the account that owns the connector. |
| `canEdit` | boolean | Whether the caller can change the connector. |
| `buildOutcome` | string | `Succeeded`, `SucceededWithWarnings` or `Failed`, for the default version. |
| `durationMs` | integer | How long the default version's build took, in milliseconds. |
| `warnings[]` | array | Build warnings of the default version. Each entry has `code`, `affectedComponent` and `message`. |

## Errors

| Status | When |
|---|---|
| `404` | The connector does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-connectors/{customConnectorId}/detail" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-connectors/{customConnectorId}/detail");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}/detail"))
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
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}/detail", {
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
    "https://{host}/api/custom-connectors/{customConnectorId}/detail",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Custom Connectors](get-custom-connector-list.md)
- [List Custom Connector Versions](get-custom-connector-versions.md)
- [Update a Custom Connector](update-custom-connector.md)
- [API Overview](../overview.md)
