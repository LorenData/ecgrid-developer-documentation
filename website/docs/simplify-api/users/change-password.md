---
title: "Change Password"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Change Password

Changes the password of the authenticated caller. The new password must not contain the caller's username or match any of the last 10 passwords, and the password can be changed only once per day.

## Endpoint

`PUT /api/users/change-password`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | None specific to this endpoint. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `currentPassword` | string | Yes | The current password. Not needed when the account has no password yet. |
| `password` | string | Yes | Between 12 and 64 characters, with at least three of: upper case letter, lower case letter, digit, special character. Must not contain the email or user name. |
| `confirmPassword` | string | Yes | Must equal `password`. |

```json
{
  "currentPassword": "Old-Passw0rd!",
  "password": "Str0ng-Passw0rd!",
  "confirmPassword": "Str0ng-Passw0rd!"
}
```

## Response

`204 No Content` when the password is changed.

## Errors

| Status | When |
|---|---|
| `400` | The password breaks the rules above, contains the user name or email, or matches one of the last 10 passwords. |
| `400` | The password was already changed less than one day ago. |
| `401` | The user name of the caller is missing or matches no user. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/change-password" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"currentPassword": "Old-Passw0rd!", "password": "Str0ng-Passw0rd!", "confirmPassword": "Str0ng-Passw0rd!"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync("/api/users/change-password", new { currentPassword = "Old-Passw0rd!", password = "Str0ng-Passw0rd!", confirmPassword = "Str0ng-Passw0rd!" });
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
      "currentPassword": "Old-Passw0rd!",
      "password": "Str0ng-Passw0rd!",
      "confirmPassword": "Str0ng-Passw0rd!"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/change-password"))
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
const response = await fetch("https://{host}/api/users/change-password", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    currentPassword: "Old-Passw0rd!",
    password: "Str0ng-Passw0rd!",
    confirmPassword: "Str0ng-Passw0rd!",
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
    "https://{host}/api/users/change-password",
    headers={"Authorization": "Bearer {token}"},
    json={
        "currentPassword": "Old-Passw0rd!",
        "password": "Str0ng-Passw0rd!",
        "confirmPassword": "Str0ng-Passw0rd!",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Set User Password](update-password.md)
- [Get the Caller's Profile](get-current.md)
- [API Overview](../overview.md)
