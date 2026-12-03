---
title: "Get an EDI Configuration"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get an EDI Configuration

Returns one EDI configuration owned by the authenticated caller's account.

## Endpoint

`GET /api/edi-configs/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `EdiConfigRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the EDI configuration. |

## Response

`200 OK` with the configuration.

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
| `docTypeId` | guid | The EDI document type it applies to. Missing for the authenticated caller's default configuration. |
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
| `404` | The configuration does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/edi-configs/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var config = await client.GetFromJsonAsync<JsonElement>($"/api/edi-configs/{ediConfigId}");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/edi-configs/{id}"))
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
const response = await fetch("https://{host}/api/edi-configs/{id}", {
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
    "https://{host}/api/edi-configs/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get EDI Configurations with Filtering and Pagination](get-edi-config-data-grid.md)
- [Update an EDI Configuration](update-edi-config.md)
- [Delete an EDI Configuration](delete-edi-config.md)
- [API Overview](../overview.md)
