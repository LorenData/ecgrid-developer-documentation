---
title: "Update a Map Link"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Map Link

Changes the source path, code, link type, namespace and description of a link in a map owned by the authenticated caller. Changed code is checked before it is saved, and the map is marked for recompilation when the code or source path changes.

## Endpoint

`PUT /api/maps/{mapId}/links/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. Must match `mapId` in the body. |
| `id` | integer | Yes | The id of the link. Must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | integer | Yes | The id of the link. Must match the path. |
| `mapId` | guid | Yes | The id of the map. Must match the path. |
| `sourceXPath` | string | No | The source path. |
| `codeEach` | string | No | Code that produces the value. |
| `linkType` | string | Yes | `AttributeLink`, `SegmentLink` or `ElementLink`. |
| `namespaceValue` | string | No | The namespace. |
| `description` | string | No | Free-text description. |

```json
{
  "id": 1001,
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "sourceXPath": "/order/number",
  "linkType": "ElementLink",
  "description": "PO number"
}
```

## Response

`204 No Content` when the link is updated.

## Errors

| Status | When |
|---|---|
| `400` | The path and body ids differ, `id` is empty, `linkType` is not a valid value, or the new code does not compile (the messages are listed in the response). |
| `404` | The link does not exist in the map, or the map belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/maps/{mapId}/links/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":1001,"mapId":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","sourceXPath":"/order/number","linkType":"ElementLink"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/maps/{mapId}/links/{linkId}", new
{
    id = linkId,
    mapId = mapId,
    sourceXPath = "/order/number",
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
      "id": 1001,
      "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
      "sourceXPath": "/order/number",
      "linkType": "ElementLink"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{mapId}/links/{id}"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/maps/{mapId}/links/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: 1001,
    mapId: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    sourceXPath: "/order/number",
    linkType: "ElementLink",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/maps/{mapId}/links/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": 1001,
        "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "sourceXPath": "/order/number",
        "linkType": "ElementLink",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Create a Map Link](create-map-link.md)
- [Delete a Map Link](delete-map-link.md)
- [Get Map Link Tree](get-map-link-list.md)
- [API Overview](../overview.md)
