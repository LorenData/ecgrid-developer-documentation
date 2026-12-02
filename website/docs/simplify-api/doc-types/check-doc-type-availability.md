---
title: "Check Document Type Availability"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Check Document Type Availability

Checks whether a document type name and alias are unused in the authenticated caller's account and returns a flag for each. Nothing is created. Available to hosts and resellers only.

## Endpoint

`POST /api/doc-types/check-availability`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `DocTypeEdit`, `HostOrResellers` |
| Role | Host or reseller |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The name to check. Maximum 150 characters. |
| `alias` | string | Yes | The alias to check. Maximum 150 characters. |

```json
{
  "name": "Purchase Order CSV",
  "alias": "purchase-order-csv"
}
```

## Response

`200 OK` with the result of each check.

```json
{
  "nameAvailable": true,
  "aliasAvailable": false
}
```

| Field | Type | Description |
|---|---|---|
| `nameAvailable` | boolean | `true` when no document type in the authenticated caller's account has this name. |
| `aliasAvailable` | boolean | `true` when no document type in the caller's account has this alias. |

## Errors

| Status | When |
|---|---|
| `400` | `name` or `alias` is empty or longer than 150 characters. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/doc-types/check-availability" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"Purchase Order CSV","alias":"purchase-order-csv"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/doc-types/check-availability", new
{
    name = "Purchase Order CSV",
    alias = "purchase-order-csv"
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
      "name": "Purchase Order CSV",
      "alias": "purchase-order-csv"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/doc-types/check-availability"))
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
const response = await fetch("https://{host}/api/doc-types/check-availability", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ name: "Purchase Order CSV", alias: "purchase-order-csv" }),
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
    "https://{host}/api/doc-types/check-availability",
    headers={"Authorization": "Bearer {token}"},
    json={"name": "Purchase Order CSV", "alias": "purchase-order-csv"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create a Document Type](create-doc-type.md)
- [API Overview](../overview.md)
