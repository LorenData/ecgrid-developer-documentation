---
title: "Compile a Custom Process"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Compile a Custom Process

Compiles the source file of a custom process owned by the authenticated caller's account, runs it once on the file sent in the body, and saves the compiled result. Returns 400 if the code does not compile or the test run produces an empty result.

## Endpoint

`POST /api/custom-processes/{id}/compile`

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
| `id` | guid | Yes | The id of the custom process. The `id` in the path is not used; send the id in the body too. |
| `file` | string | Yes | A sample input file to run the process on, base64 encoded. It must be at most 1 MB and of an allowed file type. |

```json
{
  "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
  "file": "PE9yZGVyLz4="
}
```

## Response

`204 No Content` when the process compiled and ran successfully.

## Errors

| Status | When |
|---|---|
| `400` | The id is empty, the file is missing, too large or not allowed, the code does not compile (the message lists the compiler errors), or the result of the process is empty. |
| `404` | The process does not exist or does not belong to the caller's account, or it has no source file. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/custom-processes/{id}/compile" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b", "file": "PE9yZGVyLz4="}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/custom-processes/{id}/compile", new { id = "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b", file = "PE9yZGVyLz4=" });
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
      "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
      "file": "PE9yZGVyLz4="
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-processes/{id}/compile"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/custom-processes/{id}/compile", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ id: "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b", file: "PE9yZGVyLz4=" }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/custom-processes/{id}/compile",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
        "file": "PE9yZGVyLz4=",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Test a Custom Process](test-custom-process.md)
- [Toggle a Custom Process](toggle-custom-process.md)
- [Update a Custom Process](update-custom-process.md)
- [API Overview](../overview.md)
