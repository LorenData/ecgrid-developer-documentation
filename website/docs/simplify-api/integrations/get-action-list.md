---
title: "List Actions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Actions

Returns all enabled actions of all integrations in a single response, with the document types each action supports. Pass `actionType` to list only triggers or only actions. Actions of custom connectors are included only when the connector is visible to the authenticated caller.

## Endpoint

`GET /api/integrations/actions/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `actionType` | string | No | `Trigger` or `Action`. Leave out to return both. |

## Response

`200 OK` with an array of actions.

```json
[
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
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The action id. |
| `[].alias` | string | The action alias. |
| `[].name` | string | A readable name for the action. |
| `[].description` | string | The action description. |
| `[].enabled` | boolean | Whether the action is switched on. |
| `[].actionType` | string | `Trigger` or `Action`. |
| `[].integrationId` | string | The integration the action belongs to. |
| `[].integrationName` | string | The integration name. |
| `[].isTrigger` | boolean | Whether the action is a trigger. |
| `[].docTypes` | array | The document types the action supports. Empty when it supports all. |
| `[].docTypes[].id` | guid | The document type id. |
| `[].docTypes[].name` | string | The document type name. |
| `[].docTypes[].isOwner` | boolean | Whether the document type belongs to the caller's account. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/integrations/actions/list?actionType=Trigger" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/integrations/actions/list?actionType=Trigger");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/actions/list?actionType=Trigger"))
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
const response = await fetch("https://{host}/api/integrations/actions/list?actionType=Trigger", {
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
    "https://{host}/api/integrations/actions/list?actionType=Trigger",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Actions with Filtering and Pagination](get-action-data-grid.md)
- [List Integrations](get-integration-list.md)
- [API Overview](../overview.md)
