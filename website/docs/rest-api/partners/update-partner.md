---
title: Update Partner
sidebar_position: 8
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-09: Add missing REST API page for PUT /v2/partners/{id} (Partner_Update) — covered by Swagger and PartnerController but undocumented until now - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Update Partner

Updates the status, authorization level, and note of an existing ECGrid partner (interconnect) record via `InterconnectUpdate`. Use this to move a relationship through its lifecycle — for example completing a pending partnership (`Completed`) or canceling it (`Canceled`).

## Endpoint

```http
PUT /v2/partners/{id}
```

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | integer | Yes | Interconnect ID of the partner relationship to update. Must be greater than 0. |

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `status` | string (enum `StatusInterconnect`) | Yes | — | Target lifecycle status for the relationship |
| `authLevel` | string (enum `AuthLevel`) | No | — | New authorization level, or `NoChange` to leave it as-is |
| `note` | string \| null | No | No `<`, `>`, or `javascript:` | Optional note describing why the relationship was updated. Recorded against the relationship's note history. |
| `emailTo` | string (enum `eMailTo`) | Yes | — | Who to notify about the update |
| `otherEmailAddress` | string \| null | No | — | Additional email address to notify when `emailTo` is `Other`, `RequestorAndOther`, `NetworkAndOther`, or `EMailAll`. Ignored otherwise. |

```json
{
  "status": "Completed",
  "authLevel": "NoChange",
  "note": "Both parties confirmed AS2 setup; activating relationship.",
  "emailTo": "NoEMail",
  "otherEmailAddress": null
}
```

## Response

Returns `true` in `data` when the update succeeded. Wrapped in the standard ApiResponse envelope.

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

### StatusInterconnect

| Value | Description |
|---|---|
| `Pending` | Awaiting acceptance by both parties |
| `Completed` | Relationship is live — EDI can flow |
| `Canceled` | Relationship ended |
| `Delayed` | Temporarily held |
| `Problem` | Issue blocks routing |
| `AuthorizationRequired` | Additional authorization needed |
| `NoStatusChange` | Leave status unchanged (used on other update paths) |

### eMailTo

| Value | Description |
|---|---|
| `NoEMail` | Send no notification |
| `Requestor` | Notify the requesting party only |
| `Network` | Notify the network owner only |
| `RequestorAndNetwork` | Notify both the requestor and the network |
| `Other` | Notify `otherEmailAddress` only |
| `RequestorAndOther` | Requestor + `otherEmailAddress` |
| `NetworkAndOther` | Network + `otherEmailAddress` |
| `EMailAll` | Notify requestor, network, and `otherEmailAddress` |

### AuthLevel

See [Appendix — ENUMs](../../appendix/enums.md) for the full `AuthLevel` list. Use `NoChange` to leave the current authorization level untouched.

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://rest.ecgrid.io/v2/partners/9001" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "status": "Completed", "authLevel": "NoChange", "note": "Both parties confirmed AS2 setup; activating relationship.", "emailTo": "NoEMail", "otherEmailAddress": null }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Complete a pending partner relationship
using System.Net.Http.Json;

var interconnectId = 9001;
var request = new
{
    status = "Completed",
    authLevel = "NoChange",
    note = "Both parties confirmed AS2 setup; activating relationship.",
    emailTo = "NoEMail",
    otherEmailAddress = (string?)null
};

var response = await httpClient.PutAsJsonAsync(
    $"https://rest.ecgrid.io/v2/partners/{interconnectId}",
    request);

response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<bool>>();
Console.WriteLine($"Partner {interconnectId} updated: {result?.Data}");

record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");
int interconnectId = 9001;

String body = "{ \"status\": \"Completed\", \"authLevel\": \"NoChange\", \"note\": \"Both parties confirmed AS2 setup; activating relationship.\", \"emailTo\": \"NoEMail\", \"otherEmailAddress\": null }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/partners/" + interconnectId))
    .header("X-API-Key", apiKey)
    .header("Content-Type", "application/json")
    .PUT(HttpRequest.BodyPublishers.ofString(body))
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
const interconnectId = 9001;
const url = `https://rest.ecgrid.io/v2/partners/${interconnectId}`;

const response = await fetch(url, {
  method: 'PUT',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    status: "Completed",
    authLevel: "NoChange",
    note: "Both parties confirmed AS2 setup; activating relationship.",
    emailTo: "NoEMail",
    otherEmailAddress: null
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
interconnect_id = 9001
url = f"https://rest.ecgrid.io/v2/partners/{interconnect_id}"

response = requests.put(
    url,
    json={
        "status": "Completed",
        "authLevel": "NoChange",
        "note": "Both parties confirmed AS2 setup; activating relationship.",
        "emailTo": "NoEMail",
        "otherEmailAddress": None,
    },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Get Partner](./get-partner) — look up current status before updating
- [Create Partner](./create-partner) — create a new interconnect relationship
- [Delete Partner](./delete-partner) — permanently remove a relationship
- [Add Note](./add-note) — append a note without changing status
