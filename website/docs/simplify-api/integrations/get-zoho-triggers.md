---
title: "List Zoho Trigger Fields"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Zoho Trigger Fields

Returns the Zoho Inventory vendor fields that can be used as triggers for a Zoho connection of the authenticated caller's account.

## Endpoint

`GET /api/integrations/zoho/connections/{connectionId}/triggers`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `connectionId` | guid | Yes | The id of a Zoho connection of the caller's account. |

## Response

`200 OK` with the trigger fields.

```json
{
  "vendorTriggers": [
    {
      "id": "460000000012345",
      "name": "cf_sync",
      "format": "Sync",
      "dataType": "check_box",
      "isActive": true
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `vendorTriggers` | array | The Zoho vendor fields that can act as triggers. |
| `vendorTriggers[].id` | string | The Zoho field id. |
| `vendorTriggers[].name` | string | The Zoho field name. |
| `vendorTriggers[].format` | string | The formatted field name. |
| `vendorTriggers[].dataType` | string | The Zoho data type. |
| `vendorTriggers[].isActive` | boolean | Whether the field is active. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/integrations/zoho/connections/{connectionId}/triggers" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/integrations/zoho/connections/{connectionId}/triggers");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/zoho/connections/{connectionId}/triggers"))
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
const response = await fetch("https://{host}/api/integrations/zoho/connections/{connectionId}/triggers", {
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
    "https://{host}/api/integrations/zoho/connections/{connectionId}/triggers",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Integrations](get-integration-list.md)
- [Get Integration](get-integration.md)
- [API Overview](../overview.md)
