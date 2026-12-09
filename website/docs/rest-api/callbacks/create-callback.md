---
title: Create Callback
sidebar_position: 1
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Initial creation of create-callback REST API doc - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Fix request field names per CallbackCreateRequest schema — `event` → `systemObject`, `httpAuthType` → `httpAuthentication`, `username` → `httpUser`, `password` → `httpPassword`; mark networkId/mailboxId/userId as required - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Create Callback

Register a new webhook callback so ECGrid posts a JSON notification to your endpoint when a specified event occurs.

## Endpoint

```http
POST /v2/callbacks/create
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `networkId` | integer | **Yes** | ≥ 1 | Network scope for the callback |
| `mailboxId` | integer | **Yes** | ≥ 0 (`0` = network-wide) | Mailbox scope for the callback |
| `userId` | integer | **Yes** | ≥ 1 | User the callback is registered against (callback events are visible to this user) |
| `systemObject` | string (enum `Objects`) | **Yes** | See ENUMs | The ECGrid object type that triggers this callback (e.g. `Parcel`, `Interchange`, `Interconnect`) |
| `url` | string | No | HTTPS recommended | The webhook URL ECGrid will POST to when the event fires |
| `httpAuthentication` | string (enum `HTTPAuthType`) | No | See ENUMs | Authentication scheme ECGrid uses when calling your endpoint (`None`, `Basic`, `Digest`) |
| `httpUser` | string | No | — | Username for HTTP auth (used when `httpAuthentication` is not `None`) |
| `httpPassword` | string | No | — | Password for HTTP auth (used when `httpAuthentication` is not `None`) |
| `objectStatus` | string | No | — | Optional filter on object status |
| `direction` | string | No | — | Optional direction filter (inbound/outbound) |
| `frequency` | string | No | — | How often to deliver notifications |
| `maxRetries` | integer | No | — | Maximum retry attempts on delivery failure |
| `status` | string | No | — | Initial callback lifecycle status |

```json
{
  "url": "https://app.example.com/webhooks/ecgrid",
  "event": "Parcel",
  "mailboxId": 12345,
  "httpAuthType": "Basic",
  "username": "webhook_user",
  "password": "s3cr3t!"
}
```

> 📝 **Note:** The callback URL must use **HTTPS**. ECGrid will POST a JSON payload to this URL whenever the specified event fires on the scoped mailbox or network.

## Response

Returns the newly created callback record wrapped in the standard ApiResponse envelope. The shape mirrors the request with the backend-assigned identifiers added.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000005",
  "success": true,
  "data": {
    "callBackEventId": 7001,
    "networkId": 42,
    "mailboxId": 12345,
    "userId": 5001,
    "systemObject": "Parcel",
    "url": "https://app.example.com/webhooks/ecgrid",
    "httpAuthentication": "Basic",
    "status": "Active"
  }
}
```

## ENUMs

### Objects

| Value | Description |
|---|---|
| `Parcel` | Triggered on parcel events (received, sent, error) |
| `Interchange` | Triggered on interchange-level events |
| `Interconnect` | Triggered on partner interconnect status changes |
| `User` | Triggered on user account events |
| `Mailbox` | Triggered on mailbox configuration changes |
| `Network` | Triggered on network-level events |

See [Enums Reference](../../appendix/enums) for the complete `Objects` ENUM.

### HTTPAuthType

| Value | Description |
|---|---|
| `None` | No authentication — endpoint is open |
| `Basic` | HTTP Basic authentication |
| `Digest` | HTTP Digest authentication |

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/callbacks/create" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "networkId": 42, "mailboxId": 12345, "userId": 5001, "systemObject": "Parcel", "url": "https://app.example.com/webhooks/ecgrid", "httpAuthentication": "Basic", "httpUser": "webhook_user", "httpPassword": "s3cr3t!" }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — register a new webhook callback for parcel events
using var client = httpClientFactory.CreateClient("ECGrid");

var requestBody = new
{
    networkId = 42,
    mailboxId = 12345,
    userId = 5001,
    systemObject = "Parcel",
    url = "https://app.example.com/webhooks/ecgrid",
    httpAuthentication = "Basic",
    httpUser = configuration["Webhook:Username"],
    httpPassword = configuration["Webhook:Password"]
};

var response = await client.PostAsJsonAsync("/v2/callbacks/create", requestBody);
response.EnsureSuccessStatusCode();

var result = await response.Content.ReadFromJsonAsync<ApiResponse<CallbackInfo>>();
Console.WriteLine($"Callback created with ID: {result.Data.CallbackId}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"url\": \"https://app.example.com/webhooks/ecgrid\", \"event\": \"Parcel\", \"mailboxId\": 12345, \"httpAuthType\": \"Basic\", \"username\": \"webhook_user\", \"password\": \"s3cr3t!\" }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/callbacks/create"))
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
const url = 'https://rest.ecgrid.io/v2/callbacks/create';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ "networkId": 42, "mailboxId": 12345, "userId": 5001, "systemObject": "Parcel", "url": "https://app.example.com/webhooks/ecgrid", "httpAuthentication": "Basic", "httpUser": "webhook_user", "httpPassword": "s3cr3t!" }),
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
url = "https://rest.ecgrid.io/v2/callbacks/create"

response = requests.post(
    url,
    json={ "networkId": 42, "mailboxId": 12345, "userId": 5001, "systemObject": "Parcel", "url": "https://app.example.com/webhooks/ecgrid", "httpAuthentication": "Basic", "httpUser": "webhook_user", "httpPassword": "s3cr3t!" },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Update Callback](./update-callback)
- [Delete Callback](./delete-callback)
- [Test Callback](./test-callback)
- [Queue List](./queue-list)
- [Configure Callbacks Guide](../../common-operations/configure-callbacks)
