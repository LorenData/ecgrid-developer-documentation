---
title: "Create an Email Template"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create an Email Template

Creates a certification program email template for the authenticated caller's account and returns it. Pass `createdBy` to create it for a user the caller manages instead. Each user can have only one template per type.

## Endpoint

`POST /api/email-templates`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `EmailTemplateEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `createdBy` | guid | No | The user the template is created for. Defaults to the caller. The user must be visible to the caller. |
| `subject` | string | Yes | The email subject. |
| `content` | string | Yes | The email body as HTML. |
| `type` | string | Yes | The template type. One of `CertificationProgramWelcome`, `CertificationProgramCompleted`, `CertificationProgramSingleDocCompleted`, `CertificationProgramSingleDocFailed`, `ScheduleCertificationProgramVendorDailyReport`, `ScheduleCertificationProgramDailyReport`. |

```json
{
  "subject": "Welcome to the program",
  "content": "<p>Hello, welcome aboard.</p>",
  "type": "CertificationProgramWelcome"
}
```

## Response

`200 OK` with the new template. The content is not included.

```json
{
  "id": "e9f8a7b6-c5d4-4e3f-a2b1-c0d9e8f7a6b5",
  "createdBy": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
  "type": "CertificationProgramWelcome",
  "subject": "Welcome to the program",
  "isOwner": true
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The id of the template. |
| `createdBy` | guid | The id of the user who owns the template. |
| `type` | string | The template type. |
| `subject` | string | The email subject. |
| `isOwner` | boolean | Whether the template belongs to the caller's account. |

## Errors

| Status | When |
|---|---|
| `400` | The subject or content is empty, the type is not one of the supported types, or the user already has a template of this type. |
| `404` | The `createdBy` does not match a user visible to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/email-templates" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"subject": "Welcome to the program", "content": "<p>Hello, welcome aboard.</p>", "type": "CertificationProgramWelcome"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/email-templates", new { subject = "Welcome to the program", content = "<p>Hello, welcome aboard.</p>", type = "CertificationProgramWelcome" });
response.EnsureSuccessStatusCode();
var template = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "subject": "Welcome to the program",
      "content": "<p>Hello, welcome aboard.</p>",
      "type": "CertificationProgramWelcome"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-templates"))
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
const response = await fetch("https://{host}/api/email-templates", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    subject: "Welcome to the program",
    content: "<p>Hello, welcome aboard.</p>",
    type: "CertificationProgramWelcome",
  }),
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
    "https://{host}/api/email-templates",
    headers={"Authorization": "Bearer {token}"},
    json={
        "subject": "Welcome to the program",
        "content": "<p>Hello, welcome aboard.</p>",
        "type": "CertificationProgramWelcome",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Email Templates](get-email-template-list.md)
- [Create an Email Template](create-email-template.md)
- [Get Email Template Content](get-email-template-content.md)
- [API Overview](../overview.md)
