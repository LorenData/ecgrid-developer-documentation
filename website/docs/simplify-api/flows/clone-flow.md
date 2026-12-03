---
title: "Clone a Flow"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Clone a Flow

Creates a copy of an active flow of the authenticated caller's account with all its steps, and returns the new flow id. The copy is named after the original with a ` - Copy` suffix, numbered when needed. Returns 404 if the flow is not found or is deleted.

## Endpoint

`POST /api/flows/{id}/clone`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | guid | Yes | The id of the flow to copy. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `flowName` | string | Yes | The name of the flow being copied. It is used to find existing copies, so the new name does not collide with them. |

```json
{
  "flowName": "Shopify orders to NetSuite"
}
```

## Response

`200 OK` with the id of the new flow.

```json
{
  "flowId": "7e8f9a0b-1c2d-4e3f-8a4b-5c6d7e8f9a0b"
}
```

| Field | Type | Description |
|---|---|---|
| `flowId` | guid | The id of the new flow. |

## Errors

| Status | When |
|---|---|
| `400` | `flowName` is empty. |
| `404` | The flow does not exist, is not active, belongs to another account, or its name does not start with `flowName`. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flows/{id}/clone" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"flowName":"Shopify orders to NetSuite"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/flows/{flowId}/clone", new
{
    flowName = "Shopify orders to NetSuite"
});
response.EnsureSuccessStatusCode();
var result = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "flowName": "Shopify orders to NetSuite"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows/{id}/clone"))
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
const response = await fetch("https://{host}/api/flows/{id}/clone", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ flowName: "Shopify orders to NetSuite" }),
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
    "https://{host}/api/flows/{id}/clone",
    headers={"Authorization": "Bearer {token}"},
    json={"flowName": "Shopify orders to NetSuite"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Flow](get-flow.md)
- [Create a Flow](create-flow.md)
- [API Overview](../overview.md)
