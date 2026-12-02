---
title: "Upload a Document"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Upload a Document

Uploads a document, supplied base64 encoded, to a connection of the authenticated caller's account and queues it for processing; the call returns as soon as it is queued. Without `connectionId` and `actionAlias`, the account's Simplify API connection and its receive action are used.

## Endpoint

`POST /api/docs`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `connectionId` | guid | No | The connection to receive the document with. When omitted, the Simplify API connection of the caller's account is used. Must not be an empty GUID. |
| `actionAlias` | string | No | The receive action to run. When omitted, the Simplify API receive-documents action is used. It must belong to the same integration as the connection. |
| `externalId` | string | No | The caller's own reference for the document. When omitted, one is generated. |
| `contentBase64` | string | Yes | The document content, base64 encoded. |

```json
{
  "externalId": "PO-10045",
  "contentBase64": "PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg=="
}
```

## Response

`200 OK` when the document is queued.

```json
{
  "externalId": "PO-10045",
  "success": true
}
```

| Field | Type | Description |
|---|---|---|
| `externalId` | string | The external id of the document: the one that was sent, or the generated one. |
| `success` | boolean | `true` when the document was queued. |

## Errors

| Status | When |
|---|---|
| `400` | `contentBase64` is empty, or `connectionId` is an empty GUID. |
| `400` | The action does not exist, the connection cannot be found (or the caller's account has no Simplify API connection), or the action does not belong to the same integration as the connection. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"externalId":"PO-10045","contentBase64":"PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg=="}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/docs", new { externalId = "PO-10045", contentBase64 = Convert.ToBase64String(fileBytes) });
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "externalId": "PO-10045",
      "contentBase64": "PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg=="
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs"))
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
const response = await fetch("https://{host}/api/docs", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    externalId: "PO-10045",
    contentBase64: "PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg==",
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
    "https://{host}/api/docs",
    headers={"Authorization": "Bearer {token}"},
    json={
        "externalId": "PO-10045",
        "contentBase64": "PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg==",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Document Details by External ID](get-document-details-by-external-id.md)
- [Get Document Content](get-document-content.md)
- [API Overview](../overview.md)
