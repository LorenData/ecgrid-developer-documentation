---
title: "List EDI Tags"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List EDI Tags

Returns all transaction tags available for an EDI format and version, sorted alphabetically, in a single response.

## Endpoint

`GET /api/doc-types/edi-tags`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocTypeRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `ediFormat` | string | Yes | `ASNSIX12` for ANSI X12 or `EDIFACT` for EDIFACT. Any other value is treated as EDIFACT. |
| `version` | string | Yes | The EDI version, one of the values from [List EDI Versions](get-edi-versions.md). |

## Response

`200 OK` with an array of tag names.

```json
["810", "850", "856"]
```

## Errors

| Status | When |
|---|---|
| `400` | The structure files for the EDI format and version cannot be read. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/edi-tags?ediFormat=ASNSIX12&version=004010" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var tags = await client.GetFromJsonAsync<List<string>>(
    "/api/doc-types/edi-tags?ediFormat=ASNSIX12&version=004010");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/edi-tags?ediFormat=ASNSIX12&version=004010"))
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
const response = await fetch("https://{host}/api/doc-types/edi-tags?ediFormat=ASNSIX12&version=004010", {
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
    "https://{host}/api/doc-types/edi-tags?ediFormat=ASNSIX12&version=004010",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List EDI Versions](get-edi-versions.md)
- [Create an EDI Document Type](create-edi-doc-type.md)
- [API Overview](../overview.md)
