---
title: "Create an EDI Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create an EDI Document Type

Creates an ANSI X12 or EDIFACT document type for the given version and transaction tag, generates its structure, adds default rules, and returns the document type. Pass `root` to use a custom structure instead of the generated one. Available to hosts and resellers only.

## Endpoint

`POST /api/doc-types/create-edi-doctype`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `DocTypeEdit`, `HostOrResellers` |
| Role | Host or reseller |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The document type name. Maximum 150 characters. |
| `alias` | string | Yes | A short alias. Maximum 150 characters. |
| `description` | string | No | Free-text description. |
| `ediFormat` | string | Yes | `ASNSIX12` for ANSI X12 or `EDIFACT` for EDIFACT. |
| `version` | string | Yes | The EDI version, one of the values from [List EDI Versions](get-edi-versions.md). |
| `tag` | string | Yes | The transaction tag, one of the values from [List EDI Tags](get-edi-tags.md). |
| `root` | object | No | A custom structure tree. A structure node has `name`, `description`, `xPath`, `defaultValue` and `children[]` (more nodes). When missing, the structure is generated. |

```json
{
  "name": "X12 850 Purchase Order",
  "alias": "x12-850",
  "ediFormat": "ASNSIX12",
  "version": "004010",
  "tag": "850"
}
```

## Response

`200 OK` with the new document type.

```json
{
  "id": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "name": "Purchase Order CSV",
  "formatType": "Csv",
  "alias": "purchase-order-csv",
  "description": "Purchase orders exported from the warehouse system.",
  "recordDelimiterType": "Default",
  "fieldDelimiterType": "Character",
  "fieldDelimiterValue": ",",
  "hasStructure": false,
  "isOwner": true,
  "hasDetector": false
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The document type id. |
| `name` | string | The document type name. |
| `formatType` | string | The format: `Xml`, `AnsiX12`, `EdiFact`, `Fixed`, `Delimiter`, `Json`, `Epicor`, `Excel`, `Pdf`, `Csv`, `JsonRpc` or `CsvDimension`. |
| `alias` | string | The alias. |
| `description` | string | Free-text description. |
| `recordDelimiterType` | string | `Default`, `Fixed`, `Character` or `String`. |
| `recordDelimiterValue` | string | The record delimiter, when the type needs a value. |
| `fieldDelimiterType` | string | `Default`, `Fixed`, `Character` or `String`. |
| `fieldDelimiterValue` | string | The field delimiter, when the type needs a value. |
| `defaultFieldOpenQuote` | string | The default opening quote character for fields. |
| `defaultFieldCloseQuote` | string | The default closing quote character for fields. |
| `partnerXpath` | string | The XPath of the trading partner identifier in the structure. |
| `userIdentifierXpath` | string | The XPath that identifies the user. |
| `hasStructure` | boolean | Whether the document type has a structure. |
| `isOwner` | boolean | Whether the document type belongs to the authenticated caller's account. |
| `hasDetector` | boolean | Whether detectors exist for it (only set by [List Document Types](get-doc-type-list.md)). |
| `hasMapFromSource` | boolean | Whether a map exists from the source document type (only set by [List Document Types](get-doc-type-list.md) when `sourceDocTypeId` is given). |

## Errors

| Status | When |
|---|---|
| `400` | `name`, `alias`, `version` or `tag` is empty, `name` or `alias` is longer than 150 characters, or `ediFormat` is not `ASNSIX12` or `EDIFACT`. |
| `400` | The document type is not valid (for example the name or alias is already used), or a field name in `root` is not valid. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types/create-edi-doctype" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"X12 850 Purchase Order","alias":"x12-850","ediFormat":"ASNSIX12","version":"004010","tag":"850"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/doc-types/create-edi-doctype", new
{
    name = "X12 850 Purchase Order",
    alias = "x12-850",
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
      "name": "X12 850 Purchase Order",
      "alias": "x12-850",
      "ediFormat": "ASNSIX12",
      "version": "004010",
      "tag": "850"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/create-edi-doctype"))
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
const response = await fetch("https://{host}/api/doc-types/create-edi-doctype", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "X12 850 Purchase Order",
    alias: "x12-850",
    ediFormat: "ASNSIX12",
    version: "004010",
    tag: "850",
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
    "https://{host}/api/doc-types/create-edi-doctype",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "X12 850 Purchase Order",
        "alias": "x12-850",
        "ediFormat": "ASNSIX12",
        "version": "004010",
        "tag": "850",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List EDI Versions](get-edi-versions.md)
- [List EDI Tags](get-edi-tags.md)
- [Generate an EDI Structure](generate-edi-structure.md)
- [API Overview](../overview.md)
