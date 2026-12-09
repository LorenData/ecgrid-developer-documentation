---
title: Session
sidebar_position: 4
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: REST Auth session endpoint page created - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Correct endpoint purpose (session activity log, NOT current-session inspector); add required `maxRecords` body; fix response fields (sessionID, loginName, loginDateTime, lastActivity); remove invalid request-body JSON from examples - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Session

Returns the ECGridOS session activity log for the authenticated caller's API key. Each entry describes a session event (login, logout, API call) with timestamp and metadata — useful for auditing API key usage or diagnosing authentication issues.

**This endpoint is the session audit log, not a current-session inspector.** To check which user the current token represents, use [Get Me](../users/get-me.md).

## Endpoint

```http
POST /v2/auth/session
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `maxRecords` | integer | Yes | — | Maximum number of session log entries to return. Larger values return more history but may increase response time. |

```json
{
  "maxRecords": 50
}
```

## Response

Returns the ECGridOS session log record. Wrapped in the standard ApiResponse envelope.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000002",
  "success": true,
  "data": {
    "sessionID": "abc123xyz",
    "loginName": "developer@example-company.com",
    "loginDateTime": "2026-06-02T14:00:00Z",
    "lastActivity": "2026-06-02T14:45:00Z"
  }
}
```

| Field | Type | Description |
|---|---|---|
| `httpStatus` | integer | HTTP status code mirrored into the body |
| `message` | string \| null | Optional message; empty on routine success |
| `traceId` | string \| null | Trace identifier for support correlation |
| `success` | boolean | True when the lookup completed successfully |
| `data.sessionID` | string | ECGridOS session identifier |
| `data.loginName` | string | Login name associated with the session |
| `data.loginDateTime` | datetime (ISO 8601 UTC) | When the session was established |
| `data.lastActivity` | datetime (ISO 8601 UTC) | Most recent activity timestamp on the session |

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/auth/session" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "maxRecords": 50 }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Fetch the session activity log for the current API key
using System.Net.Http.Json;

/// <summary>
/// Fetches up to `maxRecords` session log entries for auditing or diagnostics.
/// </summary>
async Task<SessionLogInfo?> GetSessionLogAsync(HttpClient httpClient, int maxRecords = 50)
{
    var response = await httpClient.PostAsJsonAsync(
        "https://rest.ecgrid.io/v2/auth/session",
        new { maxRecords });

    response.EnsureSuccessStatusCode();

    var result = await response.Content.ReadFromJsonAsync<ApiResponse<SessionLogInfo>>();
    return result?.Data;
}

record SessionLogInfo(
    string SessionID,
    string LoginName,
    DateTime LoginDateTime,
    DateTime LastActivity);

record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"maxRecords\": 50 }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/auth/session"))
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
const url = 'https://rest.ecgrid.io/v2/auth/session';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ "maxRecords": 50 }),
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
url = "https://rest.ecgrid.io/v2/auth/session"

response = requests.post(
    url,
    json={ "maxRecords": 50 },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Login](./login.md) — obtain a session token
- [Refresh Token](./refresh-token.md) — extend the session before `expiresAt`
- [Logout](./logout.md) — terminate the current session
- [Appendix — ENUMs](../../appendix/enums.md)
