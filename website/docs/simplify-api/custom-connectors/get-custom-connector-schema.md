---
title: "Get a Custom Connector Schema"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Custom Connector Schema

Returns what is needed to create a connection for a custom connector visible to the authenticated caller: authentication type and fields, triggers, and the active versions that can be chosen. `integrationId` accepts the connector's integration ID or its alias. Returns 404 if not found and 400 if it has no default version.

## Endpoint

`GET /api/custom-connectors/schema/{integrationId}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `integrationId` | string | Yes | The integration id such as `cc_acme-erp`, or just the alias. |

## Response

`200 OK` with the schema.

```json
{
  "authType": "ApiKey",
  "fields": [
    {
      "key": "apiKey",
      "label": "API key",
      "secret": true,
      "required": true
    }
  ],
  "supportsSandbox": false,
  "triggers": [
    {
      "key": "order-created",
      "kind": "Webhook",
      "fields": []
    }
  ],
  "defaultVersionId": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
  "activeVersions": [
    {
      "id": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
      "semVer": "1.0.0",
      "supportsSandbox": false
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `authType` | string | `ApiKey`, `Basic` or `OAuth2`. Omitted when the connector declares no authentication. |
| `fields` | array | The authentication fields to ask for. |
| `fields[].key` | string | The field key. |
| `fields[].label` | string | The label to show. |
| `fields[].secret` | boolean | Whether the value is a secret. |
| `fields[].required` | boolean | Whether the field is required. |
| `supportsSandbox` | boolean | Whether the default version has a sandbox environment. |
| `triggers` | array | The triggers the connector offers. |
| `triggers[].key` | string | The trigger key. |
| `triggers[].kind` | string | `Schedule` or `Webhook`. |
| `triggers[].fields` | array | Extra fields of the trigger, with the same shape as `fields`. |
| `defaultVersionId` | guid | The id of the default version. |
| `activeVersions` | array | The active versions to choose from. Empty when the connector is disabled. |
| `activeVersions[].id` | guid | The version id. |
| `activeVersions[].semVer` | string | The version number. |
| `activeVersions[].supportsSandbox` | boolean | Whether the version has a sandbox environment. |

## Errors

| Status | When |
|---|---|
| `400` | The connector has no default version or its manifest cannot be read. |
| `404` | No connector has that alias. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-connectors/schema/{integrationId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-connectors/schema/{integrationId}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/schema/{integrationId}"))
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
const response = await fetch("https://{host}/api/custom-connectors/schema/{integrationId}", {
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
    "https://{host}/api/custom-connectors/schema/{integrationId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Custom Connector](get-custom-connector-detail.md)
- [List Custom Connector Versions](get-custom-connector-versions.md)
- [API Overview](../overview.md)
