---
title: "Get Document Type Settings"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Document Type Settings

Returns the file settings that apply to a document type for the authenticated caller, such as the output file name pattern and XML declaration. Returns an empty response if no settings exist.

## Endpoint

`GET /api/doc-types/{docTypeId}/configs`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocTypeRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |

## Response

`200 OK` with the settings. When no settings exist the body is empty.

```json
{
  "id": "4a7d2e91-3b58-4c06-8e1f-9d0a6b5c3e27",
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "fileNamePattern": "order-{date}",
  "fileExtension": "xml",
  "isOwner": true,
  "owner": "Customer",
  "skipEdiValidation": false,
  "removeEmptyNodes": true,
  "removeRoot": false,
  "preserveSpecialCharacters": false,
  "swapCharacters": [
    {
      "oldHex": "0D",
      "newHex": "0A"
    }
  ],
  "splitStartPattern": "<Order>",
  "splitEndPattern": "</Order>",
  "xmlDeclarationEnabled": true,
  "version": "1.0",
  "encoding": "utf-8",
  "docTypeDeclarationEnabled": false
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The settings id. |
| `docTypeId` | guid | The document type id. |
| `fileNamePattern` | string | The pattern for output file names. |
| `fileExtension` | string | The output file extension: `app`, `csv`, `dat`, `data`, `edi`, `txt`, `xml`, `xlsx`, `pdf` or `iif`. Can be empty. |
| `skipEdiValidation` | boolean | Whether EDI validation is skipped. |
| `removeEmptyNodes` | boolean | Whether empty nodes are removed from output. |
| `removeRoot` | boolean | Whether the root node is removed from output. |
| `preserveSpecialCharacters` | boolean | Whether special characters are kept as they are. |
| `swapCharacters` | array | Characters replaced in incoming files. |
| `swapCharacters[].oldHex` | string | The character to replace, as a hex code. |
| `swapCharacters[].newHex` | string | The replacement character, as a hex code. |
| `splitStartPattern` | string | The pattern where a document starts, used to split a file. |
| `splitEndPattern` | string | The pattern where a document ends, used to split a file. |
| `xmlDeclarationEnabled` | boolean | Whether the output starts with an XML declaration. |
| `version` | string | The XML version of the declaration. |
| `encoding` | string | The encoding of the declaration. Required, and must be valid, when `xmlDeclarationEnabled` is `true`. |
| `standalone` | string | The standalone value of the declaration. |
| `docTypeDeclarationEnabled` | boolean | Whether the output has a DOCTYPE declaration. |
| `docTypeDeclaration` | string | The DOCTYPE declaration. Required, and must be valid, when `docTypeDeclarationEnabled` is `true`. |
| `isOwner` | boolean | Whether the settings belong to the authenticated caller's account. |
| `owner` | string | Who owns the settings: `Host`, `Reseller` or `Customer`. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/doc-types/{docTypeId}/configs" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var config = await client.GetFromJsonAsync<JsonElement>($"/api/doc-types/{docTypeId}/configs");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/configs"))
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
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/configs", {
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
    "https://{host}/api/doc-types/{docTypeId}/configs",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create Document Type Settings](create-doc-type-config.md)
- [Update Document Type Settings](update-doc-type-config.md)
- [Delete Document Type Settings](delete-doc-type-config.md)
- [API Overview](../overview.md)
