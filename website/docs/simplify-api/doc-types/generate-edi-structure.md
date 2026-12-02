---
title: "Generate an EDI Structure"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Generate an EDI Structure

Returns the structure tree of an ANSI X12 or EDIFACT transaction for the given version and tag. Nothing is saved.

## Endpoint

`POST /api/doc-types/generate-edi-structure`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocTypeEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `ediFormat` | string | Yes | `ASNSIX12` for ANSI X12 or `EDIFACT` for EDIFACT. |
| `version` | string | Yes | The EDI version, one of the values from [List EDI Versions](get-edi-versions.md). |
| `tag` | string | Yes | The transaction tag, one of the values from [List EDI Tags](get-edi-tags.md). |

```json
{
  "ediFormat": "ASNSIX12",
  "version": "004010",
  "tag": "850"
}
```

## Response

`200 OK` with the generated structure.

```json
{
  "root": {
    "name": "X12_850",
    "children": [
      { "name": "ST", "children": [] }
    ]
  }
}
```

| Field | Type | Description |
|---|---|---|
| `root` | object | The root node of the structure. A node has `name`, `description`, `xPath`, `defaultValue` and `children[]` (more nodes), plus format-specific settings. |

## Errors

| Status | When |
|---|---|
| `400` | `version` or `tag` is empty, or `ediFormat` is not `ASNSIX12` or `EDIFACT`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types/generate-edi-structure" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"ediFormat":"ASNSIX12","version":"004010","tag":"850"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/doc-types/generate-edi-structure", new
{
    ediFormat = "ASNSIX12",
    version = "004010",
    tag = "850"
});
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "ediFormat": "ASNSIX12",
      "version": "004010",
      "tag": "850"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/generate-edi-structure"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/doc-types/generate-edi-structure", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ ediFormat: "ASNSIX12", version: "004010", tag: "850" }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/doc-types/generate-edi-structure",
    headers={"Authorization": "Bearer {token}"},
    json={"ediFormat": "ASNSIX12", "version": "004010", "tag": "850"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create an EDI Document Type](create-edi-doc-type.md)
- [Generate a Structure from a Sample File](generate-structure.md)
- [API Overview](../overview.md)
