---
title: "Save Map Notes"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Save Map Notes

Replaces the map notes saved by the authenticated caller with the JSON string in the request.

## Endpoint

`POST /api/maps/notes`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `MapEdit` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `jsonNotes` | string | Yes | The notes as a JSON string. Stored as given. |

```json
{
  "jsonNotes": "[{\"title\":\"Remember\",\"text\":\"Check the PO number link.\"}]"
}
```

## Response

`204 No Content` when the notes are saved.

## Errors

| Status | When |
|---|---|
| `400` | `jsonNotes` is empty. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/notes" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"jsonNotes":"[{\"title\":\"Remember\",\"text\":\"Check the PO number link.\"}]"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/maps/notes", new
{
    jsonNotes = "[{\"title\":\"Remember\",\"text\":\"Check the PO number link.\"}]"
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
      "jsonNotes": "[{\\"title\\":\\"Remember\\",\\"text\\":\\"Check the PO number link.\\"}]"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/notes"))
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
const response = await fetch("https://{host}/api/maps/notes", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    jsonNotes: "[{\"title\":\"Remember\",\"text\":\"Check the PO number link.\"}]",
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
    "https://{host}/api/maps/notes",
    headers={"Authorization": "Bearer {token}"},
    json={
        "jsonNotes": "[{\"title\":\"Remember\",\"text\":\"Check the PO number link.\"}]",
    },
)
response.raise_for_status()
print(response.status_code)
```

## See Also

- [Get Map Notes](get-notes.md)
- [API Overview](../overview.md)
