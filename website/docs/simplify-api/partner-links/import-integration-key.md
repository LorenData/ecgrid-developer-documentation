---
title: "Import Integration Keys"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Import Integration Keys

Imports integration keys for one document type into a partner link owned by the authenticated caller's account from a CSV file with one key per row and no header. Pass `isOverwrite` to replace the existing keys of that document type; otherwise keys that already exist are skipped.

## Endpoint

`POST /api/partner-links/{id}/import`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `PartnerLinkEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner link. Must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner link. Must match the path. |
| `docTypeId` | guid | Yes | The document type the keys belong to. |
| `file` | string | Yes | The CSV file, base64 encoded. The first column of each line is a key. It must not exceed the maximum upload size and must not be a restricted file type. |
| `isOverwrite` | boolean | No | `true` removes the existing keys of this document type before importing. Default `false`. |

```json
{
  "id": "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
  "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab",
  "file": "TldULTAwMQpOV1QtMDAy",
  "isOverwrite": false
}
```

## Response

`204 No Content` when the keys are imported.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, `id` or `docTypeId` is empty, or the file is missing, too large or restricted. |
| `404` | The link does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/partner-links/{id}/import" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d","docTypeId":"a1b2c3d4-0000-4000-8000-1234567890ab","file":"TldULTAwMQpOV1QtMDAy","isOverwrite":false}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/partner-links/{linkId}/import", new { id = linkId, docTypeId, file = Convert.ToBase64String(csvBytes), isOverwrite = false });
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
      "id": "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
      "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab",
      "file": "TldULTAwMQpOV1QtMDAy",
      "isOverwrite": false
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links/{id}/import"))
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
const response = await fetch("https://{host}/api/partner-links/{id}/import", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
    docTypeId: "a1b2c3d4-0000-4000-8000-1234567890ab",
    file: "TldULTAwMQpOV1QtMDAy",
    isOverwrite: false,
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

response = requests.post(
    "https://{host}/api/partner-links/{id}/import",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
        "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab",
        "file": "TldULTAwMQpOV1QtMDAy",
        "isOverwrite": False,
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Update Integration Keys of a Partner Link](add-integration-key.md)
- [Get a Partner Link's Integration Keys with Filtering and Pagination](get-integration-key-list.md)
- [API Overview](../overview.md)
