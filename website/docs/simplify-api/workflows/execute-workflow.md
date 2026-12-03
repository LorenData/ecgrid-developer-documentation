---
title: "Execute a Standalone Map"
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Execute a Standalone Map

Queues an uploaded file, sent as multipart form data, for transformation with a standalone map and returns an external ID to poll for the result. Set `IncludeRuleValidation` to false to skip rule validation. If the map cannot run through this endpoint, the response has status Rejected and lists the reasons instead of queuing the file; returns 404 if the map is not available.

## Endpoint

`POST /api/workflows`

## Access

| | |
|---|---|
| Account token | `write`: needs the `simplify:read` and `simplify:write` scopes |
| Permission | `WorkflowExecute` |

## Request Body

Send `multipart/form-data` with a `file` part and the other values as plain form fields. The request can be up to 100 MB.

| Field | Type | Required | Description |
|---|---|---|---|
| `file` | file | Yes | The document to transform. Must not exceed the maximum upload size and must not be a restricted file type. |
| `mapId` | guid | Yes | The map to run. Take it from [List Standalone Maps](get-standalone-maps.md). |
| `includeRuleValidation` | boolean | No | Whether the rules of the map are validated. Defaults to `true`. |
| `senderQualifier` | string | No | EDI sender qualifier, for EDI output. |
| `senderId` | string | No | EDI sender id, for EDI output. |
| `receiverQualifier` | string | No | EDI receiver qualifier, for EDI output. |
| `receiverId` | string | No | EDI receiver id, for EDI output. |
| `senderGsId` | string | No | EDI functional group sender id. |
| `receiverGsId` | string | No | EDI functional group receiver id. |
| `interchangeNumber` | integer | No | EDI interchange control number. |
| `groupNumber` | integer | No | EDI group control number. |
| `transactionSetNumber` | integer | No | EDI transaction set control number. |

Empty form fields are ignored.

## Response

`200 OK` with a reference to the queued transformation. Use `externalId` with [Get a Transformation Result](get-workflow.md).

```json
{
  "externalId": "k3Jf9aQ2xZ",
  "status": "Pending"
}
```

If the map cannot run through this endpoint, nothing is queued and the response lists the reasons:

```json
{
  "status": "Rejected",
  "summary": "1 issue(s) prevent this map from running through the transform API.",
  "map": { "id": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d", "name": "Orders to 850" },
  "errors": [
    {
      "kind": "UnsupportedFunction",
      "code": "MAP_FUNCTION_NOT_SUPPORTED",
      "xpaths": ["/Order/Header/PONumber"],
      "functions": ["incrementGlobalCounter"],
      "message": "MAP_FUNCTION_NOT_SUPPORTED: The map code at /Order/Header/PONumber calls incrementGlobalCounter, which the transform API does not support. Remove the call, or set the value in the map."
    }
  ]
}
```

| Field | Type | Description |
|---|---|---|
| `externalId` | string | The reference of the queued transformation. Omitted when rejected. |
| `status` | string | `Pending` when queued, `Rejected` when the map cannot run here. |
| `summary` | string | A short explanation when rejected. |
| `map` | object | The map, when rejected. Has `id` and `name`. |
| `errors` | array | The reasons the map was rejected. Empty when queued. |
| `errors[].kind` | string | The kind of issue: `UnsupportedRule`, `PartnerDependentCode`, `OverridesGlobal`, `PartnerOnlyRule`, `LookupTableNotGlobal`, `ClonedIdentical` or `UnsupportedFunction`. |
| `errors[].code` | string | A short code for the issue. |
| `errors[].ruleType` | string | The rule type, when the issue concerns a rule. |
| `errors[].xpaths` | array | The map paths involved. |
| `errors[].functions` | array | The functions involved. |
| `errors[].message` | string | A description of the issue. |

## Errors

| Status | When |
|---|---|
| `400` | The request is not `multipart/form-data`, the `file` part is missing, a form field has an invalid value, `mapId` is empty, the file is too large or of a restricted type, the map has not been compiled, or the map has changes that are not compiled yet. |
| `404` | The map does not exist or is not available for API execution. |

Authentication and permission errors are listed in the [overview](../overview.md#errors).

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/workflows" \
  -H "Authorization: Bearer {token}" \
  -F "mapId={mapId}" \
  -F "file=@order.xml"
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };
client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

using var form = new MultipartFormDataContent();
form.Add(new StringContent(mapId.ToString()), "mapId");
form.Add(new ByteArrayContent(await File.ReadAllBytesAsync("order.xml")), "file", "order.xml");

var response = await client.PostAsync("/api/workflows", form);
response.EnsureSuccessStatusCode();
var result = await response.Content.ReadAsStringAsync();
```

### Java

```java
import java.io.ByteArrayOutputStream;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

String boundary = "SimplifyBoundary" + System.nanoTime();
ByteArrayOutputStream form = new ByteArrayOutputStream();
form.write(("--" + boundary + "\r\nContent-Disposition: form-data; name=\"mapId\"\r\n\r\n{mapId}\r\n").getBytes(StandardCharsets.UTF_8));
form.write(("--" + boundary + "\r\nContent-Disposition: form-data; name=\"file\"; filename=\"order.xml\"\r\nContent-Type: application/octet-stream\r\n\r\n").getBytes(StandardCharsets.UTF_8));
form.write(Files.readAllBytes(Path.of("order.xml")));
form.write("\r\n".getBytes(StandardCharsets.UTF_8));
form.write(("--" + boundary + "--\r\n").getBytes(StandardCharsets.UTF_8));

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/workflows"))
    .header("Authorization", "Bearer {token}")
    .header("Content-Type", "multipart/form-data; boundary=" + boundary)
    .POST(HttpRequest.BodyPublishers.ofByteArray(form.toByteArray()))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.body());
```

### Node.js

```javascript
import { readFile } from "node:fs/promises";

const form = new FormData();
form.append("mapId", "{mapId}");
form.append("file", new Blob([await readFile("order.xml")]), "order.xml");

const response = await fetch("https://{host}/api/workflows", {
  method: "POST",
  headers: {
    Authorization: "Bearer {token}",
  },
  body: form,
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
    "https://{host}/api/workflows",
    headers={"Authorization": "Bearer {token}"},
    data={"mapId": "{mapId}"},
    files={"file": open("order.xml", "rb")},
)
response.raise_for_status()
print(response.text)
```

## See Also

- [List Standalone Maps](get-standalone-maps.md)
- [Get a Transformation Result](get-workflow.md)
- [API Overview](../overview.md)
