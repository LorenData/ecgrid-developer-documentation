---
title: "Replace Certification Program Flows"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Replace Certification Program Flows

Replaces the flows of a certification program with the list sent in the body. The id in the path must match the id in the body.

## Endpoint

`PUT /api/certification-programs/{id}/flows`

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
| `flows` | array | Yes | The flows of the program. Items cannot be null. |
| `flows[].flowId` | guid | Yes | The id of a flow of the program's owner. |

```json
{
  "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
  "flows": [
    {
      "flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"
    }
  ]
}
```

## Response

`204 No Content` when the flows are saved.

## Errors

| Status | When |
|---|---|
| `400` | The `id` in the body differs from the path, or `flows` is missing or contains a null item. |
| `404` | The program does not exist or is not visible to the authenticated caller. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/certification-programs/{id}/flows" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", "flows": [{"flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync($"/api/certification-programs/{id}/flows", new { id = "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10", flows = new[] { new { flowId = "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e" } } });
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
      "flows": [
        {
          "flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/certification-programs/{id}/flows"))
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
const response = await fetch("https://{host}/api/certification-programs/{id}/flows", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
    flows: [{ flowId: "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e" }],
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
    "https://{host}/api/certification-programs/{id}/flows",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "3f6c1b52-8d0e-4a7b-9c11-5a2e7d4f9b10",
        "flows": [{"flowId": "c2b8e4a1-6d3f-4e9a-b7c5-0f1a2b3c4d5e"}],
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [List Flows for a Certification Program](get-certification-program-flow-list.md)
- [Remove a Flow from a Certification Program](delete-certification-program-flow.md)
- [API Overview](../overview.md)
