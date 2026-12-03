---
title: "List Email Templates"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Email Templates

Returns all certification program email templates visible to the authenticated caller in a single response, without their content; the caller's own templates come first. Pass `userId` to list the templates visible to a user the caller manages instead.

## Endpoint

`GET /api/email-templates/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `EmailTemplateRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | No | List the templates available to this user. The user must be visible to the caller. |

## Response

`200 OK` with an array of templates.

```json
[
  {
    "id": "e9f8a7b6-c5d4-4e3f-a2b1-c0d9e8f7a6b5",
    "createdBy": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
    "type": "CertificationProgramWelcome",
    "subject": "Welcome to the program",
    "isOwner": true
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the template. |
| `[].createdBy` | guid | The id of the user who owns the template. |
| `[].type` | string | The template type. |
| `[].subject` | string | The email subject. |
| `[].isOwner` | boolean | Whether the template belongs to the caller's account. |

## Errors

| Status | When |
|---|---|
| `404` | The `userId` does not match a user visible to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/email-templates/list?userId={userId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/email-templates/list?userId={userId}");
response.EnsureSuccessStatusCode();
var templates = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-templates/list?userId={userId}"))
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
const response = await fetch("https://{host}/api/email-templates/list?userId={userId}", {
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
    "https://{host}/api/email-templates/list?userId={userId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Email Template Content](get-email-template-content.md)
- [Create an Email Template](create-email-template.md)
- [API Overview](../overview.md)
