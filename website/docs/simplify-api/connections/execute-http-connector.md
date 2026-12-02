---
title: "Execute an HTTP Connector Request"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Execute an HTTP Connector Request

Sends one HTTP request defined by the HTTP connector settings in `metadata` and returns the status code and body of the reply. Pass `connectionId` of an HTTP connector connection owned by the caller's account to send it with that connection; omit it to test the request settings alone.

## Endpoint

`POST /api/connections/http-connector/execute`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `ConnectionRead` |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `connectionId` | guid | No | An existing HTTP connector connection of the authenticated caller's account. Leave out to run the request without a saved connection. |
| `metadata` | string | No | The request definition, as a JSON string with `url`, `method`, `headers[]`, `queryParams[]`, `body`, `auth` and `sslCertificate`. |

```json
{
  "connectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
  "metadata": "{\"url\":\"https://api.example.com/orders\",\"method\":\"GET\",\"headers\":[{\"key\":\"Accept\",\"value\":\"application/json\"}]}"
}
```

## Response

`200 OK` with the reply of the remote service. The call succeeds even when the remote service answers with an error status; check `statusCode`.

```json
{
  "statusCode": 200,
  "content": "{\"orders\":[]}"
}
```

| Field | Type | Description |
|---|---|---|
| `statusCode` | integer | The HTTP status code returned by the remote service. |
| `content` | string | The response body returned by the remote service, as text. |

## Errors

| Status | When |
|---|---|
| `404` | `connectionId` is given but no HTTP connector connection with that id exists in the caller's account. |
| `400` | The request definition is invalid. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/connections/http-connector/execute" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "connectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
    "metadata": "{\"url\":\"https://api.example.com/orders\",\"method\":\"GET\",\"headers\":[{\"key\":\"Accept\",\"value\":\"application/json\"}]}"
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/connections/http-connector/execute", new
{
    connectionId = "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
    metadata = "{\"url\":\"https://api.example.com/orders\",\"method\":\"GET\",\"headers\":[{\"key\":\"Accept\",\"value\":\"application/json\"}]}"
});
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
      "connectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
      "metadata": "{\\"url\\":\\"https://api.example.com/orders\\",\\"method\\":\\"GET\\",\\"headers\\":[{\\"key\\":\\"Accept\\",\\"value\\":\\"application/json\\"}]}"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/connections/http-connector/execute"))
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
const response = await fetch("https://{host}/api/connections/http-connector/execute", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    connectionId: "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
    metadata: "{\"url\":\"https://api.example.com/orders\",\"method\":\"GET\",\"headers\":[{\"key\":\"Accept\",\"value\":\"application/json\"}]}",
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
    "https://{host}/api/connections/http-connector/execute",
    headers={"Authorization": "Bearer {token}"},
    json={
        "connectionId": "6c1d2e8f-5a4b-4c3d-8e9f-0a1b2c3d4e5f",
        "metadata": "{\"url\":\"https://api.example.com/orders\",\"method\":\"GET\",\"headers\":[{\"key\":\"Accept\",\"value\":\"application/json\"}]}",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Test a Connection](test-connection.md)
- [API Overview](../overview.md)
