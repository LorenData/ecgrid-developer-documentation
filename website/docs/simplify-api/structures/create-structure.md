---
title: "Create a Structure"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Structure

Creates the structure of a document type for the authenticated caller from the field tree in the request. Fails if the caller already has a structure for that document type.

## Endpoint

`POST /api/structures`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `StructureEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |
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

```json
{
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "root": {
    "name": "order",
    "children": [
      { "name": "orderNumber" },
      { "name": "total" }
    ]
  }
}
```

## Response

`204 No Content` when the structure is created.

## Errors

| Status | When |
|---|---|
| `400` | `root.name` is empty, contains whitespace, starts with a digit or starts with `xml`. |
| `400` | The document type does not exist, the authenticated caller already has a structure for it, or a field name is not valid for the document type's format. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/structures" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"docTypeId":"{docTypeId}","root":{"name":"order","children":[{"name":"orderNumber"},{"name":"total"}]}}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/structures", new
{
    docTypeId,
    root = new
    {
        name = "order",
        children = new[] { new { name = "orderNumber" }, new { name = "total" } }
    }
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
      "docTypeId": "{docTypeId}",
      "root": {
        "name": "order",
        "children": [
          {
            "name": "orderNumber"
          },
          {
            "name": "total"
          }
        ]
      }
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/structures", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    docTypeId: "{docTypeId}",
    root: {
      name: "order",
      children: [{ name: "orderNumber" }, { name: "total" }],
    },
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

response = requests.post(
    "https://{host}/api/structures",
    headers={"Authorization": "Bearer {token}"},
    json={
        "docTypeId": "{docTypeId}",
        "root": {
            "name": "order",
            "children": [{"name": "orderNumber"}, {"name": "total"}],
        },
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Structure](get-structure.md)
- [Update a Structure](update-structure.md)
- [Import a Structure](import-structure.md)
- [API Overview](../overview.md)
