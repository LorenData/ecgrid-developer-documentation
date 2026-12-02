---
title: "Remove a Document from the Batch Release Queue"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Remove a Document from the Batch Release Queue

Takes a suspended document of a flow owned by the authenticated caller's account out of the batch release queue by marking it as ignored, so it is not released with the batch. Returns 400 if the document is no longer suspended.

## Endpoint

`DELETE /api/docs/{documentId}/suspended`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowInstanceEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `documentId` | guid | Yes | The id of the suspended document. |

## Request Body

None.

## Response

`204 No Content` when the document was removed.

## Errors

| Status | When |
|---|---|
| `400` | The document is no longer in the batch release queue. |
| `404` | The document does not exist, or its flow belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/docs/{documentId}/suspended" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/docs/{documentId}/suspended");
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{documentId}/suspended"))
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
const response = await fetch("https://{host}/api/docs/{documentId}/suspended", {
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
    "https://{host}/api/docs/{documentId}/suspended",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Document Details by External ID](get-document-details-by-external-id.md)
- [API Overview](../overview.md)
