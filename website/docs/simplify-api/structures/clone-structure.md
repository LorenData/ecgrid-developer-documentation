---
title: "Clone a Structure"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Clone a Structure

Copies a structure into the account of the authenticated caller for the same document type, replacing the caller's existing structure for that document type if there is one.

## Endpoint

`POST /api/structures/{id}/clone`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `StructureEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the structure to copy. |

## Request Body

None.

## Response

`204 No Content` when the copy is saved.

## Errors

| Status | When |
|---|---|
| `400` | The copy failed. |
| `404` | The structure does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/structures/{id}/clone" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsync($"/api/structures/{structureId}/clone", null);
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/{id}/clone"))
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
const response = await fetch("https://{host}/api/structures/{id}/clone", {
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
    "https://{host}/api/structures/{id}/clone",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Structure](get-structure.md)
- [Update a Structure](update-structure.md)
- [API Overview](../overview.md)
