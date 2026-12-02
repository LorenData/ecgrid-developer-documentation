---
title: "List Flows for a Certification Program"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Flows for a Certification Program

Returns all enabled, active flows of the certification program's owner in a single response, each marked with whether it belongs to this program. Returns an empty list if the program is not visible to the caller.

## Endpoint

`GET /api/certification-programs/{certificationProgramId}/flows/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `PartnerRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `certificationProgramId` | guid | Yes | The id of the certification program. |

## Response

`200 OK` with an array of flows.

```json
[
  {
    "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    "flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e",
    "flowName": "Send purchase orders",
    "certificationProgramId": "00000000-0000-0000-0000-000000000000",
    "enableCertificationProgram": true,
    "status": "Enrolled"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the flow. |
| `[].flowId` | guid | The id of the flow. |
| `[].flowName` | string | The name of the flow. |
| `[].certificationProgramId` | guid | Not filled in by this endpoint; an empty id. |
| `[].enableCertificationProgram` | boolean | Whether the flow is part of this program. |
| `[].status` | string | Not meaningful here; always `Enrolled`. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/certification-programs/{certificationProgramId}/flows/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/certification-programs/{certificationProgramId}/flows/list");
response.EnsureSuccessStatusCode();
var flows = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{certificationProgramId}/flows/list"))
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
const response = await fetch("https://{host}/api/certification-programs/{certificationProgramId}/flows/list", {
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
    "https://{host}/api/certification-programs/{certificationProgramId}/flows/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Replace Certification Program Flows](update-certification-program-flows.md)
- [Remove a Flow from a Certification Program](delete-certification-program-flow.md)
- [API Overview](../overview.md)
