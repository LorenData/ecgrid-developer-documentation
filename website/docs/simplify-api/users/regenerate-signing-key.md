---
title: "Regenerate Signing Key"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Regenerate Signing Key

Replaces the signing key of the authenticated caller's account with a new one and returns its details. Signatures made with the previous key can no longer be verified with the new public key.

## Endpoint

`POST /api/users/signing-key/regenerate`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `UserEdit` |
| Role | Customer only |

## Request Body

None.

## Response

`200 OK` with the new key details.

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

| Status | When |
|---|---|
| `404` | The caller's account has no signing key. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/users/signing-key/regenerate" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsync("/api/users/signing-key/regenerate", null);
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/signing-key/regenerate"))
    .header("Authorization", "Bearer {token}")
    .POST(HttpRequest.BodyPublishers.noBody())
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/users/signing-key/regenerate", {
  method: "POST",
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

response = requests.post(
    "https://{host}/api/users/signing-key/regenerate",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Signing Key](get-signing-key.md)
- [Download Signing Public Key](download-public-key.md)
- [Generate Signing Key](generate-signing-key.md)
- [API Overview](../overview.md)
