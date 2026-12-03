---
title: "Create a Certification Program"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Certification Program

Creates a certification program for the authenticated caller, or for a user the caller manages when `userId` is given, and returns it. Returns 400 if that user already has a program with the same name.

## Endpoint

`POST /api/certification-programs`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CertificationProgramEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | No | The user the program is created for. Defaults to the caller's account. The user must be visible to the authenticated caller. |
| `name` | string | Yes | The program name. At most 200 characters. |
| `description` | string | No | A description. At most 1000 characters. |

```json
{
  "name": "Supplier onboarding",
  "description": "Steps every new supplier must complete."
}
```

## Response

`200 OK` with the new program.

```json
{
  "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
  "userId": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
  "name": "Supplier onboarding",
  "description": "Steps every new supplier must complete.",
  "certificationProgramFlows": []
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The id of the program. |
| `userId` | guid | The id of the user who owns the program. |
| `name` | string | The program name. |
| `description` | string | The program description. |
| `certificationProgramFlows` | array | Always empty for a new program. |

## Errors

| Status | When |
|---|---|
| `400` | Name is missing or longer than 200 characters, the description is longer than 1000 characters, or the user already has a program with this name. |
| `404` | The `userId` does not match a user visible to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/certification-programs" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name": "Supplier onboarding", "description": "Steps every new supplier must complete."}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/certification-programs", new { name = "Supplier onboarding", description = "Steps every new supplier must complete." });
response.EnsureSuccessStatusCode();
var program = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "name": "Supplier onboarding",
      "description": "Steps every new supplier must complete."
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs"))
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
const response = await fetch("https://{host}/api/certification-programs", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Supplier onboarding",
    description: "Steps every new supplier must complete.",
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
    "https://{host}/api/certification-programs",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "Supplier onboarding",
        "description": "Steps every new supplier must complete.",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Certification Program](get-certification-program.md)
- [Update a Certification Program](update-certification-program.md)
- [List Certification Programs](get-certification-program-list.md)
- [API Overview](../overview.md)
