---
title: "Update Integration Keys of a Partner Link"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Integration Keys of a Partner Link

Sets the integration keys of a partner link owned by the authenticated caller's account for one document type. Keys in the list that are new are added, and existing keys for that document type that are missing from the list are removed.

## Endpoint

`POST /api/partner-links/{id}/keys`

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
| `keys` | array | Yes | The complete list of keys for this document type. Must not be empty and must not contain empty keys. |

```json
{
  "id": "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
  "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab",
  "keys": ["NWT-001", "NWT-002"]
}
```

## Response

`204 No Content` when the keys are saved.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, `id` or `docTypeId` is empty, or `keys` is empty or contains an empty key. |
| `404` | The link does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/partner-links/{id}/keys" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d","docTypeId":"a1b2c3d4-0000-4000-8000-1234567890ab","keys":["NWT-001","NWT-002"]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/partner-links/{linkId}/keys", new { id = linkId, docTypeId, keys = new[] { "NWT-001", "NWT-002" } });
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
      "keys": [
        "NWT-001",
        "NWT-002"
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links/{id}/keys"))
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
const response = await fetch("https://{host}/api/partner-links/{id}/keys", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
    docTypeId: "a1b2c3d4-0000-4000-8000-1234567890ab",
    keys: ["NWT-001", "NWT-002"],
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
    "https://{host}/api/partner-links/{id}/keys",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "4a9e1b2c-8d3f-4c60-b7a5-1e2f3a4b5c6d",
        "docTypeId": "a1b2c3d4-0000-4000-8000-1234567890ab",
        "keys": ["NWT-001", "NWT-002"],
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Import Integration Keys](import-integration-key.md)
- [Delete Integration Keys of a Partner Link](delete-integration-key.md)
- [API Overview](../overview.md)
