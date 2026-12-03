---
title: "Update an Email Template"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update an Email Template

Updates the subject and content of a certification program email template owned by the authenticated caller's account. Pass `createdBy` to update a template owned by a user the caller manages. The template is matched by both id and type, and the template type cannot be changed.

## Endpoint

`PUT /api/email-templates/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `EmailTemplateEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the template. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | Must equal the id in the path. |
| `createdBy` | guid | No | The owner of the template when it belongs to another user the caller manages. Defaults to the caller. |
| `subject` | string | Yes | The email subject. |
| `content` | string | Yes | The email body as HTML. |
| `type` | string | Yes | The type of the existing template. One of `CertificationProgramWelcome`, `CertificationProgramCompleted`, `CertificationProgramSingleDocCompleted`, `CertificationProgramSingleDocFailed`, `ScheduleCertificationProgramVendorDailyReport`, `ScheduleCertificationProgramDailyReport`. |

```json
{
  "id": "e9f8a7b6-c5d4-4e3f-a2b1-c0d9e8f7a6b5",
  "subject": "Welcome to the program",
  "content": "<p>Hello, welcome aboard.</p>",
  "type": "CertificationProgramWelcome"
}
```

## Response

`204 No Content` when the template is updated.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the body differs from the path, the subject or content is empty, or the type is not one of the supported types. |
| `404` | No template with this id, type and owner exists, or the `createdBy` does not match a user visible to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/email-templates/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "e9f8a7b6-c5d4-4e3f-a2b1-c0d9e8f7a6b5", "subject": "Welcome to the program", "content": "<p>Hello, welcome aboard.</p>", "type": "CertificationProgramWelcome"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/email-templates/{id}", new { id = "e9f8a7b6-c5d4-4e3f-a2b1-c0d9e8f7a6b5", subject = "Welcome to the program", content = "<p>Hello, welcome aboard.</p>", type = "CertificationProgramWelcome" });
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
      "id": "e9f8a7b6-c5d4-4e3f-a2b1-c0d9e8f7a6b5",
      "subject": "Welcome to the program",
      "content": "<p>Hello, welcome aboard.</p>",
      "type": "CertificationProgramWelcome"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-templates/{id}"))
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
const response = await fetch("https://{host}/api/email-templates/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "e9f8a7b6-c5d4-4e3f-a2b1-c0d9e8f7a6b5",
    subject: "Welcome to the program",
    content: "<p>Hello, welcome aboard.</p>",
    type: "CertificationProgramWelcome",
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
    "https://{host}/api/email-templates/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "e9f8a7b6-c5d4-4e3f-a2b1-c0d9e8f7a6b5",
        "subject": "Welcome to the program",
        "content": "<p>Hello, welcome aboard.</p>",
        "type": "CertificationProgramWelcome",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Email Template Content](get-email-template-content.md)
- [List Email Templates](get-email-template-list.md)
- [Create an Email Template](create-email-template.md)
- [API Overview](../overview.md)
