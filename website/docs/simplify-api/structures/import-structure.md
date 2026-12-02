---
title: "Import a Structure"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Import a Structure

Builds the structure of a document type from a sample file and saves it as the authenticated caller's structure, replacing the existing one. Default rules are added for the new structure, and the caller's rules and links that no longer match it are removed. The response lists the added rules.

## Endpoint

`POST /api/structures/import`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `StructureEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |
| `file` | string | Yes | The sample file content, base64-encoded. It must be within the maximum upload size and of an allowed file type. |
| `structureFormat` | string | No | The format of the file: `Json`, `Xml`, `Csv`, `Adf` or `Epicor`. Defaults to `Json`. |
| `normalizeFieldNames` | boolean | No | When `true`, field names are changed to valid names. |

```json
{
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
  "structureFormat": "Csv"
}
```

## Response

`200 OK` with the rules that were added.

```json
{
  "rules": [
    {
      "id": "6d3f9b20-1c47-4a85-b2e6-7f0a8c5d4e13",
      "xpath": "/orders/order/total",
      "ruleType": "Optional",
      "required": false,
      "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `rules` | array | The default rules added for the new structure. |
| `rules[].id` | guid | The rule id. |
| `rules[].xpath` | string | The field the rule is on. |
| `rules[].ruleType` | string | The rule type, such as `Optional` or `Empty`. |
| `rules[].ruleValue` | string | The rule value, which can be a JSON object. |
| `rules[].required` | boolean | Whether the field is required. |
| `rules[].businessNote` | string | A note about the rule. |
| `rules[].docTypeId` | guid | The document type the rule belongs to. |

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` is empty, `file` is missing, too large or of a type that is not allowed, or the file content is empty. |
| `404` | The document type does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/structures/import" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"docTypeId":"{docTypeId}","file":"b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw","structureFormat":"Csv"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var bytes = await File.ReadAllBytesAsync("orders.csv");
var response = await client.PostAsJsonAsync("/api/structures/import", new
{
    docTypeId,
    file = Convert.ToBase64String(bytes),
    structureFormat = "Csv"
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
      "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
      "structureFormat": "Csv"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/import"))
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
const response = await fetch("https://{host}/api/structures/import", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    docTypeId: "{docTypeId}",
    file: "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
    structureFormat: "Csv",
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
    "https://{host}/api/structures/import",
    headers={"Authorization": "Bearer {token}"},
    json={
        "docTypeId": "{docTypeId}",
        "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
        "structureFormat": "Csv",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Detect Structure Changes](detect-structure-changes.md)
- [Get a Structure](get-structure.md)
- [Delete a Structure](delete-structure.md)
- [API Overview](../overview.md)
