---
title: "Get a Map"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Map

Returns one map visible to the authenticated caller, with its source and destination document types.

## Endpoint

`GET /api/maps/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the map. |

## Response

`200 OK` with the map.

```json
{
  "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "description": "Shopify order to X12 850",
  "mapPack": "Retail",
  "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
  "sourceDocTypeName": "Shopify Order",
  "sourceDocTypeAlias": "shopify-order",
  "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
  "destDocTypeName": "X12 850",
  "destDocTypeAlias": "x12-850",
  "hasMapPath": true,
  "needsToCompile": false,
  "isStandalone": false,
  "isOwner": true,
  "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "creatorLevel": "Customer",
  "backups": [],
  "partnerCloneIds": [],
  "ownVariantPartnerIds": []
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The map id. |
| `description` | string | The description. |
| `mapPack` | string | The map pack name. |
| `sourceDocTypeId` | guid | The source document type. |
| `sourceDocTypeName` | string | The source document type name. |
| `sourceDocTypeAlias` | string | The source document type alias. |
| `destDocTypeId` | guid | The destination document type. |
| `destDocTypeName` | string | The destination document type name. |
| `destDocTypeAlias` | string | The destination document type alias. |
| `hasMapPath` | boolean | Whether the map has been compiled. |
| `needsToCompile` | boolean | Whether the map changed since it was last compiled. |
| `isStandalone` | boolean | Whether the map can be called through the transform API on its own. |
| `isOwner` | boolean | Whether the map belongs to the authenticated caller's account. |
| `partnerId` | guid | The trading partner the map was made for, when set. |
| `createdBy` | guid | The account that owns the map. Omitted for global maps. |
| `creatorLevel` | string | `Global`, `Reseller`, `Customer`, `Partner` or `CustomPartner`. |
| `backups` | array | Saved snapshots. Always empty on this endpoint; use [Get a Map by Document Types](get-current-map.md) to read them. |
| `partnerCloneIds` | array | Always empty on this endpoint. |
| `ownVariantPartnerIds` | array | Always empty on this endpoint. |

## Errors

| Status | When |
|---|---|
| `404` | The map does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/maps/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/maps/{mapId}");
response.EnsureSuccessStatusCode();
var map = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{id}"))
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
const response = await fetch("https://{host}/api/maps/{id}", {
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
    "https://{host}/api/maps/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Maps](get-map-list.md)
- [Update a Map](update-map.md)
- [Get Map Link Tree](get-map-link-list.md)
- [API Overview](../overview.md)
