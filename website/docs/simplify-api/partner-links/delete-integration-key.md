---
title: "Delete Integration Keys of a Partner Link"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Delete Integration Keys of a Partner Link

Deletes all integration keys of one document type (`docTypeId`) from a partner link owned by the authenticated caller's account. Returns 404 if the link has no keys for that document type.

## Endpoint

`DELETE /api/partner-links/{id}/keys`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `PartnerLinkDelete` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the partner link. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The document type whose keys are deleted. |

## Request Body

None.

## Response

`204 No Content` when the keys are deleted.

## Errors

| Status | When |
|---|---|
| `404` | The link does not exist or belongs to another account, or it has no keys for this document type. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/partner-links/{id}/keys?docTypeId={docTypeId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/partner-links/{linkId}/keys?docTypeId={docTypeId}");
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partner-links/{id}/keys?docTypeId={docTypeId}"))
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
const response = await fetch("https://{host}/api/partner-links/{id}/keys?docTypeId={docTypeId}", {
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
    "https://{host}/api/partner-links/{id}/keys?docTypeId={docTypeId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Update Integration Keys of a Partner Link](add-integration-key.md)
- [Get a Partner Link's Integration Keys with Filtering and Pagination](get-integration-key-list.md)
- [API Overview](../overview.md)
