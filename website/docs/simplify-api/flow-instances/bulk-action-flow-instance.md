---
title: "Execute Bulk Action on Flow Runs"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Execute Bulk Action on Flow Runs

Applies one action to several flow runs or documents at once: reprocess, delete or mark failure resolved, as set by `actionType`, which must match the body. Reprocessing runs in the background and skips items that cannot be reprocessed. Only flow runs owned by the caller are changed; others are ignored.

## Endpoint

`POST /api/flow-instances/bulk-action/{actionType}`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowInstanceEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `actionType` | string | Yes | The action: `Reprocess`, `Delete` or `FailureResolved`. Must equal `bulkActionType` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `bulkActionType` | string | Yes | `Reprocess`, `Delete` or `FailureResolved`. Must equal the `actionType` in the path. |
| `documents` | array | Yes | The items to act on. Must not be empty. |
| `documents[].flowInstanceId` | guid | Yes | The flow run. |
| `documents[].documentId` | guid | For `Reprocess` | The document to reprocess. Entries with an empty id are ignored for `Reprocess`. Not used by the other actions. |

```json
{
  "bulkActionType": "Reprocess",
  "documents": [
    {
      "flowInstanceId": "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
      "documentId": "3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c"
    }
  ]
}
```

## Response

`204 No Content` when the action has been applied. Only flow runs that belong to the authenticated caller's account are changed. For `Reprocess`, a document that fails to reprocess is skipped and the call still succeeds. For `FailureResolved`, flow runs that already have that status are left unchanged.

## Errors

| Status | When |
|---|---|
| `400` | `actionType` in the path differs from `bulkActionType` in the body, `bulkActionType` is not a valid value, or `documents` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/bulk-action/Reprocess" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"bulkActionType":"Reprocess","documents":[{"flowInstanceId":"8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d","documentId":"3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flow-instances/bulk-action/Reprocess", new
{
    bulkActionType = "Reprocess",
    documents = new[] { new { flowInstanceId, documentId } }
});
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
      "bulkActionType": "Reprocess",
      "documents": [
        {
          "flowInstanceId": "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
          "documentId": "3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c"
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/bulk-action/Reprocess"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/flow-instances/bulk-action/Reprocess", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    bulkActionType: "Reprocess",
    documents: [
      {
        flowInstanceId: "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
        documentId: "3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c",
      },
    ],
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

response = requests.post(
    "https://{host}/api/flow-instances/bulk-action/Reprocess",
    headers={"Authorization": "Bearer {token}"},
    json={
        "bulkActionType": "Reprocess",
        "documents": [
            {
                "flowInstanceId": "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
                "documentId": "3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c",
            },
        ],
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Reprocess a Flow Run Document](rerun-flow-instance.md)
- [Delete a Flow Run](delete-flow-instance.md)
- [Mark a Flow Run as Failure Resolved](failure-resolver.md)
- [API Overview](../overview.md)
