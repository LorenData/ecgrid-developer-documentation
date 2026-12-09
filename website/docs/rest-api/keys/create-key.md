---
title: Create Key
sidebar_position: 3
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Initial creation of Keys / Create Key REST API reference page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Rewrite — this endpoint manages object-metadata key-value entries, NOT API authentication credentials. Updated to reflect KeyCreateKeyRequest schema (key/systemObject/objectId/visibility/value/meta/daysToLive|minutesToLive) and KeysBoolResponse envelope - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Create Key

Creates or updates a key-value **metadata entry** on an ECGrid object (mailbox, partner, EDI ID, interchange, etc.) via `KeySet` or `KeySetMinutes`.

> ⚠️ **Not API authentication:** ECGrid Keys are arbitrary metadata tags stored against ECGrid objects — they are **not** API authentication credentials. To manage caller API keys, use [Generate API Key](../users/generate-api-key.md) and [Get API Key](../users/get-api-key.md) under the Users tag.

Exactly one of `daysToLive` or `minutesToLive` must be supplied:
- `daysToLive` — day-granularity expiry. Use `-1` for no expiry.
- `minutesToLive` — minute-granularity expiry, for short-lived entries.

## Endpoint

```http
POST /v2/keys/create
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `key` | string | No | Max 512 chars | Name of the metadata key to create or update |
| `systemObject` | string (enum `Objects`) | Yes | — | Which kind of ECGrid object owns this key (e.g. `Mailbox`, `Partner`, `ECGridID`) |
| `objectId` | integer (int64) | Yes | ≥ 1 | Numeric ID of the object instance (e.g. mailboxId, interconnectId) |
| `visibility` | string (enum `KeyVisibility`) | Yes | — | Access scope — `Private`, `Shared`, `Public`, `Session` |
| `value` | string | No | 0–2 GB | Value to store. Use structured formats (JSON, CSV) for complex payloads. |
| `meta` | string | No | Max 8000 chars | Optional metadata annotation about the key entry |
| `daysToLive` | integer | No* | -1 to int32 max | TTL in days (`-1` = no expiry). Mutually exclusive with `minutesToLive`. |
| `minutesToLive` | integer | No* | 1 to int32 max | TTL in minutes. Mutually exclusive with `daysToLive`. |

*Exactly one of `daysToLive` or `minutesToLive` is required.

```json
{
  "key": "preferred-protocol",
  "systemObject": "Mailbox",
  "objectId": 147,
  "visibility": "Public",
  "value": "AS2",
  "meta": "Set by integration team",
  "daysToLive": 90
}
```

## Response

Returns `true` in `data` when the entry was created or updated.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000004",
  "success": true,
  "data": true
}
```

## ENUMs

### Objects

Common values: `System`, `User`, `Network`, `Mailbox`, `ECGridID`, `Interconnect`, `Parcel`, `Interchange`, `CarbonCopy`, `CallBackEvent`, `AS2`, `Comm`, `GISB`. See [Appendix — ENUMs](../../appendix/enums.md) for the full list.

### KeyVisibility

| Value | Description |
|---|---|
| `Private` | Visible only to the owning user |
| `Shared` | Shared within the mailbox or network |
| `Public` | Readable by any authorized caller |
| `Session` | Scoped to the current session |

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/keys/create" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "key": "preferred-protocol", "systemObject": "Mailbox", "objectId": 147, "visibility": "Public", "value": "AS2", "meta": "Set by integration team", "daysToLive": 90 }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Store a metadata key-value entry on a mailbox with a 90-day TTL
using System.Net.Http.Json;

var request = new
{
    key = "preferred-protocol",
    systemObject = "Mailbox",
    objectId = 147L,
    visibility = "Public",
    value = "AS2",
    meta = "Set by integration team",
    daysToLive = 90
};

var response = await httpClient.PostAsJsonAsync(
    "https://rest.ecgrid.io/v2/keys/create",
    request);

response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<bool>>();
Console.WriteLine($"Key stored: {result?.Data}");

record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"key\": \"preferred-protocol\", \"systemObject\": \"Mailbox\", \"objectId\": 147, \"visibility\": \"Public\", \"value\": \"AS2\", \"meta\": \"Set by integration team\", \"daysToLive\": 90 }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/keys/create"))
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
const url = 'https://rest.ecgrid.io/v2/keys/create';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    key: "preferred-protocol",
    systemObject: "Mailbox",
    objectId: 147,
    visibility: "Public",
    value: "AS2",
    meta: "Set by integration team",
    daysToLive: 90
  }),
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
url = "https://rest.ecgrid.io/v2/keys/create"

response = requests.post(
    url,
    json={
        "key": "preferred-protocol",
        "systemObject": "Mailbox",
        "objectId": 147,
        "visibility": "Public",
        "value": "AS2",
        "meta": "Set by integration team",
        "daysToLive": 90,
    },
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
- [Delete Key](./delete-key) — remove a metadata entry
- [Generate API Key (Users)](../users/generate-api-key) — API authentication credential management
- [KeyVisibility Enum](../../appendix/enums#keyvisibility) · [Objects Enum](../../appendix/enums)
