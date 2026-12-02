---
title: "Generate a Structure from a Sample File"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Generate a Structure from a Sample File

Reads a sample XML, JSON, CSV or Epicor file and returns the structure tree of its fields. Pass `normalizeFieldNames` to normalize the field names. Nothing is saved.

## Endpoint

`POST /api/doc-types/generate-structure`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocTypeEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `formatType` | string | Yes | `Xml`, `Json`, `Csv` or `Epicor`. |
| `file` | string | Yes | The sample file content, base64-encoded. It must be within the maximum upload size and of an allowed file type. |
| `fileName` | string | No | The file name, used to detect `.adf` files. |
| `recordDelimiterValue` | string | No | The record delimiter, for formats that use one. |
| `fieldDelimiterValue` | string | No | The field delimiter, for formats that use one. |
| `normalizeFieldNames` | boolean | No | When `true`, field names are changed to valid names. |

```json
{
  "formatType": "Csv",
  "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
  "fileName": "orders.csv",
  "fieldDelimiterValue": ",",
  "normalizeFieldNames": true
}
```

## Response

`200 OK` with the generated structure.

```json
{
  "root": {
    "name": "orders",
    "children": [
      { "name": "orderNumber", "children": [] },
      { "name": "total", "children": [] }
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
| `400` | `file` is missing, too large or of a type that is not allowed, or `formatType` is not `Xml`, `Json`, `Csv` or `Epicor`. |
| `400` | The file content is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types/generate-structure" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"formatType":"Csv","file":"b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw","fileName":"orders.csv","fieldDelimiterValue":","}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var bytes = await File.ReadAllBytesAsync("orders.csv");
var response = await client.PostAsJsonAsync("/api/doc-types/generate-structure", new
{
    formatType = "Csv",
    file = Convert.ToBase64String(bytes),
    fileName = "orders.csv",
    fieldDelimiterValue = ","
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
      "formatType": "Csv",
      "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
      "fileName": "orders.csv",
      "fieldDelimiterValue": ","
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/generate-structure"))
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
const response = await fetch("https://{host}/api/doc-types/generate-structure", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    formatType: "Csv",
    file: "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
    fileName: "orders.csv",
    fieldDelimiterValue: ",",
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
    "https://{host}/api/doc-types/generate-structure",
    headers={"Authorization": "Bearer {token}"},
    json={
        "formatType": "Csv",
        "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
        "fileName": "orders.csv",
        "fieldDelimiterValue": ",",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Generate an EDI Structure](generate-edi-structure.md)
- [Create a Document Type with Structure](create-doc-type-with-structure.md)
- [API Overview](../overview.md)
