---
title: "Update Document Type Settings"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Document Type Settings

Replaces the file settings of a document type that were created by the authenticated caller's account with the values supplied. Identifies the settings by the `id` in the body.

## Endpoint

`PUT /api/doc-types/{docTypeId}/configs`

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

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the settings to update, from [Get Document Type Settings](get-doc-type-config.md). |
| `docTypeId` | guid | Yes | The id of the document type. |
| `fileNamePattern` | string | No | The pattern for output file names. |
| `fileExtension` | string | No | The output file extension: `app`, `csv`, `dat`, `data`, `edi`, `txt`, `xml`, `xlsx`, `pdf` or `iif`. Can be empty. |
| `skipEdiValidation` | boolean | No | Whether EDI validation is skipped. |
| `removeEmptyNodes` | boolean | No | Whether empty nodes are removed from output. |
| `removeRoot` | boolean | No | Whether the root node is removed from output. |
| `preserveSpecialCharacters` | boolean | No | Whether special characters are kept as they are. |
| `swapCharacters` | array | No | Characters replaced in incoming files. Each item must not be empty. |
| `swapCharacters[].oldHex` | string | No | The character to replace, as a hex code. |
| `swapCharacters[].newHex` | string | No | The replacement character, as a hex code. |
| `splitStartPattern` | string | No | The pattern where a document starts, used to split a file. |
| `splitEndPattern` | string | No | The pattern where a document ends, used to split a file. |
| `xmlDeclarationEnabled` | boolean | No | Whether the output starts with an XML declaration. |
| `version` | string | No | The XML version of the declaration. |
| `encoding` | string | No | The encoding of the declaration. Required, and must be valid, when `xmlDeclarationEnabled` is `true`. |
| `standalone` | string | No | The standalone value of the declaration. |
| `docTypeDeclarationEnabled` | boolean | No | Whether the output has a DOCTYPE declaration. |
| `docTypeDeclaration` | string | No | The DOCTYPE declaration. Required, and must be valid, when `docTypeDeclarationEnabled` is `true`. |

```json
{
  "id": "4a7d2e91-3b58-4c06-8e1f-9d0a6b5c3e27",
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "fileNamePattern": "order-{date}",
  "fileExtension": "xml",
  "xmlDeclarationEnabled": true,
  "version": "1.0",
  "encoding": "utf-8"
}
```

## Response

`204 No Content` when the settings are updated.

## Errors

| Status | When |
|---|---|
| `400` | `id` or `docTypeId` is empty, `fileExtension` is not supported, a `swapCharacters` item is empty, `encoding` is missing or invalid when `xmlDeclarationEnabled` is `true`, or `docTypeDeclaration` is missing or invalid when `docTypeDeclarationEnabled` is `true`. |
| `404` | The settings do not exist or do not belong to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/doc-types/{docTypeId}/configs" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","docTypeId":"{docTypeId}","fileNamePattern":"order-{date}","fileExtension":"xml"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/doc-types/{docTypeId}/configs", new
{
    id = configId,
    docTypeId,
    fileNamePattern = "order-{date}",
    fileExtension = "xml"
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
      "id": "{id}",
      "docTypeId": "{docTypeId}",
      "fileNamePattern": "order-{date}",
      "fileExtension": "xml"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/configs"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/configs", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
    docTypeId: "{docTypeId}",
    fileNamePattern: "order-{date}",
    fileExtension: "xml",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/doc-types/{docTypeId}/configs",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
        "docTypeId": "{docTypeId}",
        "fileNamePattern": "order-{date}",
        "fileExtension": "xml",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Document Type Settings](get-doc-type-config.md)
- [Create Document Type Settings](create-doc-type-config.md)
- [Delete Document Type Settings](delete-doc-type-config.md)
- [API Overview](../overview.md)
