---
title: "Test a Custom Process"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Test a Custom Process

Runs the compiled custom process on the file sent in the body and returns the transformed file. With `isReview=true`, an uncompiled process is compiled on the fly and the stored test file is used when no file is sent. A host can test processes of any account.

## Endpoint

`POST /api/custom-processes/{id}/test`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CustomProcessEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the custom process. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `isReview` | boolean | Yes | Set to `true` to review a process that has not been compiled yet. Set to `false` to test the compiled process on the authenticated caller's own file. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the custom process. The `id` in the path is not used; send the id in the body too. |
| `file` | string | No | The input file, base64 encoded. It must be at most 1 MB and of an allowed file type. Required when `isReview` is `false`. |

```json
{
  "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
  "file": "PE9yZGVyLz4="
}
```

## Response

`200 OK` with the transformed file as the response body.

## Errors

| Status | When |
|---|---|
| `400` | The id is empty, the file is missing, too large or not allowed, the code does not compile, or the result of the process is empty. |
| `404` | The process does not exist or is not visible to the caller, has no source file, or has not been compiled yet (when `isReview` is `false`). |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/custom-processes/{id}/test?isReview=false" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b", "file": "PE9yZGVyLz4="}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/custom-processes/{id}/test?isReview=false", new { id = "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b", file = "PE9yZGVyLz4=" });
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-processes/{id}/test?isReview=false"))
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
const response = await fetch("https://{host}/api/custom-processes/{id}/test?isReview=false", {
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
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/custom-processes/{id}/test?isReview=false",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "b7e1a9c4-3d52-4f68-8a0b-9c1d2e3f4a5b",
        "file": "PE9yZGVyLz4=",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Compile a Custom Process](compile-custom-process.md)
- [Toggle a Custom Process](toggle-custom-process.md)
- [API Overview](../overview.md)
