---
title: "Update the Caller's Profile"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update the Caller's Profile

Updates the display name, logo, integration key and ECGrid API key of the authenticated caller. A request without `logo` removes the current logo.

## Endpoint

`PUT /api/users/current`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | None specific to this endpoint. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `displayName` | string | Yes | The display name. |
| `logo` | string | No | The logo image as a base64 string. If omitted, the existing logo is removed. |
| `integrationKey` | string | No | The integration key. Left unchanged when empty. |
| `ecGridApiKey` | string | No | The ECGrid API key. |
| `description` | string | No | A description of the user. |

```json
{
  "displayName": "Jane Doe",
  "integrationKey": "jane-key-01"
}
```

## Response

`204 No Content` when the profile is saved.

## Errors

| Status | When |
|---|---|
| `400` | `displayName` is empty or `ecGridApiKey` is not valid. |
| `404` | The user no longer exists. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/current" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"displayName": "Jane Doe", "integrationKey": "jane-key-01"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync("/api/users/current", new { displayName = "Jane Doe", integrationKey = "jane-key-01" });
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
      "displayName": "Jane Doe",
      "integrationKey": "jane-key-01"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/current"))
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
const response = await fetch("https://{host}/api/users/current", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ displayName: "Jane Doe", integrationKey: "jane-key-01" }),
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
    "https://{host}/api/users/current",
    headers={"Authorization": "Bearer {token}"},
    json={"displayName": "Jane Doe", "integrationKey": "jane-key-01"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get the Caller's Profile](get-current.md)
- [Update Contact Information](update-contact.md)
- [API Overview](../overview.md)
