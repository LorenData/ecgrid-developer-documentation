---
title: List Keys
sidebar_position: 2
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Initial creation of Keys / List Keys REST API reference page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Rewrite — this endpoint lists object-metadata key-value entries, NOT API authentication keys. Request now uses systemObject/objectId (KeyListRequest); response is an array of KeyValue entries sorted by key name - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# List Keys

Lists every key-value **metadata entry** attached to an ECGrid object via `KeyList`. Returns entries at all visibility levels regardless of caller scope, sorted by key name.

> ⚠️ **Not API authentication:** ECGrid Keys are arbitrary metadata tags stored against ECGrid objects (mailboxes, partners, EDI IDs, etc.) — they are **not** API authentication credentials. API key management lives under the Users tag.

An empty list is a successful result (no keys configured on the object), not an error.

## Endpoint

```http
POST /v2/keys/list
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `systemObject` | string (enum `Objects`) | Yes | — | Which kind of ECGrid object to list keys on (e.g. `Mailbox`, `Partner`) |
| `objectId` | integer (int64) | Yes | ≥ 1 | Numeric ID of the object instance |

```json
{
  "systemObject": "Mailbox",
  "objectId": 147
}
```

## Response

Returns `data` as an array of key-value records. Wrapped in the standard ApiResponse envelope.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000003",
  "success": true,
  "data": [
    {
      "key": "preferred-protocol",
      "value": "AS2",
      "visibility": "Public",
      "expires": null
    },
    {
      "key": "auto-ack",
      "value": "true",
      "visibility": "Private",
      "expires": null
    }
  ]
}
```

### Response Fields (per entry)

| Field | Type | Description |
|---|---|---|
| `key` | string | Key name |
| `value` | string \| null | Stored value |
| `visibility` | string (enum `KeyVisibility`) | Access scope |
| `expires` | datetime (ISO 8601 UTC) \| null | Expiry time; `null` means no expiry |

## ENUMs

### KeyVisibility

See [Appendix — ENUMs](../../appendix/enums#keyvisibility) for the full list of values.

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/keys/list" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "systemObject": "Mailbox", "objectId": 147 }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — List every metadata entry on a mailbox
using System.Net.Http.Json;

var request = new { systemObject = "Mailbox", objectId = 147L };

var response = await httpClient.PostAsJsonAsync(
    "https://rest.ecgrid.io/v2/keys/list",
    request);

response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<List<KeyValue>>>();

foreach (var kv in result?.Data ?? [])
{
    Console.WriteLine($"{kv.Visibility,-8} {kv.Key} = {kv.Value}");
}

record KeyValue(string Key, string? Value, string Visibility, DateTime? Expires);
record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"systemObject\": \"Mailbox\", \"objectId\": 147 }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/keys/list"))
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
const url = 'https://rest.ecgrid.io/v2/keys/list';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ systemObject: "Mailbox", objectId: 147 }),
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
url = "https://rest.ecgrid.io/v2/keys/list"

response = requests.post(
    url,
    json={"systemObject": "Mailbox", "objectId": 147},
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Get Key](./get-key) — read a single metadata entry
- [Create Key](./create-key) — create or update a metadata entry
- [Delete Key](./delete-key) — remove a metadata entry
- [KeyVisibility Enum](../../appendix/enums#keyvisibility)
