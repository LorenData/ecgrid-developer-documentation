---
title: "Download a Custom Process File"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download a Custom Process File

Returns the content of the source file, test file or compiled file of a custom process as text, chosen by `fileType`. Returns 404 if the process or file is not found.

## Endpoint

`GET /api/custom-processes/{id}/download`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CustomProcessRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the custom process. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `fileType` | string | No | Which file to return: `Class` (the source file, default), `Exe` (the compiled file) or `TestFile`. |

## Response

`200 OK` with the file content as text.

## Errors

| Status | When |
|---|---|
| `400` | `id` is not a valid GUID, `fileType` is not a valid value, or the file cannot be read. |
| `404` | The process does not exist or has no source file. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-processes/{id}/download?fileType=Class" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-processes/{id}/download?fileType=Class");
response.EnsureSuccessStatusCode();
var content = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-processes/{id}/download?fileType=Class"))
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
const response = await fetch("https://{host}/api/custom-processes/{id}/download?fileType=Class", {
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
    "https://{host}/api/custom-processes/{id}/download?fileType=Class",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Custom Processes with Filtering and Pagination](get-custom-process-grid.md)
- [Compile a Custom Process](compile-custom-process.md)
- [API Overview](../overview.md)
