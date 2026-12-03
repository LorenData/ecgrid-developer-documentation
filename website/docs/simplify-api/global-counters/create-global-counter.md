---
title: "Create a Global Counter"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Global Counter

Creates a global counter owned by the authenticated caller and returns it. Pass `current`, `increaseBy` and `format` to set the starting value, step and number format. The counter name must be unique.

## Endpoint

`POST /api/global-counters`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `GlobalCounterEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | The counter name. Maximum 64 characters. Must not be used by another counter. |
| `current` | integer | No | The starting value. Default `1`. |
| `increaseBy` | integer | No | How much the counter grows each time it is used. Default `1`. |
| `format` | string | No | The number format used when the counter value is written. Default `D1`. |

```json
{
  "name": "InvoiceNumber",
  "current": 1,
  "increaseBy": 1,
  "format": "D6"
}
```

## Response

`200 OK` with the new counter.

```json
{
  "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "name": "InvoiceNumber",
  "current": 1,
  "increaseBy": 1,
  "format": "D6",
  "creatorName": "Example Corp",
  "isOwner": true
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The counter id. |
| `name` | string | The counter name. |
| `current` | integer | The current counter value. |
| `increaseBy` | integer | How much the counter grows each time it is used. |
| `format` | string | The number format used when the counter value is written, such as `D1`. |
| `creatorName` | string | The display name of the owner of the counter. Counters provided by the platform show the host name. |
| `isOwner` | boolean | Whether the counter belongs to the authenticated caller's account. |

## Errors

| Status | When |
|---|---|
| `400` | `name` is empty, longer than 64 characters or already used by a counter. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/global-counters" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name": "InvoiceNumber", "current": 1, "increaseBy": 1, "format": "D6"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/global-counters", new { name = "InvoiceNumber", current = 1, increaseBy = 1, format = "D6" });
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "name": "InvoiceNumber",
      "current": 1,
      "increaseBy": 1,
      "format": "D6"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/global-counters"))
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
const response = await fetch("https://{host}/api/global-counters", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ name: "InvoiceNumber", current: 1, increaseBy: 1, format: "D6" }),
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
    "https://{host}/api/global-counters",
    headers={"Authorization": "Bearer {token}"},
    json={
        "name": "InvoiceNumber",
        "current": 1,
        "increaseBy": 1,
        "format": "D6",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Global Counters](get-global-counter-list.md)
- [Delete a Global Counter](delete-global-counter.md)
- [API Overview](../overview.md)
