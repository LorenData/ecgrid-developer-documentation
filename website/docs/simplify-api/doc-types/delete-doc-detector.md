---
title: "Delete a Document Type Detector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Delete a Document Type Detector

Deletes a detector created by the authenticated caller's account. Returns 404 if the detector does not exist or was not created by the caller's account.

## Endpoint

`DELETE /api/doc-types/{docTypeId}/detectors/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocTypeEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |
| `id` | guid | Yes | The id of the detector. |

## Request Body

None.

## Response

`204 No Content` when the detector is deleted.

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` or `id` is not a valid guid. |
| `404` | The detector does not exist for this document type or was not created by the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/doc-types/{docTypeId}/detectors/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/doc-types/{docTypeId}/detectors/{detectorId}");
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/detectors/{id}"))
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
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/detectors/{id}", {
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
    "https://{host}/api/doc-types/{docTypeId}/detectors/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [List Document Type Detectors](get-doc-detector-list.md)
- [Delete Document Type Detectors](delete-current-doc-detectors.md)
- [API Overview](../overview.md)
