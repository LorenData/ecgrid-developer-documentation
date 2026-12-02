---
title: "Create an EDI Configuration"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create an EDI Configuration

Creates an EDI configuration for the authenticated caller's account with its separators and partner identifiers, and returns it. Set `docTypeId` for one EDI document type, or omit it to create the account's default configuration.

## Endpoint

`POST /api/edi-configs`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `EdiConfigEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | No | The EDI document type the configuration applies to. Leave it out for the authenticated caller's default configuration. See [List Available EDI Document Types](get-available-doc-types.md). |
| `segmentTerminator` | string | Yes | The character that ends a segment. |
| `elementSeparator` | string | Yes | The character that separates elements. |
| `componentSeparator` | string | Yes | The character that separates components. |
| `decimalIndicator` | string | Yes | The decimal mark. |
| `releaseCharacter` | string | Yes | The escape character. |
| `ediQualifier` | string | Yes | The caller's EDI qualifier. |
| `ediId` | string | Yes | The caller's EDI id. |
| `gsId` | string | Yes | The caller's GS id. |

```json
{
  "segmentTerminator": "~",
  "elementSeparator": "*",
  "componentSeparator": ">",
  "decimalIndicator": ".",
  "releaseCharacter": "?",
  "ediQualifier": "ZZ",
  "ediId": "ACMECORP",
  "gsId": "ACME",
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84"
}
```

## Response

`200 OK` with the new configuration.

```json
{
  "id": "2b9e4f70-6c13-4d58-a0e7-1f3a5c8d9b64",
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "docTypeName": "X12 850 Purchase Order",
  "segmentTerminator": "~",
  "elementSeparator": "*",
  "componentSeparator": ">",
  "decimalIndicator": ".",
  "releaseCharacter": "?",
  "ediQualifier": "ZZ",
  "ediId": "ACMECORP",
  "gsId": "ACME"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The configuration id. |
| `docTypeId` | guid | The EDI document type it applies to. Missing for the caller's default configuration. |
| `docTypeName` | string | The name of that document type. |
| `segmentTerminator` | string | The character that ends a segment. |
| `elementSeparator` | string | The character that separates elements. |
| `componentSeparator` | string | The character that separates components. |
| `decimalIndicator` | string | The decimal mark. |
| `releaseCharacter` | string | The escape character. |
| `ediQualifier` | string | The caller's EDI qualifier. |
| `ediId` | string | The caller's EDI id. |
| `gsId` | string | The caller's GS id. |

## Errors

| Status | When |
|---|---|
| `400` | `segmentTerminator`, `elementSeparator`, `componentSeparator`, `releaseCharacter`, `decimalIndicator`, `ediQualifier`, `ediId` or `gsId` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/edi-configs" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"segmentTerminator":"~","elementSeparator":"*","componentSeparator":">","decimalIndicator":".","releaseCharacter":"?","ediQualifier":"ZZ","ediId":"ACMECORP","gsId":"ACME"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/edi-configs", new
{
    segmentTerminator = "~",
    elementSeparator = "*",
    componentSeparator = ">",
    decimalIndicator = ".",
    releaseCharacter = "?",
    ediQualifier = "ZZ",
    ediId = "ACMECORP",
    gsId = "ACME"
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
      "segmentTerminator": "~",
      "elementSeparator": "*",
      "componentSeparator": ">",
      "decimalIndicator": ".",
      "releaseCharacter": "?",
      "ediQualifier": "ZZ",
      "ediId": "ACMECORP",
      "gsId": "ACME"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/edi-configs"))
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
const response = await fetch("https://{host}/api/edi-configs", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    segmentTerminator: "~",
    elementSeparator: "*",
    componentSeparator: ">",
    decimalIndicator: ".",
    releaseCharacter: "?",
    ediQualifier: "ZZ",
    ediId: "ACMECORP",
    gsId: "ACME",
  }),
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
    "https://{host}/api/edi-configs",
    headers={"Authorization": "Bearer {token}"},
    json={
        "segmentTerminator": "~",
        "elementSeparator": "*",
        "componentSeparator": ">",
        "decimalIndicator": ".",
        "releaseCharacter": "?",
        "ediQualifier": "ZZ",
        "ediId": "ACMECORP",
        "gsId": "ACME",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Available EDI Document Types](get-available-doc-types.md)
- [Get an EDI Configuration](get-edi-config.md)
- [Update an EDI Configuration](update-edi-config.md)
- [API Overview](../overview.md)
