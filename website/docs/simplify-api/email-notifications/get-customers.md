---
title: "List Customers for Email Notifications"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Customers for Email Notifications

Returns all customers of the authenticated caller that an email notification can cover, in a single response. Only a reseller gets results; other callers get an empty list.

## Endpoint

`GET /api/email-notifications/customers`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `UserRead` |

## Response

`200 OK` with an array of customers.

```json
[
  {
    "id": "7a1d2c3e-4b5f-4a69-8c7d-1e2f3a4b5c6d",
    "displayName": "Acme Foods"
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The id of the customer. |
| `[].displayName` | string | The customer name. |

## Errors

| Status | When |
|---|---|
| `400` | The list cannot be read. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/email-notifications/customers" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/email-notifications/customers");
response.EnsureSuccessStatusCode();
var customers = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/email-notifications/customers"))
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
const response = await fetch("https://{host}/api/email-notifications/customers", {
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
    "https://{host}/api/email-notifications/customers",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Create an Email Notification](create-email-notification.md)
- [List Flows for Email Notifications](get-flows.md)
- [API Overview](../overview.md)
