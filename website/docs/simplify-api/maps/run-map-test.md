---
title: "Test a Map"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Test a Map

Parses a sample file, optionally validates its rules, runs a compiled map visible to the authenticated caller and returns the parsed, mapped and validated content, or the errors found. Nothing is saved.

## Endpoint

`POST /api/maps/{mapId}/test`

## Access

| | |
|---|---|
| Account token | `read`: needs the `simplify:read` scope |
| Permission | `MapRead` |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. Must match `mapId` in the body. |

## Request Body

| Field | Type | Required | Description |
|---|---|---|---|
| `mapId` | guid | Yes | The id of the map. Must match the path. |
| `file` | string | Yes | The sample document, base64 encoded. |
| `includeRuleValidation` | boolean | No | `true` to validate the input and the output against the rules. Defaults to `false`. |

```json
{
  "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
  "file": "eyJvcmRlciI6eyJudW1iZXIiOiJQTy0xMDAxIn19",
  "includeRuleValidation": true
}
```

## Response

`200 OK` with the results of each stage. Stages after a failure are left out.

```json
{
  "originalContent": "{\"order\":{\"number\":\"PO-1001\"}}",
  "parsedXmlContent": "<order><number>PO-1001</number></order>",
  "inputValidatedContent": "<order><number>PO-1001</number></order>",
  "mappedContent": "<850><BEG><BEG03>PO-1001</BEG03></BEG></850>",
  "outputValidatedContent": "<850><BEG><BEG03>PO-1001</BEG03></BEG></850>"
}
```

| Field | Type | Description |
|---|---|---|
| `originalBytesContent` | string | The parsed part of the sample, base64 encoded. |
| `originalContent` | string | The parsed part of the sample, as text. |
| `parsedXmlContent` | string | The sample converted to XML. |
| `inputValidatedContent` | string | The XML after the input rules passed. Only with `includeRuleValidation`. |
| `mappedContent` | string | The result of the map. |
| `outputValidatedContent` | string | The result after the output rules passed. Only with `includeRuleValidation`. |
| `mapError` | string | The error message when the map failed. |
| `ruleErrors` | array | Rule failures, when validation failed. |
| `ruleErrors[].errorXPath` | string | The field path that failed. |
| `ruleErrors[].errorCode` | integer | The error code, when any. |
| `ruleErrors[].errorMessage` | string | The failure message. |
| `ruleErrors[].ruleType` | string | The rule type that failed. |
| `ruleErrors[].value` | string | The value that failed. |
| `ruleErrors[].businessNote` | string | The rule's business note. |
| `ruleErrors[].line` | integer | The line of the sample the value was found on. |

A map error or rule errors are reported in the `200` response, not as an HTTP error.

## Errors

| Status | When |
|---|---|
| `400` | The path and body map ids differ, `file` is missing, the map is not compiled yet, or the sample could not be parsed. |
| `404` | The map does not exist. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/maps/{mapId}/test" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"mapId":"e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b","file":"eyJvcmRlciI6eyJudW1iZXIiOiJQTy0xMDAxIn19","includeRuleValidation":true}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

var bytes = await File.ReadAllBytesAsync("sample-order.json");
var response = await client.PostAsJsonAsync($"/api/maps/{mapId}/test", new
{
    mapId = mapId,
    file = Convert.ToBase64String(bytes),
    includeRuleValidation = true
});
response.EnsureSuccessStatusCode();
var result = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
      "file": "eyJvcmRlciI6eyJudW1iZXIiOiJQTy0xMDAxIn19",
      "includeRuleValidation": true
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/maps/{mapId}/test"))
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
const response = await fetch("https://{host}/api/maps/{mapId}/test", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    mapId: "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
    file: "eyJvcmRlciI6eyJudW1iZXIiOiJQTy0xMDAxIn19",
    includeRuleValidation: true,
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
    "https://{host}/api/maps/{mapId}/test",
    headers={"Authorization": "Bearer {token}"},
    json={
        "mapId": "e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b",
        "file": "eyJvcmRlciI6eyJudW1iZXIiOiJQTy0xMDAxIn19",
        "includeRuleValidation": True,
    },
)
response.raise_for_status()
print(response.text)
```

## See Also

- [Compile a Map](compile-map.md)
- [Get a Map](get-map.md)
- [API Overview](../overview.md)
