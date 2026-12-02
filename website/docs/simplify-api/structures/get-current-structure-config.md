---
title: "Get Structure Settings"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Structure Settings

Returns the structure settings visible to the authenticated caller for several document types, keyed by document type id. Pass `docTypeIds` as a comma-separated list to choose the document types; without it, the document types used by the caller's active flows are used.

## Endpoint

`GET /api/structures/config/current`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `StructureRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeIds` | string | No | Comma-separated document type ids. |

## Response

`200 OK` with an object whose keys are document type ids.

```json
{
  "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84": {
    "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
    "partnerXPath": "/order/partner",
    "splitXPath": "/orders/order",
    "extractValueXPaths": [
      { "xPath": "/order/number", "order": 0, "friendlyName": "Order Number" }
    ]
  }
}
```

| Field | Type | Description |
|---|---|---|
| `{docTypeId}.docTypeId` | guid | The document type id. |
| `{docTypeId}.partnerXPath` | string | The XPath of the trading partner identifier. |
| `{docTypeId}.vendorEmailXPath` | string | The XPath of the vendor email address. |
| `{docTypeId}.splitXPath` | string | The XPath used to split a file into several documents. |
| `{docTypeId}.userIdentifierXPath` | string | The XPath that identifies the user. |
| `{docTypeId}.extractValueXPaths` | array | Values extracted from documents, each with `xPath`, `order` and `friendlyName`. |

## Errors

| Status | When |
|---|---|
| `400` | An id in `docTypeIds` is not a valid guid. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/structures/config/current?docTypeIds={id1},{id2}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var configs = await client.GetFromJsonAsync<JsonElement>(
    $"/api/structures/config/current?docTypeIds={docTypeId1},{docTypeId2}");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/config/current?docTypeIds={id1},{id2}"))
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
const response = await fetch("https://{host}/api/structures/config/current?docTypeIds={id1},{id2}", {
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
    "https://{host}/api/structures/config/current?docTypeIds={id1},{id2}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Structure](get-structure.md)
- [Update a Structure](update-structure.md)
- [API Overview](../overview.md)
