---
title: "Update a Structure"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Structure

Saves a changed field tree and settings for a structure created by the authenticated caller. Renamed fields are updated and removed fields are deleted in the rules and map links that use them; for a Host or reseller admin this also covers the accounts that inherit the structure. Nothing is saved if a step fails.

## Endpoint

`PUT /api/structures/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `StructureEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the structure. It must match `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the structure. It must match the id in the path. |
| `root` | object | Yes | The root node of the structure tree. Its `name` must not be empty, contain whitespace, start with a digit or start with `xml`. |
| `root.description` | string | No | Free-text description. |
| `root.xPath` | string | No | The path of the node. It is recalculated when the structure is saved. |
| `root.defaultValue` | string | No | The default value. |
| `root.namespaceValue` | string | No | The XML namespace. |
| `root.xmlNodeType` | string | No | XML only: `Element`, `Attribute` or `NamespaceDeclaration`. |
| `root.flatNodeType` | string | No | Flat files only: `Element` or `Record`. |
| `root.minOccurrences` | integer | No | Flat files only: the minimum number of occurrences. |
| `root.maxOccurrences` | integer | No | Flat files only: the maximum number of occurrences. |
| `root.delimiterType` | string | No | Flat files only: `Default`, `Fixed`, `Character` or `String`. |
| `root.delimiterValue` | string | No | Flat files only: the delimiter. |
| `root.keyType` | string | No | Flat files only: `None` or `Landmark`. |
| `root.keyValue` | string | No | Flat files only: the key value. |
| `root.padCharacter` | string | No | Flat files only: the padding character. |
| `root.justification` | string | No | Flat files only: `None`, `Left`, `Right` or `Center`. |
| `root.openQuote` | string | No | Flat files only: the opening quote. |
| `root.closeQuote` | string | No | Flat files only: the closing quote. |
| `root.jsonNodeType` | string | No | JSON only: the JSON value type of the node, such as `Object`, `Array`, `String` or `Integer`. |
| `root.jsonArrayType` | string | No | JSON only: the JSON value type of array items. |
| `root.cellsRange` | string | No | Excel only: the cell range. |
| `root.cellPath` | string | No | Excel only: the cell reference. |
| `root.children` | array | No | The child nodes, with the same fields. |
| `config` | object | Yes | The structure settings. |
| `config.partnerXPath` | string | No | The XPath of the trading partner identifier. |
| `config.userIdentifierXPath` | string | No | The XPath that identifies the user. It is saved on the document type only when the document type belongs to the authenticated caller's account. |
| `config.vendorEmailXPath` | string | No | The XPath of the vendor email address. |
| `config.splitXPath` | string | No | The XPath used to split a file into several documents. |
| `config.extractValueXPaths` | array | No | Values to extract from documents, each with `xPath`, `order` and `friendlyName`. |
| `infos` | array | No | The changes made to the tree. |
| `infos[].type` | string | Yes | `CreateNode`, `UpdateNode`, `DeleteNode`, `UpdateConfig` or `UpdatePosition`. Only `UpdateNode` and `DeleteNode` change the caller's rules and links. |
| `infos[].oldXPath` | string | Conditional | The previous XPath. Required for `UpdateNode` and `DeleteNode`. |
| `infos[].newXPath` | string | Conditional | The new XPath. Required for `UpdateNode`. |

```json
{
  "id": "9e1b6d34-5a27-4c80-8f13-2d7c0a4b6e58",
  "root": {
    "name": "order",
    "children": [
      { "name": "orderNumber" },
      { "name": "grandTotal" }
    ]
  },
  "config": {
    "splitXPath": "/order"
  },
  "infos": [
    { "type": "UpdateNode", "oldXPath": "/order/total", "newXPath": "/order/grandTotal" }
  ]
}
```

## Response

`204 No Content` when the structure is saved.

## Errors

| Status | When |
|---|---|
| `400` | `id` in the path and in the body differ, `root` or `config` is missing, or `root.name` is empty, contains whitespace, starts with a digit or starts with `xml`. |
| `400` | A field name is not valid for the document type's format, or `infos` has an `UpdateNode` or `DeleteNode` entry without the XPaths it needs. |
| `404` | The structure does not exist, has no stored content or was not created by the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/structures/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","root":{"name":"order","children":[{"name":"orderNumber"},{"name":"grandTotal"}]},"config":{"splitXPath":"/order"},"infos":[{"type":"UpdateNode","oldXPath":"/order/total","newXPath":"/order/grandTotal"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/structures/{structureId}", new
{
    id = structureId,
    root = new
    {
        name = "order",
        children = new[] { new { name = "orderNumber" }, new { name = "grandTotal" } }
    },
    config = new { splitXPath = "/order" },
    infos = new[] { new { type = "UpdateNode", oldXPath = "/order/total", newXPath = "/order/grandTotal" } }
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
      "root": {
        "name": "order",
        "children": [
          {
            "name": "orderNumber"
          },
          {
            "name": "grandTotal"
          }
        ]
      },
      "config": {
        "splitXPath": "/order"
      },
      "infos": [
        {
          "type": "UpdateNode",
          "oldXPath": "/order/total",
          "newXPath": "/order/grandTotal"
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/{id}"))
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
const response = await fetch("https://{host}/api/structures/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
    root: {
      name: "order",
      children: [{ name: "orderNumber" }, { name: "grandTotal" }],
    },
    config: { splitXPath: "/order" },
    infos: [
      {
        type: "UpdateNode",
        oldXPath: "/order/total",
        newXPath: "/order/grandTotal",
      },
    ],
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
    "https://{host}/api/structures/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
        "root": {
            "name": "order",
            "children": [{"name": "orderNumber"}, {"name": "grandTotal"}],
        },
        "config": {"splitXPath": "/order"},
        "infos": [
            {
                "type": "UpdateNode",
                "oldXPath": "/order/total",
                "newXPath": "/order/grandTotal",
            },
        ],
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Structure](get-structure.md)
- [Create a Structure](create-structure.md)
- [Delete a Structure](delete-structure.md)
- [API Overview](../overview.md)
