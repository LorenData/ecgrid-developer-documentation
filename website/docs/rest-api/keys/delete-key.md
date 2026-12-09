---
title: Delete Key
sidebar_position: 4
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Initial creation of Keys / Delete Key REST API reference page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Rewrite — this endpoint removes object-metadata key-value entries, NOT API authentication keys. DELETE requires a JSON body (key/systemObject/objectId/visibility per KeyDeleteRequest); fixed curl/Node.js/Python examples that previously sent no body - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Delete Key

Removes a key-value **metadata entry** identified by key name, systemObject, objectId, and visibility from an ECGrid object via `KeyRemove`.

> ⚠️ **Not API authentication:** ECGrid Keys are arbitrary metadata tags stored against ECGrid objects — they are **not** API authentication credentials. To revoke a caller API key, use the User tag endpoints ([Generate API Key](../users/generate-api-key.md) replaces the current key).

The matching entry is deleted; no other keys on the object are affected. The removal applies immediately — there is no soft-delete.

## Endpoint

```http
DELETE /v2/keys
```

## Request Body

A DELETE on this endpoint requires a JSON body identifying the exact entry to remove.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `key` | string | No | 1–512 chars | Name of the metadata key to remove. Must match exactly. |
| `systemObject` | string (enum `Objects`) | Yes | — | Which kind of ECGrid object owns the key (e.g. `Mailbox`, `Partner`) |
| `objectId` | integer (int64) | Yes | ≥ 1 | Numeric ID of the object instance |
| `visibility` | string (enum `KeyVisibility`) | Yes | — | `Private`, `Shared`, `Public`, or `Session` — must match the entry's visibility |

```json
{
  "key": "preferred-protocol",
  "systemObject": "Mailbox",
  "objectId": 147,
  "visibility": "Public"
}
```

## Response

Returns `true` in `data` when the entry was removed. `false` when no matching entry was found.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000001",
  "success": true,
  "data": true
}
```

### Response Fields

| Field | Type | Description |
|---|---|---|
| `success` | boolean | `true` when the request completed |
| `data` | boolean | `true` when the entry was removed; `false` when no matching entry existed |

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X DELETE "https://rest.ecgrid.io/v2/keys" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "key": "preferred-protocol", "systemObject": "Mailbox", "objectId": 147, "visibility": "Public" }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Remove a metadata entry from a mailbox (DELETE with JSON body)
using System.Net.Http.Json;

var request = new
{
    key = "preferred-protocol",
    systemObject = "Mailbox",
    objectId = 147L,
    visibility = "Public"
};

var message = new HttpRequestMessage(HttpMethod.Delete, "https://rest.ecgrid.io/v2/keys")
{
    Content = JsonContent.Create(request)
};

var response = await httpClient.SendAsync(message);
response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<bool>>();

if (result?.Data == true)
{
    Console.WriteLine("Metadata entry removed.");
}

record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"key\": \"preferred-protocol\", \"systemObject\": \"Mailbox\", \"objectId\": 147, \"visibility\": \"Public\" }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/keys"))
    .header("X-API-Key", apiKey)
    .header("Content-Type", "application/json")
    .method("DELETE", HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpClient client = HttpClient.newHttpClient();
HttpResponse<String> response = client.send(
    request, HttpResponse.BodyHandlers.ofString());

System.out.println(response.body());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
const apiKey = process.env.ECGRID_API_KEY;
const url = 'https://rest.ecgrid.io/v2/keys';

const response = await fetch(url, {
  method: 'DELETE',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ key: "preferred-protocol", systemObject: "Mailbox", objectId: 147, visibility: "Public" }),
});

const data = await response.json();
console.log(data);
```

</TabItem>
<TabItem value="python" label="Python">

```python
import os, requests

api_key = os.environ["ECGRID_API_KEY"]
headers = {"X-API-Key": api_key}
url = "https://rest.ecgrid.io/v2/keys"

response = requests.delete(
    url,
    json={"key": "preferred-protocol", "systemObject": "Mailbox", "objectId": 147, "visibility": "Public"},
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Get Key](./get-key) — read a single metadata entry
- [List Keys](./list-keys) — list every metadata entry on an object
- [Create Key](./create-key) — create or update a metadata entry
- [KeyVisibility Enum](../../appendix/enums#keyvisibility)
