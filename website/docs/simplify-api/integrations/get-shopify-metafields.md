---
title: "List Shopify Metafields"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Shopify Metafields

Returns the metafield definitions of a Shopify connection of the authenticated caller's account for one kind of Shopify object, such as orders or products, in a single response.

## Endpoint

`GET /api/integrations/shopify/connections/{connectionId}/metafields/{ownerType}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `connectionId` | guid | Yes | The id of a Shopify connection of the caller's account. |
| `ownerType` | string | Yes | The Shopify object type that owns the metafields, such as `order` or `product`. It is sent to Shopify in upper case. |

## Response

`200 OK` with the metafields.

```json
{
  "metafields": [
    {
      "id": "gid://shopify/MetafieldDefinition/1234",
      "name": "gift_note",
      "type": "single_line_text_field"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `metafields` | array | The metafield definitions. |
| `metafields[].id` | string | The metafield definition id. |
| `metafields[].name` | string | The metafield key. |
| `metafields[].type` | string | The metafield type name. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/integrations/shopify/connections/{connectionId}/metafields/{ownerType}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/integrations/shopify/connections/{connectionId}/metafields/{ownerType}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/integrations/shopify/connections/{connectionId}/metafields/{ownerType}"))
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
const response = await fetch("https://{host}/api/integrations/shopify/connections/{connectionId}/metafields/{ownerType}", {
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
    "https://{host}/api/integrations/shopify/connections/{connectionId}/metafields/{ownerType}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Integrations](get-integration-list.md)
- [Get Integration](get-integration.md)
- [API Overview](../overview.md)
