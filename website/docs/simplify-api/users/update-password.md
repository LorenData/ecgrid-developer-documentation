---
title: "Set User Password"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Set User Password

Sets a new password for a user the authenticated caller manages and requires the user to choose a new one at the next sign-in. Returns 400 if the target is the caller's own account; use the change-password endpoint for that.

## Endpoint

`PUT /api/users/{id}/update-password`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the user. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the user. Must equal the id in the path. |
| `password` | string | Yes | Between 12 and 64 characters, with at least three of: upper case letter, lower case letter, digit, special character. Must not contain the email or user name. |
| `confirmPassword` | string | Yes | Must equal `password`. |

```json
{
  "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "password": "Temp-Passw0rd!",
  "confirmPassword": "Temp-Passw0rd!"
}
```

## Response

`204 No Content` when the password is set.

## Errors

| Status | When |
|---|---|
| `400` | The ids differ, the id is the authenticated caller's own, the password breaks the rules, contains the user name or email, or matches one of the user's last 10 passwords. |
| `403` | The user is not one the caller may manage. |
| `404` | The user does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/{id}/update-password" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", "password": "Temp-Passw0rd!", "confirmPassword": "Temp-Passw0rd!"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/users/{id}/update-password", new { id = "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a", password = "Temp-Passw0rd!", confirmPassword = "Temp-Passw0rd!" });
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
      "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
      "password": "Temp-Passw0rd!",
      "confirmPassword": "Temp-Passw0rd!"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{id}/update-password"))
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
const response = await fetch("https://{host}/api/users/{id}/update-password", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    password: "Temp-Passw0rd!",
    confirmPassword: "Temp-Passw0rd!",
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
    "https://{host}/api/users/{id}/update-password",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
        "password": "Temp-Passw0rd!",
        "confirmPassword": "Temp-Passw0rd!",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Change Password](change-password.md)
- [Get User](get-user.md)
- [API Overview](../overview.md)
