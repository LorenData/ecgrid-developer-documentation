---
title: "Custom Connector SDK"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 | 2026-11-25: Rewrite as SDK landing page per PR review comment - NguyenLeVy13 */}

# Custom Connector SDK

The Simplify custom connector SDK lets you build your own connector for Simplify. You write a .NET class library that declares how the connector authenticates, which triggers it listens to or polls, and which actions it offers. You then upload the package with the API calls below. Simplify checks and builds it, and the connector becomes available for connections and flows.

> 📝 **Guide:** [How to Build a Custom Connector Using Simplify.Connectors.SDK (SimplifyV2 Integration Guide)](https://ecgrid.freshdesk.com/support/solutions/articles/6000286651)

## API Calls

These are the API calls for working with custom connectors and their versions.

### Download the SDK

- [Download an SDK File](#download-an-sdk-file)

### Create and Manage Connectors

- [Create a Custom Connector](add-custom-connector.md)
- [List Custom Connectors](get-custom-connector-list.md)
- [Get a Custom Connector](get-custom-connector-detail.md)
- [Get a Custom Connector Schema](get-custom-connector-schema.md)
- [Update a Custom Connector](update-custom-connector.md)
- [Enable or Disable a Custom Connector](toggle-custom-connector.md)
- [List Flows Using a Custom Connector](get-custom-connector-dependent-flows.md)
- [Delete a Custom Connector](delete-custom-connector.md)

### Manage Versions

- [Upload a Custom Connector Version](upload-custom-connector-version.md)
- [List Custom Connector Versions](get-custom-connector-versions.md)
- [Set Default Custom Connector Version](set-default-custom-connector-version.md)
- [Set Custom Connector Version Status](set-custom-connector-version-status.md)
- [Delete a Custom Connector Version](delete-custom-connector-version.md)

### Review Uploads

- [Get Custom Connector Uploads with Filtering and Pagination](get-custom-connector-upload-history-grid.md)
- [List Failed Custom Connector Uploads](get-custom-connector-failed-build-attempts.md)

## Download an SDK File

Downloads one file of the custom connector SDK package, identified by `fileName`. Returns 404 if the file does not exist.

### Endpoint

`GET /api/custom-connectors/download-sdk`

### Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `fileName` | string | Yes | The name of the SDK file. Any folder part is ignored. |

### Response

`200 OK` with the file as the response body (`application/octet-stream`).

### Errors

| Status | When |
|---|---|
| `404` | `fileName` is empty or no SDK file has that name. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

### Code Examples

#### cURL

```bash
curl "https://{host}/api/custom-connectors/download-sdk?fileName={fileName}" \
  -o sdk-file \
  -H "Authorization: Bearer {token}"
```

#### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.GetAsync($"/api/custom-connectors/download-sdk?fileName={fileName}");
response.EnsureSuccessStatusCode();
var bytes = await response.Content.ReadAsByteArrayAsync();
await File.WriteAllBytesAsync("sdk-file", bytes);
```

#### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/download-sdk?fileName={fileName}"))
    .header("Authorization", "Bearer {token}")
    .GET()
    .build();

HttpResponse<Path> response = client.send(request, HttpResponse.BodyHandlers.ofFile(Path.of("sdk-file")));
if (response.statusCode() >= 400) {
    throw new IllegalStateException("HTTP " + response.statusCode());
}
```

#### Node.js

```javascript
import { writeFile } from "node:fs/promises";

const response = await fetch("https://{host}/api/custom-connectors/download-sdk?fileName={fileName}", {
  headers: {
    Authorization: "Bearer {token}",
  },
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
await writeFile("sdk-file", Buffer.from(await response.arrayBuffer()));
```

#### Python

```python
import requests

response = requests.get(
    "https://{host}/api/custom-connectors/download-sdk?fileName={fileName}",
    headers={"Authorization": "Bearer {token}"},
)
response.raise_for_status()

with open("sdk-file", "wb") as f:
    f.write(response.content)
```

### See Also

- [Create a Custom Connector](add-custom-connector.md)
- [Get a Custom Connector Schema](get-custom-connector-schema.md)
- [API Overview](../overview.md)
