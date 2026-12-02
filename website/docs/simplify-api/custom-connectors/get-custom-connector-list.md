---
title: "List Custom Connectors"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Custom Connectors

Returns all custom connectors visible to the authenticated caller in a single response, sorted by name. Each item shows its default version and status, whether it is enabled, and whether the caller can edit it.

## Endpoint

`GET /api/custom-connectors/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CustomConnectorRead` |

## Response

`200 OK` with an array of connectors.

```json
[
  {
    "id": "4e3d2c1b-0a9f-4e8d-8c7b-6a5f4e3d2c1b",
    "alias": "acme-erp",
    "name": "Acme ERP",
    "logoPath": "custom-connectors/logos/acme-erp.png",
    "defaultVersionSemVer": "1.0.0",
    "defaultVersionStatus": "Active",
    "enabled": true,
    "canEdit": true
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The connector id. |
| `[].alias` | string | The connector alias. |
| `[].name` | string | The connector name. |
| `[].logoPath` | string | The path of the logo, if any. |
| `[].defaultVersionSemVer` | string | The default version number. Omitted when there is none. |
| `[].defaultVersionStatus` | string | `Active`, `Deprecated` or `Disabled`. Omitted when there is no default version. |
| `[].enabled` | boolean | Whether the connector is switched on. |
| `[].canEdit` | boolean | Whether the caller owns the connector and can change it. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-connectors/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-connectors/list");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/list"))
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
const response = await fetch("https://{host}/api/custom-connectors/list", {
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
    "https://{host}/api/custom-connectors/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Custom Connector](get-custom-connector-detail.md)
- [Create a Custom Connector](add-custom-connector.md)
- [API Overview](../overview.md)
