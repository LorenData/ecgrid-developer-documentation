---
title: "List Extracted Value Suggestions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Extracted Value Suggestions

Returns up to five suggested fields of a document type's structure to extract as values, each with suggested friendly names, most commonly used names first. Returns an empty list when the structure already has extracted values.

## Endpoint

`GET /api/structures/extract-values/suggest-xpaths`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `StructureEdit` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. |

## Response

`200 OK` with an array of suggestions.

```json
[
  {
    "extractValueXPath": {
      "xPath": "/order/orderNumber",
      "order": 0,
      "friendlyName": "Order Number"
    },
    "suggestions": ["Order Number", "PO Number"]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].extractValueXPath.xPath` | string | The XPath of the suggested field. |
| `[].extractValueXPath.order` | integer | The position of the value. |
| `[].extractValueXPath.friendlyName` | string | The suggested display name. |
| `[].suggestions` | array | Other display names for the field. |

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` is not a valid guid. |
| `404` | The document type has no structure that applies to the authenticated caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/structures/extract-values/suggest-xpaths?docTypeId={docTypeId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var suggestions = await client.GetFromJsonAsync<JsonElement>(
    $"/api/structures/extract-values/suggest-xpaths?docTypeId={docTypeId}");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/extract-values/suggest-xpaths?docTypeId={docTypeId}"))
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
const response = await fetch("https://{host}/api/structures/extract-values/suggest-xpaths?docTypeId={docTypeId}", {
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
    "https://{host}/api/structures/extract-values/suggest-xpaths?docTypeId={docTypeId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Friendly Name Suggestions](suggest-friendly-name.md)
- [Get a Structure](get-structure.md)
- [API Overview](../overview.md)
