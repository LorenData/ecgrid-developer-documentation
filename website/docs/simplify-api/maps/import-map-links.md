---
title: "Import Map Links"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Import Map Links

Replaces the links of the authenticated caller's map for a source and destination document type, and optional partner, with links read from a CSV file or copied from another map, creating the map if it does not exist. Links that do not match the current structures are skipped. The map must be compiled again afterwards.

## Endpoint

`POST /api/maps/import`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `sourceDocTypeId` | guid | Yes | The source document type. |
| `destDocTypeId` | guid | Yes | The destination document type. |
| `isImportFromFile` | boolean | No | `true` to read the links from `file`; `false` (default) to copy them from the map in `fromMapId`. |
| `file` | string | When `isImportFromFile` is `true` | The CSV file content with a header row, base64 encoded. |
| `fromMapId` | guid | When `isImportFromFile` is `false` | The map to copy the links from. |
| `partnerId` | guid | No | The trading partner the imported map is for. |
| `currentMapId` | guid | When the authenticated caller has no map for the pair yet | The map to take settings from when a new map is created. |

```json
{
  "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
  "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
  "isImportFromFile": false,
  "fromMapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "currentMapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b"
}
```

## Response

`200 OK` with an empty body when the links are imported. The import is all or nothing.

## Errors

| Status | When |
|---|---|
| `400` | The file is empty or not valid, the structure of either document type cannot be found, or no map can be found to take settings from. |
| `404` | `fromMapId` does not match a map. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/import" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"sourceDocTypeId":"5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c","destDocTypeId":"7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f","isImportFromFile":false,"fromMapId":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","currentMapId":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/maps/import", new
{
    sourceDocTypeId = sourceId,
    destDocTypeId = destId,
    isImportFromFile = false,
    fromMapId = otherMapId,
    currentMapId = otherMapId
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
      "isImportFromFile": false,
      "fromMapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
      "currentMapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/import"))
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
const response = await fetch("https://{host}/api/maps/import", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    sourceDocTypeId: "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
    destDocTypeId: "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
    isImportFromFile: false,
    fromMapId: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    currentMapId: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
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
    "https://{host}/api/maps/import",
    headers={"Authorization": "Bearer {token}"},
    json={
        "sourceDocTypeId": "5b7e1c3a-2f4d-4a68-8c90-1d2e3f4a5b6c",
        "destDocTypeId": "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
        "isImportFromFile": False,
        "fromMapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "currentMapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Export Map Links and Rules](export-map-links.md)
- [Compile a Map](compile-map.md)
- [API Overview](../overview.md)
