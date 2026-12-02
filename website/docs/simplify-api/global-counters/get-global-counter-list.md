---
title: "List Global Counters"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Global Counters

Returns all global counters visible to the authenticated caller in a single response: its own, its reseller's and those provided by the platform. Each item shows its creator and whether the caller owns it.

## Endpoint

`GET /api/global-counters/list`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `GlobalCounterRead` |

## Response

`200 OK` with an array of counters.

```json
[
  {
    "id": "0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
    "name": "InvoiceNumber",
    "current": 1,
    "increaseBy": 1,
    "format": "D6",
    "creatorName": "Example Corp",
    "isOwner": true,
    "roleId": "3f2a9c1e-7b4d-4e5f-8a6b-1c2d3e4f5a6b"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The counter id. |
| `[].name` | string | The counter name. |
| `[].current` | integer | The current counter value. |
| `[].increaseBy` | integer | How much the counter grows each time it is used. |
| `[].format` | string | The number format used when the counter value is written, such as `D1`. |
| `[].creatorName` | string | The display name of the owner of the counter. Counters provided by the platform show the host name. |
| `[].isOwner` | boolean | Whether the counter belongs to the authenticated caller's account. |
| `[].roleId` | guid | The id of the role of the owner of the counter. |

## Errors

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/global-counters/list" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/global-counters/list");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/global-counters/list"))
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
const response = await fetch("https://{host}/api/global-counters/list", {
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
    "https://{host}/api/global-counters/list",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Global Counters with Filtering and Pagination](get-global-counter-data-grid.md)
- [Create a Global Counter](create-global-counter.md)
- [API Overview](../overview.md)
