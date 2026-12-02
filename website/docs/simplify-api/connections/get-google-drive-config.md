---
title: "Get Google Drive Connection Setup Data"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get Google Drive Connection Setup Data

Exchanges the Google authorization `code` for access and refresh tokens and returns them with the user's email and the list of Google Drive folders, sorted by path. Use it while setting up a Google Drive connection; nothing is saved. Returns an empty result if `code` is blank.

## Endpoint

`GET /api/connections/google-drive-config`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `ConnectionRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `code` | string | Yes | The authorization code returned by Google after sign-in. |

## Response

`200 OK` with the tokens, email and folders.

```json
{
  "folders": [
    {
      "id": "1AbCdEfGhIjK",
      "name": "Orders",
      "filePath": "/Orders",
      "parents": [
        "0AaBbCcDdEe"
      ]
    }
  ],
  "accessToken": "{access-token}",
  "refreshToken": "{refresh-token}",
  "email": "user@example.com"
}
```

| Field | Type | Description |
|---|---|---|
| `folders` | array | The folders in the user's Google Drive, sorted by `filePath`. |
| `folders[].id` | string | The folder id. |
| `folders[].name` | string | The folder name. |
| `folders[].filePath` | string | The full folder path. |
| `folders[].parents` | array | The ids of the parent folders. |
| `accessToken` | string | The OAuth access token. |
| `refreshToken` | string | The OAuth refresh token. |
| `email` | string | The email address of the Google account. |

## Errors

| Status | When |
|---|---|
| `400` | The provider rejects the `code`, so the tokens, the folders or the email cannot be read. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/connections/google-drive-config?code={code}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/connections/google-drive-config?code={code}");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/google-drive-config?code={code}"))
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
const response = await fetch("https://{host}/api/connections/google-drive-config?code={code}", {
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
    "https://{host}/api/connections/google-drive-config?code={code}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Connection](add-connection.md)
- [Get a Connection Authorization URL](get-auth-url.md)
- [API Overview](../overview.md)
