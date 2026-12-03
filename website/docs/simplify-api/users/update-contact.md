---
title: "Update Contact Information"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Contact Information

Replaces the company and contact details of the authenticated caller.

## Endpoint

`PUT /api/users/{id}/contact`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `UserEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | Not used. Pass the id of the authenticated caller. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `companyName` | string | Yes | Maximum 200 characters. |
| `companyAddress` | string | Yes | Maximum 500 characters. |
| `contactName` | string | Yes | Maximum 50 characters. |
| `contactEmail` | string | Yes | Maximum 50 characters. |
| `ecGridAccessCodeId` | guid | No | The ECGrid access code. |

```json
{
  "companyName": "Example Corp",
  "companyAddress": "1 Main St, Springfield",
  "contactName": "Jane Doe",
  "contactEmail": "jane@example.com"
}
```

## Response

`204 No Content` when the details are saved.

## Errors

| Status | When |
|---|---|
| `400` | A required field is empty or longer than its maximum. |
| `404` | The user no longer exists. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/{id}/contact" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"companyName": "Example Corp", "companyAddress": "1 Main St, Springfield", "contactName": "Jane Doe", "contactEmail": "jane@example.com"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/users/{id}/contact", new { companyName = "Example Corp", companyAddress = "1 Main St, Springfield", contactName = "Jane Doe", contactEmail = "jane@example.com" });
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
      "companyName": "Example Corp",
      "companyAddress": "1 Main St, Springfield",
      "contactName": "Jane Doe",
      "contactEmail": "jane@example.com"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/{id}/contact"))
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
const response = await fetch("https://{host}/api/users/{id}/contact", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    companyName: "Example Corp",
    companyAddress: "1 Main St, Springfield",
    contactName: "Jane Doe",
    contactEmail: "jane@example.com",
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
    "https://{host}/api/users/{id}/contact",
    headers={"Authorization": "Bearer {token}"},
    json={
        "companyName": "Example Corp",
        "companyAddress": "1 Main St, Springfield",
        "contactName": "Jane Doe",
        "contactEmail": "jane@example.com",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get the Caller's Profile](get-current.md)
- [Update the Caller's Profile](update-current.md)
- [API Overview](../overview.md)
