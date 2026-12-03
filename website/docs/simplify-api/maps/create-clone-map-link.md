---
title: "Clone Map Links"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Clone Map Links

Creates cloned links under a parent link of a map owned by the authenticated caller, optionally copying their code and rules, and marks the map for recompilation. Returns the new tree of links.

## Endpoint

`POST /api/maps/{mapId}/links/clone`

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
| `parent` | object | Yes | The link to clone under, with the fields of a clone link below. |
| `cloneLinks` | array | Yes | The links to create. Each destination path must be below the root (more than one path segment). Parents must be listed so that children refer to them by `parentId`. |
| `description` | string | No | Description for the root of the cloned tree. |
| `isCloneCode` | boolean | No | Copy the code of the cloned links. Defaults to `false`. |
| `isCloneRule` | boolean | No | Copy the rules of the cloned destination elements. Defaults to `false`. |

Fields of `parent` and of each `cloneLinks` item:

| Field | Type | Description |
|---|---|---|
| `id` | string | An id chosen by the authenticated caller, used by children in `parentId`. |
| `xPath` | string | The destination path. |
| `linkType` | string | `AttributeLink`, `SegmentLink` or `ElementLink`. |
| `parentId` | string | The `id` of the parent item in this request. |
| `namespaceValue` | string | The namespace. |
| `defaultValue` | string | A default value. |
| `codeEach` | string | The link code, used when `isCloneCode` is `true`. |

```json
{
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "parent": { "id": "p", "xPath": "/850/N1Loop", "linkType": "SegmentLink" },
  "cloneLinks": [
    { "id": "c1", "xPath": "/850/N1Loop/N1", "linkType": "SegmentLink" },
    { "id": "c2", "xPath": "/850/N1Loop/N1/N102", "linkType": "ElementLink", "parentId": "c1" }
  ],
  "isCloneCode": false,
  "isCloneRule": false
}
```

## Response

`200 OK` with the root of the new tree of links. Each link has the fields described in [Get Map Link Tree](get-map-link-list.md), with the cloned links nested in `children`.

## Errors

| Status | When |
|---|---|
| `400` | The path and body map ids differ, `parent` or `cloneLinks` is empty, a clone link is the root, or several links are given without any parent among them. |
| `404` | The map does not exist or does not belong to the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/{mapId}/links/clone" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"mapId":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","parent":{"id":"p","xPath":"/850/N1Loop","linkType":"SegmentLink"},"cloneLinks":[{"id":"c1","xPath":"/850/N1Loop/N1","linkType":"SegmentLink"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/maps/{mapId}/links/clone", new
{
    mapId = mapId,
    parent = new { id = "p", xPath = "/850/N1Loop", linkType = "SegmentLink" },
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
      "parent": {
        "id": "p",
        "xPath": "/850/N1Loop",
        "linkType": "SegmentLink"
      },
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
const response = await fetch("https://{host}/api/maps/{mapId}/links/clone", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    mapId: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    parent: { id: "p", xPath: "/850/N1Loop", linkType: "SegmentLink" },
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

response = requests.post(
    "https://{host}/api/maps/{mapId}/links/clone",
    headers={"Authorization": "Bearer {token}"},
    json={
        "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "parent": {"id": "p", "xPath": "/850/N1Loop", "linkType": "SegmentLink"},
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

- [Update Cloned Map Links](update-clone-map-link.md)
- [Delete a Map Link with Children](delete-nested-map-link.md)
- [Get Map Link Tree](get-map-link-list.md)
- [API Overview](../overview.md)
