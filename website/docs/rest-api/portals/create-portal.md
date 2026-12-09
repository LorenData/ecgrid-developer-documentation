---
title: Create Portal
sidebar_position: 2
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Initial creation of Portals / Create Portal REST API reference page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Fix response — portalId is a string (Elasticsearch document ID), not an int; add subdomain/networkId/mailboxId fields per PortalCreateResult schema - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Create Portal

Creates a new customer-facing web portal configuration and links it to the specified ECGrid mailbox.

## Endpoint

```http
POST /v2/portals/create
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `mailboxId` | int | Yes | Must be a valid mailbox ID | The mailbox to associate with the new portal |

```json
{
  "mailboxId": 7890
}
```

## Response

Returns the newly created portal record. Wrapped in the standard ApiResponse envelope.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000003",
  "success": true,
  "data": {
    "portalId": "abc123xyz",
    "subdomain": "acmeco",
    "networkId": 12,
    "mailboxId": 7890
  }
}
```

### Response Fields

| Field | Type | Description |
|---|---|---|
| `data.portalId` | **string** | Elasticsearch document ID for the portal record. Use this on subsequent update/delete operations. |
| `data.subdomain` | string | DNS-safe subdomain derived from the mailbox name. May carry a `-{mailboxId}` or `-mbx` suffix when the raw mailbox name collided with an existing portal or a reserved name. |
| `data.networkId` | integer | Network ID that owns the portal |
| `data.mailboxId` | integer | Mailbox ID the portal is linked to |

> ⚠️ **`portalId` is a string, not an integer.** Elasticsearch document IDs are opaque strings — do not parse as `int`.

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/portals/create" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "mailboxId": 7890 }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Create a new portal for a given mailbox
using System.Net.Http.Json;

var request = new { mailboxId = 7890 };

var response = await httpClient.PostAsJsonAsync(
    "https://rest.ecgrid.io/v2/portals/create",
    request);

response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<PortalCreateResult>>();
Console.WriteLine($"Portal created — ID: {result?.Data?.PortalId}");
Console.WriteLine($"Subdomain: {result?.Data?.Subdomain}");

record PortalCreateResult(string? PortalId, string? Subdomain, int? NetworkId, int? MailboxId);
record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"mailboxId\": 7890 }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/portals/create"))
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
const url = 'https://rest.ecgrid.io/v2/portals/create';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ "mailboxId": 7890 }),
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
url = "https://rest.ecgrid.io/v2/portals/create"

response = requests.post(
    url,
    json={ "mailboxId": 7890 },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Get Portal by Mailbox](./get-portal-by-mailbox)
- [Create Mailbox](../mailboxes/create-mailbox)
- [Get Mailbox](../mailboxes/get-mailbox)
