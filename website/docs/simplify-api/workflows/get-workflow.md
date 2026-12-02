---
title: "Get a Transformation Result"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Transformation Result

Returns the status of a transformation the authenticated caller submitted. For a whole job it lists the produced documents with their errors; for a single produced document it returns its errors and, when completed, the result content. Pass `includeContent=true` to include each produced document's content in a job response. Returns 403 if the transformation does not exist or was submitted by another account.

## Endpoint

`GET /api/workflows/{externalId}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `WorkflowExecute` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `externalId` | string | Yes | The reference returned by [Execute a Standalone Map](execute-workflow.md), or the `externalId` of one produced document from `items[]`. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `includeContent` | boolean | No | For a whole job, include the content of each finished document in `items[].content`. Defaults to `false`. |

## Response

`200 OK`. The shape depends on the reference.

For a job, `status` is the job status, `summary` explains a failure, and `items` lists the produced documents:

```json
{
  "externalId": "k3Jf9aQ2xZ",
  "status": "Completed",
  "map": { "id": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d", "name": "Orders to 850" },
  "items": [
    {
      "externalId": "m8Hq1bT5yL",
      "status": "Completed",
      "fileSize": 2048,
      "errors": []
    }
  ]
}
```

For one produced document, the response carries its `errors` and, once completed, its `content`:

```json
{
  "externalId": "m8Hq1bT5yL",
  "status": "Completed",
  "map": { "id": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d", "name": "Orders to 850" },
  "errors": [],
  "content": "PD94bWwgdmVyc2lvbj0iMS4wIj8+..."
}
```

| Field | Type | Description |
|---|---|---|
| `externalId` | string | The reference. |
| `status` | string | `Pending`, `Completed`, `ParseFailed`, `SourceRuleFailed`, `MapFailed`, `DestRuleFailed`, `RenderFailed`, `EnrichFailed` or `Rejected`. |
| `summary` | string | The job-level error message, if any. Only for a job. |
| `map` | object | The map used. Has `id` and `name`. |
| `errors` | array | Errors of one produced document. Only when `externalId` names a produced document. |
| `errors[].errorId` | string | An id such as `err-001`, unique across the response. |
| `errors[].segment` | string | The EDI segment, if any. |
| `errors[].element` | string | The element, if any. |
| `errors[].loopContext` | string | The loop the error occurred in, if any. |
| `errors[].line` | integer | The line number, if any. |
| `errors[].ruleType` | string | The type of rule that failed, if any. |
| `errors[].expectedValues` | array | The values that were expected. |
| `errors[].actualValue` | string | The value that was found. |
| `errors[].errorMessage` | string | A description of the error. |
| `content` | string | The result file, base64 encoded. Only for a completed produced document. |
| `items` | array | The produced documents. Only for a job. |
| `items[].externalId` | string | The reference of the produced document. |
| `items[].status` | string | The document status. |
| `items[].fileSize` | integer | The input size in bytes. |
| `items[].errors` | array | Errors of the document, same fields as `errors[]`. |
| `items[].content` | string | The result file, base64 encoded. Only when `includeContent=true` and the document is completed. |

## Errors

| Status | When |
|---|---|
| `403` | The reference does not exist or was submitted by another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/workflows/{externalId}?includeContent=true" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/workflows/{externalId}?includeContent=true");
response.EnsureSuccessStatusCode();
var result = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/workflows/{externalId}?includeContent=true"))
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
const response = await fetch("https://{host}/api/workflows/{externalId}?includeContent=true", {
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
    "https://{host}/api/workflows/{externalId}?includeContent=true",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Execute a Standalone Map](execute-workflow.md)
- [List Standalone Maps](get-standalone-maps.md)
- [API Overview](../overview.md)
