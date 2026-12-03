---
title: "Update a Custom Process"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Custom Process

Updates the class name, document type, source file, test file and recipients of a custom process owned by the authenticated caller's account. Changing the source file, class name or document type clears the compiled result and disables the process; non-host callers must then wait for approval again and the developers are notified.

## Endpoint

`PUT /api/custom-processes/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CustomProcessEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the custom process. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | Must equal the id in the path. |
| `className` | string | Yes | The class name of the process. |
| `docTypeId` | guid | Yes | The id of the document type. |
| `file` | string | No | A new source file, base64 encoded. It must be at most 1 MB and of an allowed file type. Leave out to keep the current file. |
| `testFile` | string | No | A new sample input file, base64 encoded. It must be at most 1 MB and of an allowed file type. Leave out to keep the current file. |
| `recipients` | array | No | People notified about this process. |
| `recipients[].name` | string | No | Recipient name. |
| `recipients[].email` | string | No | Recipient email address. |

```json
{
  "className": "AddShipToAddress",
  "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
  "file": "dXNpbmcgU3lzdGVtOw==",
  "testFile": "PE9yZGVyLz4=",
  "recipients": [
    {
      "name": "Dev Team",
      "email": "dev@example.com"
    }
  ],
  "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b"
}
```

## Response

`204 No Content` when the process is updated.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the body differs from the path, the class name or document type is missing, or a file is too large or not allowed. |
| `404` | The custom process does not exist or does not belong to the caller's account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/custom-processes/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"className": "AddShipToAddress", "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", "file": "dXNpbmcgU3lzdGVtOw==", "testFile": "PE9yZGVyLz4=", "recipients": [{"name": "Dev Team", "email": "dev@example.com"}], "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/custom-processes/{id}", new { className = "AddShipToAddress", docTypeId = "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", file = "dXNpbmcgU3lzdGVtOw==", testFile = "PE9yZGVyLz4=", recipients = new[] { new { name = "Dev Team", email = "dev@example.com" } }, id = "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b" });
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
      "className": "AddShipToAddress",
      "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
      "file": "dXNpbmcgU3lzdGVtOw==",
      "testFile": "PE9yZGVyLz4=",
      "recipients": [
        {
          "name": "Dev Team",
          "email": "dev@example.com"
        }
      ],
      "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-processes/{id}"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/custom-processes/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    className: "AddShipToAddress",
    docTypeId: "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
    file: "dXNpbmcgU3lzdGVtOw==",
    testFile: "PE9yZGVyLz4=",
    recipients: [{ name: "Dev Team", email: "dev@example.com" }],
    id: "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/custom-processes/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "className": "AddShipToAddress",
        "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
        "file": "dXNpbmcgU3lzdGVtOw==",
        "testFile": "PE9yZGVyLz4=",
        "recipients": [{"name": "Dev Team", "email": "dev@example.com"}],
        "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Compile a Custom Process](compile-custom-process.md)
- [Toggle a Custom Process](toggle-custom-process.md)
- [Get Custom Processes with Filtering and Pagination](get-custom-process-grid.md)
- [API Overview](../overview.md)
