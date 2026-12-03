---
title: "Update a Custom Connector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Custom Connector

Updates the name, description and logo of a custom connector owned by the authenticated caller, and the integration entry that represents it. Pass `isResetLogo` to remove the logo. Returns the new logo path. Returns 404 if the connector is not owned by the caller.

## Endpoint

`PUT /api/custom-connectors/{customConnectorId:guid}`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `CustomConnectorEdit` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `customConnectorId` | guid | Yes | The id of the connector to update. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The new name. Maximum 200 characters. |
| `description` | string | No | The new description. |
| `logo` | string | No | A new logo image, as base64. It must pass the image file checks. Ignored when `isResetLogo` is `true`. |
| `isResetLogo` | boolean | No | Set to `true` to remove the current logo. |

```json
{
  "name": "Acme ERP",
  "description": "Sends orders to Acme ERP.",
  "isResetLogo": false
}
```

## Response

`200 OK` with the logo path.

```json
{
  "logoPath": "custom-connectors/logos/acme-erp.png"
}
```

| Field | Type | Description |
|---|---|---|
| `logoPath` | string | The path of the logo after the update. Omitted when there is no logo. |

## Errors

| Status | When |
|---|---|
| `400` | `name` is empty or longer than 200 characters, or the logo is invalid. |
| `404` | The connector does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/custom-connectors/{customConnectorId}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Acme ERP",
    "description": "Sends orders to Acme ERP.",
    "isResetLogo": false
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/custom-connectors/{customConnectorId}", new
{
    name = "Acme ERP",
    description = "Sends orders to Acme ERP.",
    isResetLogo = false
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
      "name": "Acme ERP",
      "description": "Sends orders to Acme ERP.",
      "isResetLogo": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}"))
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
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Acme ERP",
    description: "Sends orders to Acme ERP.",
    isResetLogo: false,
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
    "https://{host}/api/custom-connectors/{customConnectorId}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "Acme ERP",
        "description": "Sends orders to Acme ERP.",
        "isResetLogo": False,
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Custom Connector](get-custom-connector-detail.md)
- [Enable or Disable a Custom Connector](toggle-custom-connector.md)
- [API Overview](../overview.md)
