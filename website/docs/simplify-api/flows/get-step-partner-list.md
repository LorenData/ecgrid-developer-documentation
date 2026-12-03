---
title: "List Step Partners"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Step Partners

Returns the partners with the given ids, each with the integration keys the authenticated caller's account has set up for them for the given document type, in a single response.

## Endpoint

`POST /api/flows/step-partners`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `FlowRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `partnerIds` | array | No | The ids of the partners to return. Partners that are not in the list are not returned. |
| `docTypeId` | guid | Yes | The document type the integration keys are looked up for. |

```json
{
  "partnerIds": ["5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"],
  "docTypeId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d"
}
```

## Response

`200 OK` with an array of partners.

```json
[
  {
    "id": "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a",
    "name": "Contoso",
    "keys": [
      {
        "key": "CONTOSO01",
        "partnerLinkId": "7e8f9a0b-1c2d-4e3f-8a4b-5c6d7e8f9a0b",
        "docTypeId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d"
      }
    ]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The partner id. |
| `[].name` | string | The partner display name. |
| `[].keys` | array | The integration keys of the authenticated caller's account for this partner and document type. |
| `[].keys[].key` | string | The integration key. |
| `[].keys[].partnerLinkId` | guid | The partner link the key belongs to. |
| `[].keys[].docTypeId` | guid | The document type. |

## Errors

| Status | When |
|---|---|
| `400` | `docTypeId` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flows/step-partners" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"partnerIds":["5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"],"docTypeId":"2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flows/step-partners", new
{
    partnerIds = new[] { partnerId },
    docTypeId
});
response.EnsureSuccessStatusCode();
var partners = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "partnerIds": [
        "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"
      ],
      "docTypeId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/step-partners"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/flows/step-partners", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    partnerIds: ["5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"],
    docTypeId: "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d",
  }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(await response.text());
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/flows/step-partners",
    headers={"Authorization": "Bearer {token}"},
    json={
        "partnerIds": ["5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"],
        "docTypeId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Flow Steps](get-step-list.md)
- [API Overview](../overview.md)
