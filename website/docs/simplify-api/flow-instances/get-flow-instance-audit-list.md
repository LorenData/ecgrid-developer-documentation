---
title: "List Flow Run Audit Events"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Flow Run Audit Events

Returns all audit events of a flow run and its documents visible to the authenticated caller, newest first, in a single response. Pass `documentId` to return only the events of that document. Returns 404 if the flow run is not visible to the caller.

## Endpoint

`GET /api/flow-instances/{flowInstanceId}/audits`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `DocumentRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `flowInstanceId` | guid | Yes | The id of the flow run. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `documentId` | guid | No | Return only the events of this document. Events of the flow run itself are left out. |

## Response

`200 OK` with an array of audit events, newest first.

```json
[
  {
    "entityId": "3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c",
    "entityName": "Document",
    "operation": "Reprocess",
    "createdOn": "2026-10-05T09:30:00Z",
    "byUserId": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
    "userName": "Jane Doe",
    "metadataJson": "{}"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].entityId` | guid | The flow run or document the event is about. |
| `[].entityName` | string | `FlowInstance` or `Document`. |
| `[].operation` | string | What happened. |
| `[].createdOn` | date-time | When it happened. |
| `[].byUserId` | guid | The user who did it. |
| `[].userName` | string | The display name of that user. |
| `[].metadataJson` | string | Extra details, as JSON text. |

## Errors

| Status | When |
|---|---|
| `404` | The flow run does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/flow-instances/{flowInstanceId}/audits" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/flow-instances/{flowInstanceId}/audits");
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/{flowInstanceId}/audits"))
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
const response = await fetch("https://{host}/api/flow-instances/{flowInstanceId}/audits", {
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
    "https://{host}/api/flow-instances/{flowInstanceId}/audits",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Flow Runs with Filtering and Pagination](get-flow-instance-data-grid.md)
- [API Overview](../overview.md)
