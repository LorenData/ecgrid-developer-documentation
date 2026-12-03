---
title: "Update Culture"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Update Culture

Sets the preferred language and culture of the authenticated caller.

## Endpoint

`PUT /api/users/culture`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `UserEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `cultureCode` | string | No | One of `en-US`, `vi-VN`, `fr-FR`, `de-DE`, `es-ES`, `it-IT`. Maximum 10 characters. An empty value clears the preference. |

```json
{
  "cultureCode": "fr-FR"
}
```

## Response

`204 No Content` when the language is saved.

## Errors

| Status | When |
|---|---|
| `400` | `cultureCode` is not one of the supported values. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X PUT "https://{host}/api/users/culture" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"cultureCode": "fr-FR"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PutAsJsonAsync("/api/users/culture", new { cultureCode = "fr-FR" });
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
      "cultureCode": "fr-FR"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/users/culture"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/users/culture", {
  method: "PUT",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ cultureCode: "fr-FR" }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.put(
    "https://{host}/api/users/culture",
    headers={"Authorization": "Bearer {token}"},
    json={"cultureCode": "fr-FR"},
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get the Caller's Profile](get-current.md)
- [Update the Caller's Profile](update-current.md)
- [API Overview](../overview.md)
