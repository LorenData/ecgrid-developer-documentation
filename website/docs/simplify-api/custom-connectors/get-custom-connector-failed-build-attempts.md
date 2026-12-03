---
title: "List Failed Custom Connector Uploads"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# List Failed Custom Connector Uploads

Returns all failed upload attempts of a custom connector made by the authenticated caller's account, newest first, in a single response, with the errors of each attempt. Returns 404 if the connector is not visible to the caller.

## Endpoint

`GET /api/custom-connectors/{customConnectorId}/failed-attempts`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `CustomConnectorRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `customConnectorId` | guid | Yes | The id of the connector. |

## Response

`200 OK` with an array of failed attempts.

```json
[
  {
    "id": "1b2c3d4e-5f60-4a7b-8c9d-0e1f2a3b4c5d",
    "semVer": "1.1.0",
    "packageFileName": "AcmeErp-1.1.0.zip",
    "uploadedOn": "2026-10-21T14:02:00Z",
    "errors": [
      {
        "code": "MISSING_ENTRYPOINT",
        "affectedComponent": "send-order",
        "message": "The action has no entry point."
      }
    ]
  }
]
```

| Field | Type | Description |
|---|---|---|
| `[].id` | guid | The attempt id. |
| `[].semVer` | string | The version number that was uploaded. |
| `[].packageFileName` | string | The uploaded file name. |
| `[].uploadedOn` | date-time | When the package was uploaded. |
| `[].errors[]` | array | Why the build failed. Each entry has `code`, `affectedComponent` and `message`. |

## Errors

| Status | When |
|---|---|
| `404` | The connector does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl "https://{host}/api/custom-connectors/{customConnectorId}/failed-attempts" \
  -H "Authorization: Bearer {token}"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-connectors/{customConnectorId}/failed-attempts");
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
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}/failed-attempts"))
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
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}/failed-attempts", {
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
    "https://{host}/api/custom-connectors/{customConnectorId}/failed-attempts",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Get Custom Connector Uploads with Filtering and Pagination](get-custom-connector-upload-history-grid.md)
- [Upload a Custom Connector Version](upload-custom-connector-version.md)
- [API Overview](../overview.md)
