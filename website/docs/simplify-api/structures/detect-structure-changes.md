---
title: "Detect Structure Changes"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Detect Structure Changes

Compares a sample file with the structure of a document type visible to the authenticated caller and lists the field paths that would be added or removed, plus the caller's rules and map links that a removal would affect. Nothing is changed.

## Endpoint

`POST /api/structures/detect-changes`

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

`200 OK` with the differences.

```json
{
  "addingXPaths": ["/orders/order/currency"],
  "removingXPaths": ["/orders/order/notes"],
  "removingRules": [{ "xpath": "/orders/order/notes", "ruleType": "Optional" }],
  "removingDestLinks": [
    {
      "mapName": "From Purchase Order CSV To Invoice XML",
      "items": [
        {
          "sourceXPath": "/orders/order/total",
          "destinationXPath": "/orders/order/notes",
          "isCloneLink": false
        }
      ]
    }
  ],
  "removingSrcLinks": []
}
```

| Field | Type | Description |
|---|---|---|
| `addingXPaths` | array | XPaths in the file that the current structure does not have. |
| `removingXPaths` | array | XPaths in the current structure that the file does not have. |
| `removingRules` | array | The authenticated caller's rules on removed fields. |
| `removingRules[].xpath` | string | The field the rule is on. |
| `removingRules[].ruleType` | string | The rule type, for example `Optional` or `Empty`. |
| `removingDestLinks` | array | The caller's maps that write to removed fields, one entry per map. |
| `removingSrcLinks` | array | The caller's maps that read from removed fields, one entry per map. |
| `removingDestLinks[].mapName` | string | The map, as `From {source} To {destination}`. Same for `removingSrcLinks[]`. |
| `removingDestLinks[].items` | array | The affected links of the map. |
| `removingDestLinks[].items[].sourceXPath` | string | The source field of the link. |
| `removingDestLinks[].items[].destinationXPath` | string | The destination field of the link. |
| `removingDestLinks[].items[].codeEach` | string | The code of the link, if any. |
| `removingDestLinks[].items[].description` | string | The description of the link, if any. |
| `removingDestLinks[].items[].isCloneLink` | boolean | Whether the link is part of a cloned link. |

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` is empty, `file` is missing, too large or of a type that is not allowed, or the file content is empty. |
| `404` | The document type has no structure that applies to the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/structures/detect-changes" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"docTypeId":"{docTypeId}","file":"b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw","structureFormat":"Csv"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var bytes = await File.ReadAllBytesAsync("orders.csv");
var response = await client.PostAsJsonAsync("/api/structures/detect-changes", new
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/detect-changes"))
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
const response = await fetch("https://{host}/api/structures/detect-changes", {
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
    "https://{host}/api/structures/detect-changes",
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

- [Import a Structure](import-structure.md)
- [Get a Structure](get-structure.md)
- [API Overview](../overview.md)
