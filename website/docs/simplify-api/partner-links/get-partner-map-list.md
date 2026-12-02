---
title: "List Maps of a Linked Partner"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Maps of a Linked Partner

Returns all maps in a single response that belong to the partner of a link owned by the authenticated caller, or that the caller cloned for that partner, limited to the document type pairs used in the caller's flows. One map is returned per source and destination document type pair.

## Endpoint

`GET /api/partner-links/{id}/partner/maps/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner link. |

## Response

`200 OK` with an array of maps.

```json
[
  {
    "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
    "description": "Purchase order to invoice",
    "sourceDocTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab",
    "sourceDocTypeName": "Purchase Order",
    "sourceDocTypeAlias": "purchase-order",
    "destDocTypeId": "c3d4e5f6-0000-4000-8000-abcdef123456",
    "destDocTypeName": "Invoice",
    "destDocTypeAlias": "invoice",
    "hasMapPath": true,
    "needsToCompile": false,
    "isStandalone": false,
    "isOwner": false,
    "partnerId": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
    "creatorLevel": "Partner",
    "backups": [],
    "partnerCloneIds": [],
    "ownVariantPartnerIds": []
  }
]
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The map id. |
| `description` | string | The map description. |
| `mapPack` | string | The map pack the map belongs to. |
| `sourceDocTypeId` | guid | The source document type id. |
| `sourceDocTypeName` | string | The source document type name. |
| `sourceDocTypeAlias` | string | The source document type alias. |
| `destDocTypeId` | guid | The destination document type id. |
| `destDocTypeName` | string | The destination document type name. |
| `destDocTypeAlias` | string | The destination document type alias. |
| `hasMapPath` | boolean | Whether the map has a map file. |
| `needsToCompile` | boolean | Whether the map must be compiled before use. |
| `isStandalone` | boolean | Whether the map is a standalone map. |
| `isOwner` | boolean | Whether the authenticated caller's account owns the map. |
| `partnerId` | guid | The trading partner the map belongs to, if any. |
| `createdBy` | guid | The account that created the map. |
| `creatorLevel` | string | Who created the map: `Global`, `Reseller`, `Customer`, `Partner` or `CustomPartner`. |
| `backups` | array | Saved versions of the map. |
| `backups[].id` | integer | The backup id. |
| `backups[].createdOn` | date-time | When the backup was made. |
| `partnerCloneIds` | array | Trading partners that have their own copy of this map and that are visible to the caller. |
| `ownVariantPartnerIds` | array | Trading partners the caller made an own variant of this map for. |

## Errors

| Status | When |
|---|---|
| `400` | `id` is not a valid guid. |
| `404` | The link does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/partner-links/{id}/partner/maps/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/partner-links/{linkId}/partner/maps/list");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links/{id}/partner/maps/list"))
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
const response = await fetch("https://{host}/api/partner-links/{id}/partner/maps/list", {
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
    "https://{host}/api/partner-links/{id}/partner/maps/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Partner Link](get-partner-link.md)
- [API Overview](../overview.md)
