---
title: "Create a Custom Connector"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Custom Connector

Uploads a custom connector package under a unique alias, checks and builds it, and registers the connector with the first version as its default. Returns the connector and version IDs, and any declared hosts that were not approved. A rejected package is recorded in the upload history and the alias stays available.

## Endpoint

`POST /api/custom-connectors`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `CustomConnectorEdit` |
| Role | Host or reseller |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `alias` | string | Yes | A unique short name: lowercase letters, digits and hyphens only. It must not be used by any other connector. The integration id becomes `cc_{alias}`. |
| `name` | string | Yes | The display name. Maximum 200 characters. |
| `description` | string | No | A description of the connector. |
| `semVer` | string | Yes | The version number, such as `1.0.0` or `2.0.0-beta.1`. Maximum 30 characters. |
| `artifactZipBytes` | string | Yes | The package is a zip of the connector's own build output, including its `.deps.json`, sent as base64 text. It must not exceed the maximum package size. |
| `packageFileName` | string | No | The file name of the uploaded package, shown in the upload history. |
| `logo` | string | No | The logo image, as base64. It must pass the image file checks. |

```json
{
  "alias": "acme-erp",
  "name": "Acme ERP",
  "description": "Sends orders to Acme ERP.",
  "semVer": "1.0.0",
  "artifactZipBytes": "UEsDBBQAAAAIA...",
  "packageFileName": "AcmeErp.zip"
}
```

## Response

`200 OK` with the ids of the new connector and version.

```json
{
  "customConnectorId": "4e3d2c1b-0a9f-4e8d-8c7b-6a5f4e3d2c1b",
  "customConnectorVersionId": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
  "integrationId": "cc_acme-erp",
  "rejectedEgressHosts": []
}
```

| Field | Type | Description |
|---|---|---|
| `customConnectorId` | guid | The id of the new connector. |
| `customConnectorVersionId` | guid | The id of its first version. |
| `integrationId` | string | The integration id, `cc_` followed by the alias. |
| `rejectedEgressHosts` | array | Hosts the package asked to call that were not approved automatically. |

## Errors

| Status | When |
|---|---|
| `400` | A field fails its rule (alias format or already taken, empty name, bad version, missing or oversized package, package without `.deps.json`, invalid logo), the package asks to call forbidden hosts, or the package fails to build. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/custom-connectors" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "alias": "acme-erp",
    "name": "Acme ERP",
    "description": "Sends orders to Acme ERP.",
    "semVer": "1.0.0",
    "artifactZipBytes": "UEsDBBQAAAAIA...",
    "packageFileName": "AcmeErp.zip"
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/custom-connectors", new
{
    alias = "acme-erp",
    name = "Acme ERP",
    description = "Sends orders to Acme ERP.",
    semVer = "1.0.0",
    artifactZipBytes = "UEsDBBQAAAAIA...",
    packageFileName = "AcmeErp.zip"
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
      "alias": "acme-erp",
      "name": "Acme ERP",
      "description": "Sends orders to Acme ERP.",
      "semVer": "1.0.0",
      "artifactZipBytes": "UEsDBBQAAAAIA...",
      "packageFileName": "AcmeErp.zip"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors"))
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
const response = await fetch("https://{host}/api/custom-connectors", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    alias: "acme-erp",
    name: "Acme ERP",
    description: "Sends orders to Acme ERP.",
    semVer: "1.0.0",
    artifactZipBytes: "UEsDBBQAAAAIA...",
    packageFileName: "AcmeErp.zip",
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
    "https://{host}/api/custom-connectors",
    headers={"Authorization": "Bearer {token}"},
    json={
        "alias": "acme-erp",
        "name": "Acme ERP",
        "description": "Sends orders to Acme ERP.",
        "semVer": "1.0.0",
        "artifactZipBytes": "UEsDBBQAAAAIA...",
        "packageFileName": "AcmeErp.zip",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Upload a Custom Connector Version](upload-custom-connector-version.md)
- [List Custom Connectors](get-custom-connector-list.md)
- [Get Custom Connector Uploads with Filtering and Pagination](get-custom-connector-upload-history-grid.md)
- [API Overview](../overview.md)
