---
title: "List Friendly Name Suggestions"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Friendly Name Suggestions

Returns all suggested friendly names for the field at the given XPath, to use as the name of an extracted value.

## Endpoint

`GET /api/structures/extract-values/suggest-names`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `StructureEdit` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `xpath` | string | Yes | The XPath of the field, such as `/order/orderNumber`. |

## Response

`200 OK` with an array of suggested names.

```json
["Order Number", "PO Number"]
```

## Errors

| Status | When |
|---|---|
| `400` | `xpath` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/structures/extract-values/suggest-names?xpath=/order/orderNumber" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var names = await client.GetFromJsonAsync<List<string>>(
    "/api/structures/extract-values/suggest-names?xpath=/order/orderNumber");
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/structures/extract-values/suggest-names?xpath=/order/orderNumber"))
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
const response = await fetch("https://{host}/api/structures/extract-values/suggest-names?xpath=/order/orderNumber", {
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
    "https://{host}/api/structures/extract-values/suggest-names?xpath=/order/orderNumber",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Extracted Value Suggestions](get-extract-value-suggestion.md)
- [API Overview](../overview.md)
