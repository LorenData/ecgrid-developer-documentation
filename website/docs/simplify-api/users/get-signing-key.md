---
title: "Get Signing Key"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Signing Key

Returns the key id and creation time of the authenticated caller's signing key. The private key is never returned.

## Endpoint

`GET /api/users/signing-key`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |
| Role | Customer only |

## Response

`200 OK` with the key status.

```json
{
  "hasKey": true,
  "keyId": "key-2026-10",
  "createdOn": "2026-10-01T09:30:00Z"
}
```

| Field | Type | Description |
|---|---|---|
| `hasKey` | boolean | Whether the authenticated caller's account has a signing key. |
| `keyId` | string | The key id. Missing when there is no key. |
| `createdOn` | date-time | When the key was created. Missing when there is no key. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/users/signing-key" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/users/signing-key");
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/signing-key"))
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
const response = await fetch("https://{host}/api/users/signing-key", {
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
    "https://{host}/api/users/signing-key",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Generate Signing Key](generate-signing-key.md)
- [Download Signing Public Key](download-public-key.md)
- [Regenerate Signing Key](regenerate-signing-key.md)
- [API Overview](../overview.md)
