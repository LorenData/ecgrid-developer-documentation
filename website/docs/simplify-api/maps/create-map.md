---
title: "Create a Map"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Map

Creates a map for the authenticated caller that converts documents of a source document type into a destination document type. Fails if a global map or one of the caller's maps already exists for the same pair.

## Endpoint

`POST /api/maps`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `sourceDocTypeId` | guid | Yes | The document type the map reads. |
| `destDocTypeId` | guid | Yes | The document type the map produces. |
| `description` | string | No | Free-text description. |
| `mapPack` | string | No | The name of the map pack the map is grouped under. |

```json
{
  "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
  "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
  "description": "Shopify order to X12 850",
  "mapPack": "Retail"
}
```

## Response

`200 OK` with the new map.

```json
{
  "id": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "description": "Shopify order to X12 850",
  "mapPack": "Retail",
  "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
  "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
  "hasMapPath": false,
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
| `destDocTypeId` | guid | The destination document type. |
| `hasMapPath` | boolean | Whether the map has been compiled. |
| `needsToCompile` | boolean | Whether the map changed since it was last compiled. |
| `isStandalone` | boolean | Whether the map can be called through the transform API on its own. |
| `isOwner` | boolean | Whether the map belongs to the authenticated caller's account. |
| `createdBy` | guid | The account that owns the map. |
| `creatorLevel` | string | `Global`, `Reseller`, `Customer`, `Partner` or `CustomPartner`. |
| `backups` | array | Saved snapshots, each with `id` and `createdOn`. |
| `partnerCloneIds` | array | Partners that own a copy of this map. |
| `ownVariantPartnerIds` | array | Partners the caller made an own variant of this map for. |

## Errors

| Status | When |
|---|---|
| `400` | `sourceDocTypeId` or `destDocTypeId` is empty, or a map for this pair of document types already exists for the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"sourceDocTypeId":"5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c","destDocTypeId":"7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f","description":"Shopify order to X12 850"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/maps", new
{
    sourceDocTypeId = sourceId,
    destDocTypeId = destId,
    description = "Shopify order to X12 850"
});
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
      "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
      "description": "Shopify order to X12 850"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/maps", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    sourceDocTypeId: "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
    destDocTypeId: "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
    description: "Shopify order to X12 850",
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

response = requests.post(
    "https://{host}/api/maps",
    headers={"Authorization": "Bearer {token}"},
    json={
        "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
        "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
        "description": "Shopify order to X12 850",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Map](get-map.md)
- [Create a Map Link](create-map-link.md)
- [Compile a Map](compile-map.md)
- [API Overview](../overview.md)
