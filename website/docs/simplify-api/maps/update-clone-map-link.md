---
title: "Update Cloned Map Links"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Cloned Map Links

Updates a cloned link tree in a map owned by the authenticated caller: adds listed links that are missing, removes links that are no longer listed, and marks the map for recompilation. Returns the updated tree.

## Endpoint

`PUT /api/maps/{mapId}/links/clone`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. Must match `mapId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. Must match the path. |
| `mapLinkId` | integer | Yes | The id of the root link of the cloned tree. |
| `cloneLinks` | array | Yes | The links the tree should contain. Each destination path must be below the root (more than one path segment). |
| `description` | string | No | New description for the root link. |
| `isCloneCode` | boolean | No | Copy the code into newly added links. Defaults to `false`. |
| `isCloneRule` | boolean | No | Copy the rules of newly added destination elements. Defaults to `false`. |

Each item of `cloneLinks` has `id` (a string chosen by the authenticated caller), `xPath` (the destination path), `linkType` (`AttributeLink`, `SegmentLink` or `ElementLink`), `parentId` (the `id` of its parent item), `namespaceValue`, `defaultValue` and `codeEach`.

```json
{
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "mapLinkId": 1042,
  "cloneLinks": [
    { "id": "c1", "xPath": "/850/N1Loop/N1", "linkType": "SegmentLink" },
    { "id": "c2", "xPath": "/850/N1Loop/N1/N102", "linkType": "ElementLink", "parentId": "c1" }
  ],
  "isCloneCode": false,
  "isCloneRule": false
}
```

## Response

`200 OK` with the root of the updated tree. Each link has the fields described in [Get Map Link Tree](get-map-link-list.md), with child links nested in `children`.

## Errors

| Status | When |
|---|---|
| `400` | The path and body map ids differ, `cloneLinks` is empty, a clone link is the root, or several links are given without any parent among them. |
| `404` | The root link does not exist in the map, or the map belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/maps/{mapId}/links/clone" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"mapId":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","mapLinkId":1042,"cloneLinks":[{"id":"c1","xPath":"/850/N1Loop/N1","linkType":"SegmentLink"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/maps/{mapId}/links/clone", new
{
    mapId = mapId,
    mapLinkId = 1042,
    cloneLinks = new[]
    {
        new { id = "c1", xPath = "/850/N1Loop/N1", linkType = "SegmentLink" }
    }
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
      "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
      "mapLinkId": 1042,
      "cloneLinks": [
        {
          "id": "c1",
          "xPath": "/850/N1Loop/N1",
          "linkType": "SegmentLink"
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{mapId}/links/clone"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/maps/{mapId}/links/clone", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    mapId: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    mapLinkId: 1042,
    cloneLinks: [{ id: "c1", xPath: "/850/N1Loop/N1", linkType: "SegmentLink" }],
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

response = requests.put(
    "https://{host}/api/maps/{mapId}/links/clone",
    headers={"Authorization": "Bearer {token}"},
    json={
        "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "mapLinkId": 1042,
        "cloneLinks": [
            {
                "id": "c1",
                "xPath": "/850/N1Loop/N1",
                "linkType": "SegmentLink",
            },
        ],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Clone Map Links](create-clone-map-link.md)
- [Delete a Map Link with Children](delete-nested-map-link.md)
- [API Overview](../overview.md)
