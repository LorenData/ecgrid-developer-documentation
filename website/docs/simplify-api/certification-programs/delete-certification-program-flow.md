---
title: "Remove a Flow from a Certification Program"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Remove a Flow from a Certification Program

Removes one flow from a certification program. The flow itself is not deleted. Returns 404 if the flow is not part of the program.

## Endpoint

`DELETE /api/certification-programs/{certificationProgramId}/flows/{flowId}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `CertificationProgramEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | Yes | The id of the certification program. |
| `flowId` | guid | Yes | The id of the flow to remove. |

## Request Body

None.

## Response

`204 No Content` when the flow is removed.

## Errors

| Status | When |
|---|---|
| `404` | The flow is not part of the program, or the program is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X DELETE "https://{host}/api/certification-programs/{certificationProgramId}/flows/{flowId}" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.DeleteAsync($"/api/certification-programs/{certificationProgramId}/flows/{flowId}");
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{certificationProgramId}/flows/{flowId}"))
    .header("Authorization", "Bearer {token}")
    .DELETE()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/certification-programs/{certificationProgramId}/flows/{flowId}", {
  method: "DELETE",
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.delete(
    "https://{host}/api/certification-programs/{certificationProgramId}/flows/{flowId}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Replace Certification Program Flows](update-certification-program-flows.md)
- [List Flows for a Certification Program](get-certification-program-flow-list.md)
- [API Overview](../overview.md)
