---
title: "Get a Structure"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Structure

Returns the structure of a document type that applies to the authenticated caller: the tree of fields and the structure settings. Returns 404 if no structure exists.

## Endpoint

`GET /api/structures`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `StructureRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |

## Response

`200 OK` with the structure.

```json
{
  "id": "9e1b6d34-5a27-4c80-8f13-2d7c0a4b6e58",
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "isOwner": true,
  "structurePath": "structures/purchase-order-csv.json",
  "config": {
    "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
    "splitXPath": "/orders/order",
    "extractValueXPaths": []
  },
  "structureNodes": [
    {
      "name": "orders",
      "xPath": "/orders",
      "children": [
        {
          "name": "order",
          "xPath": "/orders/order",
          "children": []
        }
      ]
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The structure id. |
| `docTypeId` | guid | The document type the structure belongs to. |
| `isOwner` | boolean | `true` when the structure was created by the authenticated caller's account. |
| `structurePath` | string | Where the structure is stored. |
| `config` | object | The structure settings. |
| `config.docTypeId` | guid | The document type id. |
| `config.partnerXPath` | string | The XPath of the trading partner identifier. |
| `config.vendorEmailXPath` | string | The XPath of the vendor email address. |
| `config.splitXPath` | string | The XPath used to split a file into several documents. |
| `config.userIdentifierXPath` | string | The XPath that identifies the user. |
| `config.extractValueXPaths` | array | Values extracted from documents, each with `xPath`, `order` and `friendlyName`. |
| `structureNodes` | array | The structure tree, normally one root node. |
| `structureNodes[].name` | string | The node name. |
| `structureNodes[].description` | string | Free-text description. |
| `structureNodes[].xPath` | string | The path of the node. It is recalculated when the structure is saved. |
| `structureNodes[].defaultValue` | string | The default value. |
| `structureNodes[].namespaceValue` | string | The XML namespace. |
| `structureNodes[].xmlNodeType` | string | XML only: `Element`, `Attribute` or `NamespaceDeclaration`. |
| `structureNodes[].flatNodeType` | string | Flat files only: `Element` or `Record`. |
| `structureNodes[].minOccurrences` | integer | Flat files only: the minimum number of occurrences. |
| `structureNodes[].maxOccurrences` | integer | Flat files only: the maximum number of occurrences. |
| `structureNodes[].delimiterType` | string | Flat files only: `Default`, `Fixed`, `Character` or `String`. |
| `structureNodes[].delimiterValue` | string | Flat files only: the delimiter. |
| `structureNodes[].keyType` | string | Flat files only: `None` or `Landmark`. |
| `structureNodes[].keyValue` | string | Flat files only: the key value. |
| `structureNodes[].padCharacter` | string | Flat files only: the padding character. |
| `structureNodes[].justification` | string | Flat files only: `None`, `Left`, `Right` or `Center`. |
| `structureNodes[].openQuote` | string | Flat files only: the opening quote. |
| `structureNodes[].closeQuote` | string | Flat files only: the closing quote. |
| `structureNodes[].jsonNodeType` | string | JSON only: the JSON value type of the node, such as `Object`, `Array`, `String` or `Integer`. |
| `structureNodes[].jsonArrayType` | string | JSON only: the JSON value type of array items. |
| `structureNodes[].cellsRange` | string | Excel only: the cell range. |
| `structureNodes[].cellPath` | string | Excel only: the cell reference. |
| `structureNodes[].children` | array | The child nodes, with the same fields. |

## Errors

| Status | When |
|---|---|
| `404` | The document type has no structure that applies to the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/structures?docTypeId={docTypeId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var structure = await client.GetFromJsonAsync<JsonElement>($"/api/structures?docTypeId={docTypeId}");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures?docTypeId={docTypeId}"))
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
const response = await fetch("https://{host}/api/structures?docTypeId={docTypeId}", {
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
    "https://{host}/api/structures?docTypeId={docTypeId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Structure](create-structure.md)
- [Update a Structure](update-structure.md)
- [Export a Structure](export-structure.md)
- [API Overview](../overview.md)
