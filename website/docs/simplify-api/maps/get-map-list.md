---
title: "List Maps"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Maps

Returns all maps visible to the authenticated caller in a single response, with document type names, owner and trading partner where one applies. Pass `flowRelatedOnly=true` to limit a customer's list to maps matching its flows; a customer's list also includes its own partner-specific maps.

## Endpoint

`GET /api/maps/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowRelatedOnly` | boolean | No | `true` to return only maps used by the authenticated caller's flows. Only applies to customer accounts. Defaults to `false`. |

## Response

`200 OK` with an array of maps.

```json
[
  {
    "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    "sourceDocTypeName": "Shopify Order",
    "destDocTypeName": "X12 850",
    "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    "creator": "Example Customer"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The map id. |
| `[].sourceDocTypeName` | string | The source document type name. |
| `[].destDocTypeName` | string | The destination document type name. |
| `[].partnerId` | guid | The trading partner the map was made for, when set. |
| `[].partnerName` | string | The trading partner name, when set. |
| `[].createdBy` | guid | The account that owns the map. Omitted for global maps. |
| `[].creator` | string | The display name of the owner. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/maps/list?flowRelatedOnly=true" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/maps/list?flowRelatedOnly=true");
response.EnsureSuccessStatusCode();
var maps = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/list?flowRelatedOnly=true"))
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
const response = await fetch("https://{host}/api/maps/list?flowRelatedOnly=true", {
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
    "https://{host}/api/maps/list?flowRelatedOnly=true",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Maps with Filtering and Pagination](get-map-data-grid.md)
- [Get a Map](get-map.md)
- [API Overview](../overview.md)
