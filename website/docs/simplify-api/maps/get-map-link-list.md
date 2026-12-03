---
title: "Get Map Link Tree"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Map Link Tree

Returns the links of a map visible to the authenticated caller as a tree that follows the destination document structure. Destination elements without a saved link appear as virtual links with a negative id. Fails if the destination structure cannot be found.

## Endpoint

`GET /api/maps/{mapId}/links`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. |

## Response

`200 OK` with an array holding the root link. Each link lists its own `children`.

```json
[
  {
    "id": 1001,
    "sourceXPath": "/order",
    "destinationXPath": "/850",
    "destName": "850",
    "codeEach": "",
    "linkType": "SegmentLink",
    "isClonedLink": false,
    "hasSourceOrCode": true,
    "hasChildrenWithSourceOrCode": true,
    "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    "isVirtualLink": false,
    "isOwner": true,
    "description": "",
    "isEditable": true,
    "hasLinkChildren": true,
    "children": []
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | integer | The link id. Negative for a virtual link that is not saved yet. |
| `[].sourceXPath` | string | The source path. |
| `[].destinationXPath` | string | The destination path. |
| `[].destName` | string | The name of the destination element. |
| `[].codeEach` | string | The link code. |
| `[].linkType` | string | `AttributeLink`, `SegmentLink` or `ElementLink`. |
| `[].isClonedLink` | boolean | Whether the link is a cloned link. |
| `[].hasSourceOrCode` | boolean | Whether the link has a source path or code. |
| `[].hasChildrenWithSourceOrCode` | boolean | Whether any child link has a source path or code. |
| `[].mapId` | guid | The map the link belongs to. |
| `[].isVirtualLink` | boolean | `true` when the link is not saved yet. |
| `[].isOwner` | boolean | Whether the map belongs to the authenticated caller's account. |
| `[].description` | string | The description. |
| `[].isEditable` | boolean | Whether the link can be edited. |
| `[].namespaceValue` | string | The namespace, when set. |
| `[].defaultValue` | string | The default value from the document structure, when set. |
| `[].hasLinkChildren` | boolean | Whether the saved link has child links. |
| `[].children` | array | Child links, in the same shape. |

## Errors

| Status | When |
|---|---|
| `400` | The structure of the destination document type cannot be found. |
| `404` | The map does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/maps/{mapId}/links" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/maps/{mapId}/links");
response.EnsureSuccessStatusCode();
var links = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{mapId}/links"))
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
const response = await fetch("https://{host}/api/maps/{mapId}/links", {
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
    "https://{host}/api/maps/{mapId}/links",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Map Link](create-map-link.md)
- [Update a Map Link](update-map-link.md)
- [Delete a Map Link](delete-map-link.md)
- [API Overview](../overview.md)
