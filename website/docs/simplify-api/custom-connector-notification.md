---
title: Receive a Custom Connector Webhook
sidebar_position: 1
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-05: Add trial Simplify API webhook page - NguyenLeVy13 */}

# Receive a Custom Connector Webhook

Receives a webhook call from a third-party service for a custom connector connection and queues its body for processing in the background. The call must carry the connection's secret in the `token` query parameter. Always returns 204 with no content, even when the connection or token is not valid.

## Endpoint

`POST /api/webhooks/custom/{alias}/{connectionId}/{triggerKey}`

## Access

| | |
|---|---|
| Account token | Not needed. This endpoint does not require authentication. |

## Path Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `alias` | string | Yes | Alias of the custom connector. |
| `connectionId` | guid | Yes | Id of the connection the webhook belongs to. It must belong to the connector with this alias. |
| `triggerKey` | string | Yes | Key of the connector trigger that should process the payload. |

## Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `token` | string | Yes | The connection's webhook secret. It is part of the webhook URL shown for the connection. A call with a missing or wrong token is ignored. |

## Request Body

Any content, up to 1 MB. The body is saved as received and handed to the connector without being parsed here.


## Response

`204 No Content` in every case.

## Errors

| Status | When |
|---|---|
| `400` | `connectionId` is not a valid GUID, or the body cannot be read or queued. |

Authentication and permission errors follow the standard Problem Details format described in the Simplify API overview.

## Code Examples

### cURL

```bash
curl -X POST "https://{host}/api/webhooks/custom/{alias}/{connectionId}/{triggerKey}?token={webhookSecret}" \
  -H "Content-Type: application/json" \
  -d '{"event": "order.created", "orderId": "1001"}'
```

### C#

```csharp
using var client = new HttpClient { BaseAddress = new Uri("https://{host}") };

var response = await client.PostAsJsonAsync(
    $"/api/webhooks/custom/{alias}/{connectionId}/{triggerKey}?token={webhookSecret}",
    new { @event = "order.created", orderId = "1001" });
response.EnsureSuccessStatusCode();
```

### Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

String body = """
    {
      "event": "order.created",
      "orderId": "1001"
    }
    """;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://{host}/api/webhooks/custom/{alias}/{connectionId}/{triggerKey}?token={webhookSecret}"))
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
if (response.statusCode() >= 400) {
    throw new IllegalStateException(response.statusCode() + " " + response.body());
}
System.out.println(response.statusCode());
```

### Node.js

```javascript
const response = await fetch("https://{host}/api/webhooks/custom/{alias}/{connectionId}/{triggerKey}?token={webhookSecret}", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ event: "order.created", orderId: "1001" }),
});
if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}
console.log(response.status);
```

### Python

```python
import requests

response = requests.post(
    "https://{host}/api/webhooks/custom/{alias}/{connectionId}/{triggerKey}?token={webhookSecret}",
    json={"event": "order.created", "orderId": "1001"},
)
response.raise_for_status()
print(response.status_code)
```

