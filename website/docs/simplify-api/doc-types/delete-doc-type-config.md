---
title: "Delete Document Type Settings"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Delete Document Type Settings

Deletes the file settings of a document type created by the authenticated caller's account. The document type then uses the settings of the reseller or the defaults. Returns 404 if the settings are not owned by the caller's account.

## Endpoint

`DELETE /api/doc-types/{docTypeId}/configs/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocTypeEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |
| `id` | guid | Yes | The id of the settings to delete. |

## Request Body

None.

## Response

`204 No Content` when the settings are deleted.

## Errors

| Status | When |
|---|---|
| `400` | `id` is empty or not a valid guid. |
| `404` | The settings do not exist or do not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/doc-types/{docTypeId}/configs/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/doc-types/{docTypeId}/configs/{configId}");
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/configs/{id}"))
    .header("Authorization", "Bearer {token}")
    .DELETE()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/configs/{id}", {
  method: "DELETE",
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.delete(
    "https://{host}/api/doc-types/{docTypeId}/configs/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Document Type Settings](get-doc-type-config.md)
- [Create Document Type Settings](create-doc-type-config.md)
- [API Overview](../overview.md)
