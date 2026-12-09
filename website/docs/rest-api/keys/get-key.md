---
title: Get Key
sidebar_position: 1
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Initial creation of Keys / Get Key REST API reference page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Rewrite — this endpoint reads object-metadata key-value entries, NOT API authentication keys. Request now uses key/systemObject/objectId/visibility (KeyGetKeyRequest); response is KeyValue record (key, value, meta, visibility, expires) - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Get Key

Reads a single key-value **metadata entry** attached to an ECGrid object via `KeyGet`. Identified by key name, the owning object (`systemObject` + `objectId`), and `visibility`.

> ⚠️ **Not API authentication:** ECGrid Keys are arbitrary metadata tags stored against ECGrid objects (mailboxes, partners, EDI IDs, etc.) and used during routing or integration — they are **not** API authentication credentials. To look up a caller's API key, use [Get API Key](../users/get-api-key.md) under the Users tag.

## Endpoint

```http
POST /v2/keys/get-key
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `key` | string | No | 1–512 chars | Name of the metadata key to retrieve |
| `systemObject` | string (enum `Objects`) | Yes | — | Which kind of ECGrid object owns this key (e.g. `Mailbox`, `Partner`) |
| `objectId` | integer (int64) | Yes | ≥ 1 | Numeric ID of the object instance |
| `visibility` | string (enum `KeyVisibility`) | Yes | — | `Private`, `Shared`, `Public`, or `Session` |

```json
{
  "key": "preferred-protocol",
  "systemObject": "Mailbox",
  "objectId": 147,
  "visibility": "Public"
}
```

## Response

Returns the matching key-value record in `data`. Wrapped in the standard ApiResponse envelope.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000002",
  "success": true,
  "data": {
    "key": "preferred-protocol",
    "value": "AS2",
    "meta": "Set by integration team 2026-05-01",
    "visibility": "Public",
    "expires": null
  }
}
```

### Response Fields

| Field | Type | Description |
|---|---|---|
| `data.key` | string | Key name |
| `data.value` | string \| null | Stored value |
| `data.meta` | string \| null | Optional metadata annotation about the entry |
| `data.visibility` | string | Access scope |
| `data.expires` | datetime (ISO 8601 UTC) \| null | When the entry expires; `null` means no expiry |

## ENUMs

### KeyVisibility

| Value | Description |
|---|---|
| `Private` | Visible only to the owning user |
| `Shared` | Shared within the mailbox or network |
| `Public` | Readable by any authorized caller |
| `Session` | Scoped to the current session |

See [Appendix — ENUMs](../../appendix/enums.md) for the full `Objects` enum.

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/keys/get-key" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "key": "preferred-protocol", "systemObject": "Mailbox", "objectId": 147, "visibility": "Public" }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Read a specific metadata entry on a mailbox
using System.Net.Http.Json;

var request = new
{
    key = "preferred-protocol",
    systemObject = "Mailbox",
    objectId = 147L,
    visibility = "Public"
};

var response = await httpClient.PostAsJsonAsync(
    "https://rest.ecgrid.io/v2/keys/get-key",
    request);

response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<KeyValue>>();
Console.WriteLine($"{result?.Data?.Key} = {result?.Data?.Value}");

record KeyValue(string Key, string? Value, string? Meta, string Visibility, DateTime? Expires);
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
    .uri(URI.create("https://rest.ecgrid.io/v2/keys/get-key"))
    .header("X-API-Key", apiKey)
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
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
const url = 'https://rest.ecgrid.io/v2/keys/get-key';

const response = await fetch(url, {
  method: 'POST',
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
url = "https://rest.ecgrid.io/v2/keys/get-key"

response = requests.post(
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

- [List Keys](./list-keys) — list every metadata entry on an object
- [Create Key](./create-key) — create or update a metadata entry
- [Delete Key](./delete-key) — remove a metadata entry
- [Get API Key (Users)](../users/get-api-key) — API authentication credential lookup
- [KeyVisibility Enum](../../appendix/enums#keyvisibility)
