---
title: "Send an Email to Vendors"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Send an Email to Vendors

Sends an email with the given subject and body to the listed vendor addresses, with optional CC recipients.

## Endpoint

`POST /api/certification-programs/send-email`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CertificationProgramEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `subject` | string | Yes | The email subject. |
| `body` | string | Yes | The email body. |
| `vendorEmails` | array | No | Recipient addresses. Each must be a valid email address. |
| `ccEmails` | array | No | Copy recipients. Each must be a valid email address. |

```json
{
  "subject": "Action needed: complete your onboarding",
  "body": "Please complete the remaining steps this week.",
  "vendorEmails": [
    "dana.lee@example.com"
  ],
  "ccEmails": [
    "partners@example.com"
  ]
}
```

## Response

`200 OK` with an empty body once the email is sent.

## Errors

| Status | When |
|---|---|
| `400` | Subject or body is empty, or an email address is not valid. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/certification-programs/send-email" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"subject": "Action needed: complete your onboarding", "body": "Please complete the remaining steps this week.", "vendorEmails": ["dana.lee@example.com"], "ccEmails": ["partners@example.com"]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/certification-programs/send-email", new { subject = "Action needed: complete your onboarding", body = "Please complete the remaining steps this week.", vendorEmails = new[] { "dana.lee@example.com" }, ccEmails = new[] { "partners@example.com" } });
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
      "subject": "Action needed: complete your onboarding",
      "body": "Please complete the remaining steps this week.",
      "vendorEmails": [
        "dana.lee@example.com"
      ],
      "ccEmails": [
        "partners@example.com"
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/send-email"))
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
const response = await fetch("https://{host}/api/certification-programs/send-email", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    subject: "Action needed: complete your onboarding",
    body: "Please complete the remaining steps this week.",
    vendorEmails: ["dana.lee@example.com"],
    ccEmails: ["partners@example.com"],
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
    "https://{host}/api/certification-programs/send-email",
    headers={"Authorization": "Bearer {token}"},
    json={
        "subject": "Action needed: complete your onboarding",
        "body": "Please complete the remaining steps this week.",
        "vendorEmails": ["dana.lee@example.com"],
        "ccEmails": ["partners@example.com"],
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Certification Program Vendors](get-certification-program-vendor-list.md)
- [API Overview](../overview.md)
