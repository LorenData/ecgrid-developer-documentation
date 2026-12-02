---
title: "Create a Custom Process"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Custom Process

Creates a custom process from a source file for a document type and returns it. Non-host callers must also send a test file; the process then waits for approval and the developers are notified by email. Returns 400 if the same class name already exists for the document type.

## Endpoint

`POST /api/custom-processes`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CustomProcessEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `className` | string | Yes | The class name of the process. |
| `docTypeId` | guid | Yes | The id of the document type the process applies to. |
| `file` | string | Yes | The source file, base64 encoded. It must be at most 1 MB and of an allowed file type. |
| `testFile` | string | No | A sample input file, base64 encoded. It must be at most 1 MB and of an allowed file type. Required unless the authenticated caller is the host. |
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
  ]
}
```

## Response

`200 OK` with the new custom process.

```json
{
  "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
  "className": "AddShipToAddress",
  "enabled": false,
  "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
  "docTypeName": "Purchase Order",
  "hasClassPath": true,
  "hasExe": false,
  "isOwner": true,
  "creator": "Alex Morgan",
  "creatorLevel": "Mine",
  "recipients": [
    {
      "name": "Dev Team",
      "email": "dev@example.com"
    }
  ],
  "status": "WaitingForApprove",
  "hasTestFile": true
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The id of the custom process. |
| `className` | string | The class name of the process. |
| `enabled` | boolean | Whether the process is enabled. |
| `docTypeId` | guid | The id of the document type. |
| `docTypeName` | string | The name of the document type. |
| `hasClassPath` | boolean | Whether a source file is stored. |
| `hasExe` | boolean | Whether a compiled file is stored. |
| `isOwner` | boolean | Whether the process belongs to the caller's account. |
| `creator` | string | Display name of the creator. |
| `creatorLevel` | string | `Mine`, `Global`, `Reseller` or `Customer`. |
| `rejectReason` | string | The reason given when the process was rejected. |
| `recipients` | array | People notified about this process. |
| `recipients[].name` | string | Recipient name. |
| `recipients[].email` | string | Recipient email address. |
| `status` | string | One of `WaitingForApprove`, `Approved`, `Rejected`. |
| `hasTestFile` | boolean | Whether a test file is stored. |

## Errors

| Status | When |
|---|---|
| `400` | The class name, document type or file is missing, a file is too large or not allowed, the same class name already exists for this document type in the caller's account, or a non-host account sent no test file. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/custom-processes" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"className": "AddShipToAddress", "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", "file": "dXNpbmcgU3lzdGVtOw==", "testFile": "PE9yZGVyLz4=", "recipients": [{"name": "Dev Team", "email": "dev@example.com"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/custom-processes", new { className = "AddShipToAddress", docTypeId = "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8", file = "dXNpbmcgU3lzdGVtOw==", testFile = "PE9yZGVyLz4=", recipients = new[] { new { name = "Dev Team", email = "dev@example.com" } } });
response.EnsureSuccessStatusCode();
var process = await response.Content.ReadAsStringAsync();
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
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-processes"))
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
const response = await fetch("https://{host}/api/custom-processes", {
  method: "POST",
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
    "https://{host}/api/custom-processes",
    headers={"Authorization": "Bearer {token}"},
    json={
        "className": "AddShipToAddress",
        "docTypeId": "d4e5f6a7-b8c9-4d0e-a1b2-c3d4e5f6a7b8",
        "file": "dXNpbmcgU3lzdGVtOw==",
        "testFile": "PE9yZGVyLz4=",
        "recipients": [{"name": "Dev Team", "email": "dev@example.com"}],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update a Custom Process](update-custom-process.md)
- [Compile a Custom Process](compile-custom-process.md)
- [Get Custom Processes with Filtering and Pagination](get-custom-process-grid.md)
- [API Overview](../overview.md)
