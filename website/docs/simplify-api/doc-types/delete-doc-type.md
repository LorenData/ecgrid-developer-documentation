---
title: "Delete a Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Delete a Document Type

Deletes a document type owned by the authenticated caller's account. Returns 409 if the document type is in use, and 504 if the delete times out, in which case nothing is deleted. Available to hosts and resellers only.

## Endpoint

`DELETE /api/doc-types/{id}`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `DocTypeDelete`, `HostOrResellers` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document type. |

## Request Body

None.

## Response

`204 No Content` when the document type is deleted. The call also returns `204` if it was already deleted by another request.

## Errors

| Status | When |
|---|---|
| `404` | The document type does not exist or does not belong to the authenticated caller's account. |
| `409` | The document type is now in use and cannot be deleted. Check its dependencies again. |
| `504` | The delete took too long and was cancelled. Nothing was deleted; try again. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/doc-types/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/doc-types/{docTypeId}");
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{id}"))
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
const response = await fetch("https://{host}/api/doc-types/{id}", {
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
    "https://{host}/api/doc-types/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Document Type Dependencies](get-doc-type-dependencies.md)
- [Get a Document Type](get-doc-type.md)
- [API Overview](../overview.md)
