---
title: "Update a Certification Program"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update a Certification Program

Updates the name and description of a certification program visible to the authenticated caller. The id in the path must match the id in the body.

## Endpoint

`PUT /api/certification-programs/{id}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CertificationProgramEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the certification program. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | Must equal the id in the path. |
| `name` | string | Yes | The program name. At most 200 characters. |
| `description` | string | No | A description. At most 1000 characters. |

```json
{
  "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
  "name": "Supplier onboarding",
  "description": "Steps every new supplier must complete."
}
```

## Response

`204 No Content` when the program is updated.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the body differs from the path, the name is empty or longer than 200 characters, or the description is longer than 1000 characters. |
| `404` | The program does not exist or is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/certification-programs/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", "name": "Supplier onboarding", "description": "Steps every new supplier must complete."}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/certification-programs/{id}", new { id = "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", name = "Supplier onboarding", description = "Steps every new supplier must complete." });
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
      "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
      "name": "Supplier onboarding",
      "description": "Steps every new supplier must complete."
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{id}"))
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
const response = await fetch("https://{host}/api/certification-programs/{id}", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
    name: "Supplier onboarding",
    description: "Steps every new supplier must complete.",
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
    "https://{host}/api/certification-programs/{id}",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
        "name": "Supplier onboarding",
        "description": "Steps every new supplier must complete.",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get a Certification Program](get-certification-program.md)
- [Replace Certification Program Flows](update-certification-program-flows.md)
- [API Overview](../overview.md)
