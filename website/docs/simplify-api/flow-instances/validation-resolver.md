---
title: "Resolve Document Validation Errors"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Resolve Document Validation Errors

Applies corrected values to a failed document of a flow run owned by the authenticated caller, then validates it again. If it passes, the rest of the flow runs in the background. Returns 400 with the remaining validation errors if the document is still invalid, or if it cannot be resolved (pending, accepted or trigger document).

## Endpoint

`POST /api/flow-instances/{id}/validation-resolver`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowInstanceEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the document. Must equal `id` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The document id, the same value as in the path. |
| `validationNodes` | array | Yes | The corrections to apply. |
| `validationNodes[].errorXPath` | string | Yes | The XPath of the element or attribute to correct. |
| `validationNodes[].correctValue` | string | No | The new value. An empty value clears the element or attribute. |
| `validationNodes[].value` | string | No | The value that was reported as invalid. Kept in the audit trail. |

```json
{
  "id": "3f2b8c1e-7a4d-4e5b-9c0a-1d2e3f4a5b6c",
  "validationNodes": [
    {
      "errorXPath": "/Order/Header/OrderDate",
      "value": "2026-13-45",
      "correctValue": "2026-10-05"
    }
  ]
}
```

## Response

`204 No Content` when the document passes validation. Its status becomes `ValidateResolved` and the rest of the flow is queued to run.

## Errors

| Status | When |
|---|---|
| `400` | The ids in the path and body differ, or the document is pending, accepted or a trigger document and cannot be resolved. |
| `400` | The document still fails validation after the corrections. The response is titled `Document Validation Errors` and its `data` field lists the remaining errors. |
| `404` | The document does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flow-instances/{id}/validation-resolver" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"id":"{id}","validationNodes":[{"errorXPath":"/Order/Header/OrderDate","correctValue":"2026-10-05"}]}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/flow-instances/{documentId}/validation-resolver", new
{
    id = documentId,
    validationNodes = new[]
    {
        new { errorXPath = "/Order/Header/OrderDate", correctValue = "2026-10-05" }
    }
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
      "id": "{id}",
      "validationNodes": [
        {
          "errorXPath": "/Order/Header/OrderDate",
          "correctValue": "2026-10-05"
        }
      ]
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flow-instances/{id}/validation-resolver"))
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
const response = await fetch("https://{host}/api/flow-instances/{id}/validation-resolver", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: "{id}",
    validationNodes: [
      {
        errorXPath: "/Order/Header/OrderDate",
        correctValue: "2026-10-05",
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
    "https://{host}/api/flow-instances/{id}/validation-resolver",
    headers={"Authorization": "Bearer {token}"},
    json={
        "id": "{id}",
        "validationNodes": [
            {
                "errorXPath": "/Order/Header/OrderDate",
                "correctValue": "2026-10-05",
            },
        ],
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Reprocess a Flow Run Document](rerun-flow-instance.md)
- [Mark a Flow Run as Failure Resolved](failure-resolver.md)
- [API Overview](../overview.md)
