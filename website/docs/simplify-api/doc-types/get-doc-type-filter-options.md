---
title: "List Document Type Filter Options"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Document Type Filter Options

Returns the id and name of the document types used by flows, in a single response. Resellers get those used by their customers; other callers get those used by their own flows.

## Endpoint

`GET /api/doc-types/filter-options`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Response

`200 OK` with an array of document types.

```json
[
  {
    "id": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
    "name": "Purchase Order CSV"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The document type id. |
| `[].name` | string | The document type name. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/filter-options" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var options = await client.GetFromJsonAsync<JsonElement>("/api/doc-types/filter-options");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/filter-options"))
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
const response = await fetch("https://{host}/api/doc-types/filter-options", {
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
    "https://{host}/api/doc-types/filter-options",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Document Types](get-doc-type-list.md)
- [API Overview](../overview.md)
