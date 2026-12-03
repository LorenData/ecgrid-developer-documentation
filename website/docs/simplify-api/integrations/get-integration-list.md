---
title: "List Integrations"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Integrations

Returns all enabled integrations with their actions in a single response, except the built-in system integration. Custom connectors are included only when visible to the authenticated caller.

## Endpoint

`GET /api/integrations/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Response

`200 OK` with an array of integrations.

```json
[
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
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | string | The integration id, such as `shopify`. |
| `[].name` | string | The integration name. |
| `[].logoPath` | string | The path of the logo. |
| `[].description` | string | The integration description. |
| `[].isSystem` | boolean | Whether it is a built-in integration. |
| `[].actions` | array | The actions of the integration. Each entry has the fields of an action; see [List Actions](get-action-list.md). |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/integrations/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/integrations/list");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/list"))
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
const response = await fetch("https://{host}/api/integrations/list", {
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
    "https://{host}/api/integrations/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Integration](get-integration.md)
- [List Actions](get-action-list.md)
- [API Overview](../overview.md)
