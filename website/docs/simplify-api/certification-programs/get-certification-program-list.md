---
title: "List Certification Programs"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Certification Programs

Returns all certification programs visible to the authenticated caller, each with its flows, in a single response. Pass `userId` to return only the programs of a user the caller manages; returns 404 if the caller does not manage that user.

## Endpoint

`GET /api/certification-programs/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CertificationProgramRead` |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `userId` | guid | No | Return only the programs of this user. The user must be visible to the authenticated caller. |

## Response

`200 OK` with an array of programs.

```json
[
  {
    "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
    "userId": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
    "name": "Supplier onboarding",
    "description": "Steps every new supplier must complete.",
    "certificationProgramFlows": []
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the program. |
| `[].userId` | guid | The id of the user who owns the program. |
| `[].name` | string | The program name. |
| `[].description` | string | The program description. |
| `[].certificationProgramFlows` | array | Always empty in this list. Use [Get a Certification Program](get-certification-program.md) for the flows. |

## Errors

| Status | When |
|---|---|
| `404` | The `userId` does not match a user visible to the caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/certification-programs/list?userId={userId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/certification-programs/list?userId={userId}");
response.EnsureSuccessStatusCode();
var programs = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/list?userId={userId}"))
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
const response = await fetch("https://{host}/api/certification-programs/list?userId={userId}", {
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
    "https://{host}/api/certification-programs/list?userId={userId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Certification Program](get-certification-program.md)
- [Create a Certification Program](create-certification-program.md)
- [API Overview](../overview.md)
