---
title: "List Actions After Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Actions After Document Type

Returns the actions, grouped by integration, that can follow a document type that has been mapped. Pass `previousDocTypeId` to identify the document type; the list is empty if no map starts from it. Built-in map and validation actions are excluded.

## Endpoint

`GET /api/integrations/actions`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `previousDocTypeId` | guid | Yes | The id of the document type of the previous step. |

## Response

`200 OK` with an array of integrations.

```json
[
  {
    "integrationId": "netsuite",
    "actions": [
      {
        "id": "2c3d4e5f-6071-4829-9a0b-1c2d3e4f5a6b",
        "name": "Netsuite Send Sales Order",
        "description": "Sends a sales order to NetSuite."
      }
    ]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].integrationId` | string | The integration. |
| `[].actions` | array | The actions of the integration. |
| `[].actions[].id` | guid | The action id. |
| `[].actions[].name` | string | A readable name made from the action alias. |
| `[].actions[].description` | string | The action description. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/integrations/actions?previousDocTypeId=8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/integrations/actions?previousDocTypeId=8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/actions?previousDocTypeId=8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9"))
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
const response = await fetch("https://{host}/api/integrations/actions?previousDocTypeId=8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9", {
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
    "https://{host}/api/integrations/actions?previousDocTypeId=8d7c6b5a-4938-4271-8605-f4e3d2c1b0a9",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Actions](get-action-list.md)
- [List Integrations](get-integration-list.md)
- [API Overview](../overview.md)
