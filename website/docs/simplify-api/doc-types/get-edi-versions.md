---
title: "List EDI Versions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List EDI Versions

Returns all versions available for an EDI format, sorted alphabetically, in a single response.

## Endpoint

`GET /api/doc-types/edi-versions`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocTypeRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `ediFormat` | string | Yes | `ASNSIX12` for ANSI X12 or `EDIFACT` for EDIFACT. Any other value is treated as EDIFACT. |

## Response

`200 OK` with an array of version names.

```json
["003040", "004010", "005010"]
```

## Errors

| Status | When |
|---|---|
| `400` | The structure files for the EDI format cannot be read. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/edi-versions?ediFormat=ASNSIX12" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var versions = await client.GetFromJsonAsync<List<string>>(
    "/api/doc-types/edi-versions?ediFormat=ASNSIX12");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/edi-versions?ediFormat=ASNSIX12"))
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
const response = await fetch("https://{host}/api/doc-types/edi-versions?ediFormat=ASNSIX12", {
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
    "https://{host}/api/doc-types/edi-versions?ediFormat=ASNSIX12",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List EDI Tags](get-edi-tags.md)
- [Create an EDI Document Type](create-edi-doc-type.md)
- [API Overview](../overview.md)
