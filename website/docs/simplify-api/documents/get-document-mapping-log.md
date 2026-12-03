---
title: "Get a Document's Mapping Log"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Document's Mapping Log

Returns the mapping log of a map-step document visible to the authenticated caller: which source fields were written to which destination fields. Returns 404 if the document is not a map step or has no log.

## Endpoint

`GET /api/docs/{id}/mapping-logs`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document produced by the map step. |

## Response

`200 OK` with the log entries.

```json
[
  {
    "sourceXPath": "/Order/Id",
    "destinationXPath": "/PurchaseOrder/Number",
    "log": "Mapped value PO-10045"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `sourceXPath` | string | The source field. |
| `destinationXPath` | string | The destination field. |
| `log` | string | The log message for that mapping. |

## Errors

| Status | When |
|---|---|
| `404` | The document does not exist, is not the result of a map step, or has no mapping log. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/docs/{id}/mapping-logs" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/docs/{documentId}/mapping-logs");
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{id}/mapping-logs"))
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
const response = await fetch("https://{host}/api/docs/{id}/mapping-logs", {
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
    "https://{host}/api/docs/{id}/mapping-logs",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Document Content](get-document-content.md)
- [Get a Document's Error](get-document-error.md)
- [API Overview](../overview.md)
