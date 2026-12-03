---
title: "Create a Flow"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Flow

Creates an empty flow in the authenticated caller's account and returns it. Steps are added afterwards with the step endpoints. The name must be unique among the account's flows.

## Endpoint

`POST /api/flows`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `FlowEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The flow name. Up to 400 characters. Must be unique among the authenticated caller's active flows. |
| `description` | string | No | Free-text description. Up to 400 characters. |
| `enabled` | boolean | No | Whether the flow is switched on. Defaults to `false`. |

```json
{
  "name": "Shopify orders to NetSuite",
  "description": "Sends new Shopify orders to NetSuite as sales orders.",
  "enabled": false
}
```

## Response

`200 OK` with the new flow.

```json
{
  "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "name": "Shopify orders to NetSuite",
  "description": "Sends new Shopify orders to NetSuite as sales orders.",
  "steps": [],
  "enabled": false,
  "enableCertificationProgram": false,
  "flowStatus": "Active",
  "createdBy": "9d8c7b6a-5f4e-4d3c-2b1a-0f9e8d7c6b5a",
  "isTriggerPull": false,
  "requiredPullAck": false,
  "hasSameConfig": false,
  "internalTesting": false
}
```

The response has the same fields as [Get a Flow](get-flow.md#response).

## Errors

| Status | When |
|---|---|
| `400` | `name` is empty, longer than 400 characters, or already used by another active flow of the caller's account; or `description` is longer than 400 characters. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/flows" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"Shopify orders to NetSuite","description":"Sends new Shopify orders to NetSuite as sales orders."}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/flows", new
{
    name = "Shopify orders to NetSuite",
    description = "Sends new Shopify orders to NetSuite as sales orders."
});
response.EnsureSuccessStatusCode();
var flow = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "name": "Shopify orders to NetSuite",
      "description": "Sends new Shopify orders to NetSuite as sales orders."
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/flows"))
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
const response = await fetch("https://{host}/api/flows", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Shopify orders to NetSuite",
    description: "Sends new Shopify orders to NetSuite as sales orders.",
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
    "https://{host}/api/flows",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "Shopify orders to NetSuite",
        "description": "Sends new Shopify orders to NetSuite as sales orders.",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get a Flow](get-flow.md)
- [Create a Flow Step](create-step.md)
- [Update a Flow](update-flow.md)
- [API Overview](../overview.md)
