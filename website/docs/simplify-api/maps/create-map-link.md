---
title: "Create a Map Link"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Map Link

Adds a link to a destination path in a map owned by the authenticated caller and marks the map for recompilation. Code in the link is checked before it is saved. Fails if the destination path already has a link.

## Endpoint

`POST /api/maps/{mapId}/links`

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
| `destinationXPath` | string | Yes | The destination path. Only one link can exist for a destination path unless it has children. |
| `sourceXPath` | string | No | The source path. |
| `codeEach` | string | No | Code that produces the value. |
| `linkType` | string | Yes | `AttributeLink`, `SegmentLink` or `ElementLink`. |
| `defaultValue` | string | No | A default value. |
| `namespaceValue` | string | No | The namespace. |
| `description` | string | No | Free-text description. |

```json
{
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "sourceXPath": "/order/number",
  "destinationXPath": "/850/BEG/BEG03",
  "linkType": "ElementLink"
}
```

## Response

`200 OK` with the new link.

```json
{
  "id": 1001,
  "sourceXPath": "/order/number",
  "destinationXPath": "/850/BEG/BEG03",
  "codeEach": "",
  "linkType": "ElementLink",
  "isClonedLink": false,
  "hasSourceOrCode": true,
  "hasChildrenWithSourceOrCode": false,
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "isVirtualLink": false,
  "isOwner": false,
  "isEditable": false,
  "hasLinkChildren": false,
  "children": []
}
```

The link has the fields described in [Get Map Link Tree](get-map-link-list.md). `destName`, `isOwner` and `isEditable` are not filled in on this response.

## Errors

| Status | When |
|---|---|
| `400` | The path and body map ids differ, `destinationXPath` is empty, `linkType` is not a valid value, the map does not exist or does not belong to the authenticated caller's account, the destination path already has a link, or the code in `codeEach` does not compile (the messages are listed in the response). |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/{mapId}/links" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"mapId":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","sourceXPath":"/order/number","destinationXPath":"/850/BEG/BEG03","linkType":"ElementLink"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/maps/{mapId}/links", new
{
    mapId = mapId,
    sourceXPath = "/order/number",
    destinationXPath = "/850/BEG/BEG03",
    linkType = "ElementLink"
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
      "sourceXPath": "/order/number",
      "destinationXPath": "/850/BEG/BEG03",
      "linkType": "ElementLink"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{mapId}/links"))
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
const response = await fetch("https://{host}/api/maps/{mapId}/links", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    mapId: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    sourceXPath: "/order/number",
    destinationXPath: "/850/BEG/BEG03",
    linkType: "ElementLink",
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
    "https://{host}/api/maps/{mapId}/links",
    headers={"Authorization": "Bearer {token}"},
    json={
        "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "sourceXPath": "/order/number",
        "destinationXPath": "/850/BEG/BEG03",
        "linkType": "ElementLink",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Map Link Tree](get-map-link-list.md)
- [Update a Map Link](update-map-link.md)
- [Compile a Map](compile-map.md)
- [API Overview](../overview.md)
