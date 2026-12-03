---
title: "Create a Partner"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Create a Partner

Creates a trading partner with its own integration key, optionally with an EDI configuration, and returns it. When `email` is provided, the partner receives its login details by email; when it is omitted (an EDI configuration is then required), a placeholder address is generated and nothing is sent.

## Endpoint

`POST /api/partners`

## Access

| | |
|---|---|
| Account token | Not accepted. Use a browser session or a personal access token. |
| Role | Host or reseller |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `displayName` | string | Yes | The partner's display name. |
| `email` | string | No | The partner's email address. Required unless `ediConfig` is given. |
| `ediConfig` | object | No | The partner's EDI settings. When given, every field below is required. |
| `ediConfig.segmentTerminator` | string | Yes | The segment terminator, such as `~`. |
| `ediConfig.elementSeparator` | string | Yes | The element separator, such as `*`. |
| `ediConfig.componentSeparator` | string | Yes | The component separator, such as `>`. |
| `ediConfig.decimalIndicator` | string | Yes | The decimal indicator, such as `.`. |
| `ediConfig.releaseCharacter` | string | Yes | The release character, such as `?`. |
| `ediConfig.ediQualifier` | string | Yes | The EDI qualifier, such as `ZZ`. |
| `ediConfig.ediId` | string | Yes | The EDI id. |
| `ediConfig.gsId` | string | Yes | The GS id. |

```json
{
  "displayName": "Northwind Traders",
  "email": "edi@northwind.example.com",
  "ediConfig": {
    "segmentTerminator": "~",
    "elementSeparator": "*",
    "componentSeparator": ">",
    "decimalIndicator": ".",
    "releaseCharacter": "?",
    "ediQualifier": "ZZ",
    "ediId": "NORTHWIND",
    "gsId": "NORTHWIND"
  }
}
```

## Response

`200 OK` with the new partner.

```json
{
  "id": "5e4d3c2b-1a09-4f8e-b7d6-c5b4a3928170",
  "displayName": "Northwind Traders",
  "email": "edi@northwind.example.com",
  "integrationKey": "K7hD2mQx",
  "ediConfigs": [
    {
      "id": "2f1e0d9c-8b7a-4695-a483-72615f4e3d2c",
      "segmentTerminator": "~",
      "elementSeparator": "*",
      "componentSeparator": ">",
      "decimalIndicator": ".",
      "releaseCharacter": "?",
      "ediQualifier": "ZZ",
      "ediId": "NORTHWIND",
      "gsId": "NORTHWIND"
    }
  ],
  "maps": [],
  "creatorName": "Acme Reseller",
  "isOwner": true,
  "hasMap": false
}
```

| Field | Type | Description |
|---|---|---|
| `id` | guid | The partner id. |
| `displayName` | string | The partner's display name. |
| `email` | string | The partner's email address. |
| `logoPath` | string | The path of the partner's logo, if any. |
| `integrationKey` | string | The partner's own integration key. |
| `ediConfigs` | array | The partner's EDI settings. |
| `ediConfigs[].id` | guid | The settings id. |
| `ediConfigs[].docTypeId` | guid | The document type the settings apply to. Omitted for the partner's default settings. |
| `ediConfigs[].docTypeName` | string | The document type name. |
| `ediConfigs[].segmentTerminator` | string | The segment terminator. |
| `ediConfigs[].elementSeparator` | string | The element separator. |
| `ediConfigs[].componentSeparator` | string | The component separator. |
| `ediConfigs[].decimalIndicator` | string | The decimal indicator. |
| `ediConfigs[].releaseCharacter` | string | The release character. |
| `ediConfigs[].ediQualifier` | string | The EDI qualifier. |
| `ediConfigs[].ediId` | string | The EDI id. |
| `ediConfigs[].gsId` | string | The GS id. |
| `maps` | array | Maps of the partner. Not filled by this endpoint. |
| `creatorName` | string | The reseller that created the partner, or the host name for global partners. |
| `isOwner` | boolean | Whether the authenticated caller's account created the partner. |
| `hasMap` | boolean | Whether the partner has at least one map. |

## Errors

| Status | When |
|---|---|
| `400` | `displayName` is empty, the email address is missing or not valid, an `ediConfig` field is empty, or the partner account cannot be created (for example the email address is already in use). |
| `404` | The required full-access group does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/partners" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"displayName":"Northwind Traders","email":"edi@northwind.example.com"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var response = await client.PostAsJsonAsync("/api/partners", new { displayName = "Northwind Traders", email = "edi@northwind.example.com" });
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
      "displayName": "Northwind Traders",
      "email": "edi@northwind.example.com"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/partners"))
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
const response = await fetch("https://{host}/api/partners", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    displayName: "Northwind Traders",
    email: "edi@northwind.example.com",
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
    "https://{host}/api/partners",
    headers={"Authorization": "Bearer {token}"},
    json={
        "displayName": "Northwind Traders",
        "email": "edi@northwind.example.com",
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Partners with Details](get-partner-data-grid.md)
- [Update a Partner](update-partner.md)
- [API Overview](../overview.md)
