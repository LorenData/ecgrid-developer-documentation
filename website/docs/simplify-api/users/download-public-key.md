---
title: "Download Signing Public Key"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Download Signing Public Key

Downloads the public key of the authenticated caller's signing key as a file, in PEM format by default or Base64 encoded. Returns 404 if no signing key exists.

## Endpoint

`GET /api/users/signing-key/public-key`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |
| Role | Customer only |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `format` | string | No | `Pem` (default) or `Base64`. |

## Response

`200 OK`. The body is the file. With `Pem` it is `public-key.pem` (`application/x-pem-file`). With `Base64` it is `public-key.pem.b64`, the PEM text Base64 encoded, as plain text.

## Errors

| Status | When |
|---|---|
| `404` | The authenticated caller's account has no signing key. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/users/signing-key/public-key?format=Pem" \
  -H "Authorization: Bearer {token}" \
  -o public-key.pem
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/users/signing-key/public-key?format=Pem");
response.EnsureSuccessStatusCode();
await File.WriteAllBytesAsync("public-key.pem", await response.Content.ReadAsByteArrayAsync());
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/signing-key/public-key?format=Pem"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("public-key.pem")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/users/signing-key/public-key?format=Pem", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("public-key.pem", Buffer.from(await response.arrayBuffer()));
```

### Python

```python
import requests

response = requests.get(
    "https://{host}/api/users/signing-key/public-key?format=Pem",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("public-key.pem", "wb") as f:
    f.write(response.content)
```

## See Also

- [Get Signing Key](get-signing-key.md)
- [Generate Signing Key](generate-signing-key.md)
- [API Overview](../overview.md)
