---
title: "Get a Certification Program"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get a Certification Program

Returns one certification program visible to the authenticated caller, with its flows. Returns 404 if it is not found.

## Endpoint

`GET /api/certification-programs/{id}`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the certification program. |

## Response

`200 OK` with the program.

```json
{
  "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
  "userId": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
  "name": "Supplier onboarding",
  "description": "Steps every new supplier must complete.",
  "certificationProgramFlows": [
    {
      "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      "flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e",
      "flowName": "Send purchase orders",
      "certificationProgramId": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
      "enableCertificationProgram": true,
      "status": "NotStarted"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The id of the program. |
| `userId` | guid | The id of the user who owns the program. |
| `name` | string | The program name. |
| `description` | string | The program description. |
| `certificationProgramFlows` | array | The flows that belong to the program. |
| `certificationProgramFlows[].id` | guid | The id of the link between the program and the flow. |
| `certificationProgramFlows[].flowId` | guid | The id of the flow. |
| `certificationProgramFlows[].flowName` | string | The name of the flow. |
| `certificationProgramFlows[].certificationProgramId` | guid | The id of the program. |
| `certificationProgramFlows[].enableCertificationProgram` | boolean | Whether the flow is part of the program. |
| `certificationProgramFlows[].status` | string | One of `Enrolled`, `NotStarted`, `InProgress`, `Completed`. |

## Errors

| Status | When |
|---|---|
| `404` | The program does not exist or is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/certification-programs/{id}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/certification-programs/{id}");
response.EnsureSuccessStatusCode();
var program = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{id}"))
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
const response = await fetch("https://{host}/api/certification-programs/{id}", {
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
    "https://{host}/api/certification-programs/{id}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Update a Certification Program](update-certification-program.md)
- [List Certification Programs](get-certification-program-list.md)
- [List Flows for a Certification Program](get-certification-program-flow-list.md)
- [API Overview](../overview.md)
