---
title: Get User by Name
sidebar_position: 9
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Create REST API Users - Get By Name documentation page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Fix request field `login` → `name` per UserByNameRequest schema; fix response — data is a single UserIDInfo object (not an array) with fields userID/loginName/firstName/lastName/company/authLevel/status - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Get User by Name

Looks up a single user by login name or email and returns the matching `UserIDInfo` record. Exact-match semantics — use [List Users](./list-users) for substring search.

## Endpoint

```http
POST /v2/users/by-name
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `name` | string | Yes | 8–128 chars | The login name or email address to search for |

```json
{
  "name": "jsmith@example.com"
}
```

## Response

Returns the matching `UserIDInfo` record in `data`. Wrapped in the standard ApiResponse envelope.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000008",
  "success": true,
  "data": {
    "userID": 5001,
    "loginName": "jsmith@example.com",
    "firstName": "John",
    "lastName": "Smith",
    "company": "Acme Corp",
    "authLevel": "NetworkUser",
    "status": "Active"
  }
}
```

### Response Fields

| Field | Type | Description |
|---|---|---|
| `data.userID` | integer | Numeric ECGrid user ID |
| `data.loginName` | string | User's login name |
| `data.firstName` | string | First name |
| `data.lastName` | string | Last name |
| `data.company` | string | Company / organization |
| `data.authLevel` | string (enum `AuthLevel`) | Authorization level |
| `data.status` | string | Lifecycle status |

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/users/by-name" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "name": "jsmith@example.com" }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Look up a user by login name
public async Task<UserIdInfo?> GetUserByNameAsync(
    IHttpClientFactory httpClientFactory,
    string name)
{
    var http = httpClientFactory.CreateClient("ECGridRest");

    var requestBody = new { name };

    var response = await http.PostAsJsonAsync(
        "https://rest.ecgrid.io/v2/users/by-name",
        requestBody);
    response.EnsureSuccessStatusCode();

    var result = await response.Content.ReadFromJsonAsync<ApiResponse<UserIdInfo>>();
    return result?.Data;
}

record UserIdInfo(int UserID, string LoginName, string FirstName, string LastName, string Company, string AuthLevel, string Status);
record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"login\": \"jsmith\" }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/users/by-name"))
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
const url = 'https://rest.ecgrid.io/v2/users/by-name';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ "name": "jsmith@example.com" }),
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
url = "https://rest.ecgrid.io/v2/users/by-name"

response = requests.post(
    url,
    json={ "name": "jsmith@example.com" },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Get User](./get-user) — retrieve a user by their numeric User ID
- [List Users](./list-users) — paginated search with filters for network, mailbox, and auth level
