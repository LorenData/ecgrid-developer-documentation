---
title: "Clone Document Type Detectors"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Clone Document Type Detectors

Copies the detectors that apply to a document type for the authenticated caller into the caller's own account, so they can be changed independently. Existing detectors are not replaced.

## Endpoint

`POST /api/doc-types/{docTypeId}/detectors/clone`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocTypeEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |

## Request Body

None.

## Response

`204 No Content` when the detectors are copied.

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` is missing or not a valid guid. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types/{docTypeId}/detectors/clone" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsync($"/api/doc-types/{docTypeId}/detectors/clone", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/detectors/clone"))
    .header("Authorization", "Bearer {token}")
    .POST(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/detectors/clone", {
  method: "POST",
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

response = requests.post(
    "https://{host}/api/doc-types/{docTypeId}/detectors/clone",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [List Document Type Detectors](get-doc-detector-list.md)
- [Update a Document Type Detector](update-doc-detector.md)
- [API Overview](../overview.md)
