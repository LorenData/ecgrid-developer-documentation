---
title: "Trigger a Flow with a Test Document"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Trigger a Flow with a Test Document

Uploads a file as a test document for the authenticated caller's account and starts the flow triggered by the given connection and receive action. Returns the external ID, generated when not supplied. Processing runs in the background.

## Endpoint

`POST /api/docs/test-flow`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `DocumentEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `file` | string | Yes | The document content, base64 encoded. It must not exceed the maximum upload size and must not be a restricted file type. |
| `connectionId` | guid | Yes | The connection the document is received on. |
| `docTypeId` | guid | No | The document type, when it is already known. |
| `actionAlias` | string | Yes | The alias of a trigger action, such as a receive action. |
| `externalId` | string | No | The caller's own reference for the document. When omitted, one is generated. |
| `internalTesting` | boolean | No | Marks the document as an internal test. |

```json
{
  "file": "PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg==",
  "connectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "actionAlias": "simplify-api-receive-documents",
  "externalId": "TEST-001",
  "internalTesting": true
}
```

## Response

`200 OK` when the document is queued.

```json
{
  "externalId": "TEST-001"
}
```

| Field | Type | Description |
|---|---|---|
| `externalId` | string | The external id of the document: the one that was sent, or the generated one. |

## Errors

| Status | When |
|---|---|
| `400` | The file is empty, too large or of a restricted type, `connectionId` is empty, or `actionAlias` is not a trigger action. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/docs/test-flow" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"file":"PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg==","connectionId":"6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f","actionAlias":"simplify-api-receive-documents","internalTesting":true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/docs/test-flow", new { file = Convert.ToBase64String(fileBytes), connectionId, actionAlias = "simplify-api-receive-documents", internalTesting = true });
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
      "file": "PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg==",
      "connectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
      "actionAlias": "simplify-api-receive-documents",
      "internalTesting": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/docs/test-flow"))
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
const response = await fetch("https://{host}/api/docs/test-flow", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    file: "PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg==",
    connectionId: "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
    actionAlias: "simplify-api-receive-documents",
    internalTesting: true,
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
    "https://{host}/api/docs/test-flow",
    headers={"Authorization": "Bearer {token}"},
    json={
        "file": "PFB1cmNoYXNlT3JkZXI+Li4uPC9QdXJjaGFzZU9yZGVyPg==",
        "connectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
        "actionAlias": "simplify-api-receive-documents",
        "internalTesting": True,
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Upload a Document](upload-document.md)
- [Get Document Details by External ID](get-document-details-by-external-id.md)
- [API Overview](../overview.md)
