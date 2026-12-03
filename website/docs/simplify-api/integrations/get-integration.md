---
title: "Get Integration"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Integration

Returns one integration with its actions. Returns 404 if the integration is not found or is a custom connector that is not visible to the authenticated caller.

## Endpoint

`GET /api/integrations/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | string | Yes | The integration id, such as `shopify` or `cc_acme-erp`. |

## Response

`200 OK` with the integration.

```json
{
  "id": "shopify",
  "name": "Shopify",
  "logoPath": "integrations/shopify.png",
  "description": "Connect your Shopify store.",
  "isSystem": false,
  "actions": [
    {
      "id": "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
      "alias": "shopify-pull-orders",
      "name": "Pull Orders",
      "description": "Pulls new orders from Shopify.",
      "enabled": true,
      "actionType": "Trigger",
      "integrationId": "shopify",
      "integrationName": "Shopify",
      "isTrigger": true,
      "docTypes": [
        {
          "id": "8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9",
          "name": "Shopify Order",
          "isOwner": false
        }
      ]
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `id` | string | The integration id, such as `shopify`. |
| `name` | string | The integration name. |
| `logoPath` | string | The path of the logo. |
| `description` | string | The integration description. |
| `isSystem` | boolean | Whether it is a built-in integration. |
| `actions` | array | The actions of the integration. Each entry has the fields of an action; see [List Actions](get-action-list.md). |

## Errors

| Status | When |
|---|---|
| `404` | The integration does not exist, or is a custom connector that is not visible to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/integrations/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/integrations/{integrationId}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/{id}"))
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
const response = await fetch("https://{host}/api/integrations/{id}", {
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
    "https://{host}/api/integrations/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Integrations](get-integration-list.md)
- [List Actions](get-action-list.md)
- [API Overview](../overview.md)
