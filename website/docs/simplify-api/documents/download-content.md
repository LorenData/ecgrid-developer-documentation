---
title: "Download Document Content as Text"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download Document Content as Text

Returns the content of a document visible to the authenticated caller as text with a suggested file name, and sets the document's status to completed. Returns 400 if the content is empty.

## Endpoint

`GET /api/docs/{id}/content`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document. |

## Response

`200 OK` with the content.

```json
{
  "id": "7d1c5e90-2b3a-4f6d-8a7e-9c0b1d2e3f4a",
  "content": "<PurchaseOrder>...</PurchaseOrder>",
  "fileName": "PO-10045.xml"
}
```

| Field | Type | Description |
|---|---|---|
| `id` | string | The document id. |
| `content` | string | The document content as text. |
| `fileName` | string | A suggested file name. |

## Errors

| Status | When |
|---|---|
| `400` | The document content is empty. |
| `404` | The document does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/docs/{id}/content" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/docs/{documentId}/content");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/{id}/content"))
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
const response = await fetch("https://{host}/api/docs/{id}/content", {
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
    "https://{host}/api/docs/{id}/content",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Download Document Content as Base64](download-byte-content.md)
- [Get Document Content](get-document-content.md)
- [API Overview](../overview.md)
