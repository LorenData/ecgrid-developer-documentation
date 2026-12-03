---
title: "Upload a Custom Connector Version"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Upload a Custom Connector Version

Uploads a new version of a custom connector owned by the authenticated caller, checks and builds it, and adds it without changing the default version. The version number must be new. A rejected package is recorded in the upload history. Returns any declared hosts that were not approved.

## Endpoint

`POST /api/custom-connectors/{customConnectorId:guid}/versions`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Permission | `CustomConnectorEdit` |
| Role | Host or reseller |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `customConnectorId` | guid | Yes | The id of the connector. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `semVer` | string | Yes | The version number, such as `1.1.0`. Maximum 30 characters. It must not exist yet for this connector. |
| `artifactZipBytes` | string | Yes | The package is a zip of the connector's own build output, including its `.deps.json`, sent as base64 text. It must not exceed the maximum package size. |
| `packageFileName` | string | No | The file name of the uploaded package, shown in the upload history. |

```json
{
  "semVer": "1.1.0",
  "artifactZipBytes": "UEsDBBQAAAAIA...",
  "packageFileName": "AcmeErp-1.1.0.zip"
}
```

## Response

`200 OK` with the id of the new version.

```json
{
  "customConnectorVersionId": "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
  "rejectedEgressHosts": []
}
```

| Field | Type | Description |
|---|---|---|
| `customConnectorVersionId` | guid | The id of the new version. |
| `rejectedEgressHosts` | array | Hosts the package asked to call that were not approved automatically. |

## Errors

| Status | When |
|---|---|
| `400` | A field fails its rule, the version number already exists, the package asks to call forbidden hosts, or the package fails to build. |
| `404` | The connector does not exist or belongs to another account. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/custom-connectors/{customConnectorId}/versions" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "semVer": "1.1.0",
    "artifactZipBytes": "UEsDBBQAAAAIA...",
    "packageFileName": "AcmeErp-1.1.0.zip"
  }'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync($"/api/custom-connectors/{customConnectorId}/versions", new
{
    semVer = "1.1.0",
    artifactZipBytes = "UEsDBBQAAAAIA...",
    packageFileName = "AcmeErp-1.1.0.zip"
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
      "semVer": "1.1.0",
      "artifactZipBytes": "UEsDBBQAAAAIA...",
      "packageFileName": "AcmeErp-1.1.0.zip"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/custom-connectors/{customConnectorId}/versions"))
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
const response = await fetch("https://{host}/api/custom-connectors/{customConnectorId}/versions", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    semVer: "1.1.0",
    artifactZipBytes: "UEsDBBQAAAAIA...",
    packageFileName: "AcmeErp-1.1.0.zip",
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
    "https://{host}/api/custom-connectors/{customConnectorId}/versions",
    headers={"Authorization": "Bearer {token}"},
    json={
        "semVer": "1.1.0",
        "artifactZipBytes": "UEsDBBQAAAAIA...",
        "packageFileName": "AcmeErp-1.1.0.zip",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Custom Connector Versions](get-custom-connector-versions.md)
- [Set Default Custom Connector Version](set-default-custom-connector-version.md)
- [API Overview](../overview.md)
