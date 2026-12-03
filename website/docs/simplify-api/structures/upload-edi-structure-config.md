---
title: "Upload an EDI Structure File"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Upload an EDI Structure File

Replaces the structure, schema or code list file, selected by the `type` parameter, of a structure created by the authenticated caller. The new content is stored in the caller's own folder and an existing file is backed up first. Returns 400 if the EDI files have not been generated yet.

## Endpoint

`POST /api/structures/{id}/edi-structure-config/upload`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `StructureEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the structure. It must match `id` in the body. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | string | Yes | The file type, `Structure`, `Schema` or `CodeList`. It must be present, but the file that is replaced is the one named by `type` in the body. Use the same value in both. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the structure. It must match the id in the path. |
| `type` | string | Yes | Which file to replace: `Structure`, `Schema` or `CodeList`. |
| `content` | string | Yes | The new file content as text. |

```json
{
  "id": "9e1b6d34-5a27-4c80-8f13-2d7c0a4b6e58",
  "type": "Schema",
  "content": "<Schema>...</Schema>"
}
```

## Response

`204 No Content` when the file is replaced.

## Errors

| Status | When |
|---|---|
| `400` | `id` in the path and in the body differ, `content` is empty, `id` is empty or `type` is not a valid value. |
| `400` | The structure does not have this EDI file yet. |
| `404` | The structure does not exist or was not created by the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/structures/{id}/edi-structure-config/upload?type=Schema" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","type":"Schema","content":"<Schema>...</Schema>"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync(
    $"/api/structures/{structureId}/edi-structure-config/upload?type=Schema",
    new { id = structureId, type = "Schema", content = "<Schema>...</Schema>" });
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
      "id": "{id}",
      "type": "Schema",
      "content": "<Schema>...</Schema>"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/{id}/edi-structure-config/upload?type=Schema"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/structures/{id}/edi-structure-config/upload?type=Schema", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ id: "{id}", type: "Schema", content: "<Schema>...</Schema>" }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/structures/{id}/edi-structure-config/upload?type=Schema",
    headers={"Authorization": "Bearer {token}"},
    json={"id": "{id}", "type": "Schema", "content": "<Schema>...</Schema>"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get an EDI Structure File](get-edi-structure-config.md)
- [Download an EDI Structure File](download-edi-structure-config.md)
- [API Overview](../overview.md)
