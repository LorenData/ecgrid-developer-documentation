---
title: "Update an EDI Configuration"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update an EDI Configuration

Replaces the separators, document type and partner identifiers of an EDI configuration owned by the authenticated caller's account.

## Endpoint

`PUT /api/edi-configs/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `EdiConfigEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the EDI configuration. It must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the EDI configuration. It must match the id in the path. |
| `docTypeId` | guid | No | The EDI document type the configuration applies to. Leave it out for the authenticated caller's default configuration. |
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
  "id": "2b9e4f70-6c13-4d58-a0e7-1f3a5c8d9b64",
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

`204 No Content` when the configuration is updated.

## Errors

| Status | When |
|---|---|
| `400` | `id` in the path and in the body differ, or `segmentTerminator`, `elementSeparator`, `componentSeparator`, `releaseCharacter`, `decimalIndicator`, `ediQualifier`, `ediId` or `gsId` is empty. |
| `404` | The configuration does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/edi-configs/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","segmentTerminator":"~","elementSeparator":"*","componentSeparator":">","decimalIndicator":".","releaseCharacter":"?","ediQualifier":"ZZ","ediId":"ACMECORP","gsId":"ACME"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/edi-configs/{ediConfigId}", new
{
    id = ediConfigId,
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
      "id": "{id}",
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/edi-configs/{id}"))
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
const response = await fetch("https://{host}/api/edi-configs/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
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
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/edi-configs/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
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
print(response.status_code)
```

## See Also

- [Get an EDI Configuration](get-edi-config.md)
- [Create an EDI Configuration](create-edi-config.md)
- [API Overview](../overview.md)
