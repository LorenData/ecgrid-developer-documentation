---
title: "Get ECGrid Account Info"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Get ECGrid Account Info

Returns the network and mailboxes of the authenticated caller's ECGrid account. Returns 400 if the caller has no ECGrid API key.

## Endpoint

`GET /api/ecgrid-search/user-info`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

## Response

`200 OK` with the network and its mailboxes.

```json
{
  "networkId": "1234",
  "networkName": "Example Network (1234)",
  "mailboxes": [
    {
      "id": "5678",
      "name": "Main mailbox (5678)"
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `networkId` | string | ECGrid network id. |
| `networkName` | string | Network name followed by its id. |
| `mailboxes` | array | Mailboxes of the account. |
| `mailboxes[].id` | string | Mailbox id. |
| `mailboxes[].name` | string | Mailbox name followed by its id. |

## Errors

| Status | When |
|---|---|
| `400` | The authenticated caller has no ECGrid API key. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/ecgrid-search/user-info" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync("/api/ecgrid-search/user-info");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/ecgrid-search/user-info"))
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
const response = await fetch("https://{host}/api/ecgrid-search/user-info", {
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
    "https://{host}/api/ecgrid-search/user-info",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Search ECGrid Documents](get-ec-grid-document-list.md)
- [API Overview](../overview.md)
