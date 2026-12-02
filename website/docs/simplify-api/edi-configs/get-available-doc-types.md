---
title: "List Available EDI Document Types"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Available EDI Document Types

Returns all X12 and EDIFACT document types for which the authenticated caller's account has no EDI configuration yet, sorted by name, in a single response. A "Default EDI Configs" entry with no ID is added first when the account has no default configuration.

## Endpoint

`GET /api/edi-configs/doc-types`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `EdiConfigRead` |

## Response

`200 OK` with an array of document types.

```json
[
  { "name": "Default EDI Configs" },
  { "id": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84", "name": "X12 850 Purchase Order" }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The document type id. Missing for the default entry. |
| `[].name` | string | The document type name. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/edi-configs/doc-types" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var docTypes = await client.GetFromJsonAsync<JsonElement>("/api/edi-configs/doc-types");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/edi-configs/doc-types"))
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
const response = await fetch("https://{host}/api/edi-configs/doc-types", {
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
    "https://{host}/api/edi-configs/doc-types",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create an EDI Configuration](create-edi-config.md)
- [API Overview](../overview.md)
