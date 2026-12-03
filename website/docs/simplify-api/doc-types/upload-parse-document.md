---
title: "Test Parsing a File with a Document Type"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Test Parsing a File with a Document Type

Parses a sample file using the structure of a document type and returns the parsed result. Pass `useDetector` to first check that the file is detected as this document type, optionally with a custom `regexDetector` or `pathDetector`. Nothing is saved; failures are reported in the response body.

## Endpoint

`POST /api/doc-types/{docTypeId}/test-parse`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocTypeRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. It must match `docTypeId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `docTypeId` | guid | Yes | The id of the document type. It must match the id in the path. |
| `file` | string | Yes | The sample file content, base64-encoded. It must be within the maximum upload size and of an allowed file type. |
| `useDetector` | boolean | No | When `true`, the file must first be detected as this document type. |
| `regexDetector` | string | No | Text or pattern to find in the file, used as a temporary detector instead of the saved ones. Only used when `useDetector` is `true`. |
| `pathDetector` | string | No | A path to find in the file, used as a temporary detector instead of the saved ones. Only used when `useDetector` is `true`. |
| `enableMultiLine` | boolean | No | Whether `regexDetector` spans several lines. |

```json
{
  "docTypeId": "3f1c8a52-7b40-4d1e-9a63-5e2b1c0d9f84",
  "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
  "useDetector": false
}
```

## Response

`200 OK` with the parse result. When something fails, `error` holds the message and `parseResults` is empty.

```json
{
  "originalContent": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
  "parseResults": [
    {
      "splitContent": "orderNumber,total\n1001,9.50",
      "xmlContent": "<orders><order><orderNumber>1001</orderNumber><total>9.50</total></order></orders>"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `originalContent` | string | The file content as read by the platform, base64-encoded. |
| `error` | string | The failure message, when detection or parsing failed. |
| `parseResults` | array | One entry for each document found in the file. |
| `parseResults[].splitBytesContent` | string | The content of this document, base64-encoded. |
| `parseResults[].splitContent` | string | The content of this document as text. |
| `parseResults[].xmlContent` | string | The parsed document as XML. |
| `parseResults[].error` | string | The failure message for this document. |

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` in the path and in the body differ, `docTypeId` is empty, or `file` is missing, too large or of a type that is not allowed. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types/{docTypeId}/test-parse" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"docTypeId":"{docTypeId}","file":"b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var bytes = await File.ReadAllBytesAsync("orders.csv");
var response = await client.PostAsJsonAsync($"/api/doc-types/{docTypeId}/test-parse", new
{
    docTypeId,
    file = Convert.ToBase64String(bytes)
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
      "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/{docTypeId}/test-parse"))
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
const response = await fetch("https://{host}/api/doc-types/{docTypeId}/test-parse", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    docTypeId: "{docTypeId}",
    file: "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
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
    "https://{host}/api/doc-types/{docTypeId}/test-parse",
    headers={"Authorization": "Bearer {token}"},
    json={
        "docTypeId": "{docTypeId}",
        "file": "b3JkZXJOdW1iZXIsdG90YWwKMTAwMSw5LjUw",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Document Type](get-doc-type.md)
- [List Document Type Detectors](get-doc-detector-list.md)
- [API Overview](../overview.md)
