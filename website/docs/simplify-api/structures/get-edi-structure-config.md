---
title: "Get an EDI Structure File"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get an EDI Structure File

Returns the file name and content of the structure, schema or code list file, selected by the `type` parameter, of a structure created by the authenticated caller.

## Endpoint

`GET /api/structures/{id}/edi-structure-config`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `StructureRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the structure. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | string | Yes | Which file to return: `Structure`, `Schema` or `CodeList`. Not case sensitive. |

## Response

`200 OK` with the file.

```json
{
  "fileName": "850.xml",
  "content": "<Structure>...</Structure>"
}
```

| Field | Type | Description |
|---|---|---|
| `fileName` | string | The name of the file. |
| `content` | string | The file content as text. |

## Errors

| Status | When |
|---|---|
| `400` | `type` is not `Structure`, `Schema` or `CodeList`. |
| `404` | The structure does not exist or was not created by the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/structures/{id}/edi-structure-config?type=Schema" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var file = await client.GetFromJsonAsync<JsonElement>(
    $"/api/structures/{structureId}/edi-structure-config?type=Schema");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/{id}/edi-structure-config?type=Schema"))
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
const response = await fetch("https://{host}/api/structures/{id}/edi-structure-config?type=Schema", {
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
    "https://{host}/api/structures/{id}/edi-structure-config?type=Schema",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Download an EDI Structure File](download-edi-structure-config.md)
- [Upload an EDI Structure File](upload-edi-structure-config.md)
- [API Overview](../overview.md)
