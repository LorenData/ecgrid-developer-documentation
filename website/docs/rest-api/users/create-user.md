---
title: Create User
sidebar_position: 2
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Create REST API Users - Create User documentation page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-09: Fix request field `login` → `loginName` per UserAddRequest schema; mark company/authLevel/cellCarrier as required; fix response — data is the new user ID integer, not a full user object - Greg Kolinski */}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Create User

Creates a new user account within the specified network and mailbox context.

## Endpoint

```http
POST /v2/users
```

## Request Body

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `loginName` | string | Yes | 8–128 chars, unique within the network | Login name for the new user (typically an email address) |
| `password` | string | Yes | Must match password pattern below | Initial password for the user |
| `firstName` | string | Yes | — | User's first name |
| `lastName` | string | Yes | — | User's last name |
| `company` | string | Yes | — | Company or organization the user belongs to |
| `email` | string | Yes | Valid email format | User's email address |
| `phone` | string | No | — | Office phone number |
| `cellPhone` | string | No | — | Mobile phone number |
| `cellCarrier` | string (enum `CellCarrier`) | Yes | — | Mobile carrier for SMS notifications (use a sensible default like `ATTCingular` if unknown) |
| `authLevel` | string (enum `AuthLevel`) | Yes | — | Permission level to assign |
| `networkId` | integer | No | Defaults to caller's network | Network to create the user under |
| `mailboxId` | integer | No | Defaults to caller's mailbox | Mailbox to associate with the user |

**Password pattern:** `^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$`

Must contain at least one lowercase letter, one uppercase letter, one digit, and one special character.

```json
{
  "login": "jsmith",
  "password": "Passw0rd!",
  "email": "jsmith@example.com",
  "firstName": "John",
  "lastName": "Smith",
  "networkId": 1,
  "mailboxId": 101,
  "authLevel": "MailboxAdmin"
}
```

## Response

Returns the new user's ECGrid user ID as an **integer** in `data`. Wrapped in the standard ApiResponse envelope. To fetch the full user record, call [Get User](./get-user) with the returned ID.

```json
{
  "httpStatus": 200,
  "message": "",
  "traceId": "0HN7K2A1B3C:00000007",
  "success": true,
  "data": 5001
}
```

| Field | Type | Description |
|---|---|---|
| `httpStatus` | integer | HTTP status code mirrored into the body |
| `message` | string \| null | Optional message; empty on routine success |
| `traceId` | string \| null | Trace identifier for support correlation |
| `success` | boolean | True when the user was created |
| `data` | integer \| null | The ECGrid user ID assigned to the new account; `null` if the call did not succeed |

## ENUMs

This endpoint uses the following ENUM in its request body. See [Appendix: ENUMs](../../appendix/enums) for full value lists.

- `AuthLevel` — permission level to assign to the new user

## Code Examples

<Tabs groupId="lang">
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://rest.ecgrid.io/v2/users" \
  -H "X-API-Key: $ECGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "loginName": "jsmith@example.com", "password": "Passw0rd!", "firstName": "John", "lastName": "Smith", "company": "Acme Corp", "email": "jsmith@example.com", "cellCarrier": "ATTCingular", "authLevel": "MailboxAdmin", "networkId": 1, "mailboxId": 101 }'
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — Create a new user and return the assigned user ID
public async Task<int?> CreateUserAsync(
    IHttpClientFactory httpClientFactory,
    string loginName,
    string password,
    string firstName,
    string lastName,
    string company,
    string email,
    string cellCarrier,
    string authLevel,
    int? networkId = null,
    int? mailboxId = null)
{
    var http = httpClientFactory.CreateClient("ECGridRest");

    var requestBody = new
    {
        loginName,
        password,
        firstName,
        lastName,
        company,
        email,
        cellCarrier,
        authLevel,
        networkId,
        mailboxId
    };

    var response = await http.PostAsJsonAsync("https://rest.ecgrid.io/v2/users", requestBody);
    response.EnsureSuccessStatusCode();

    // data is the new user ID as an integer, not a user object
    var result = await response.Content.ReadFromJsonAsync<ApiResponse<int>>();
    return result?.Data;
}

record ApiResponse<T>(int HttpStatus, string? Message, string? TraceId, bool Success, T? Data);
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.net.URI;
import java.net.http.*;

String apiKey = System.getenv("ECGRID_API_KEY");

String body = "{ \"login\": \"jsmith\", \"password\": \"Passw0rd!\", \"email\": \"jsmith@example.com\", \"firstName\": \"John\", \"lastName\": \"Smith\", \"networkId\": 1, \"mailboxId\": 101, \"authLevel\": \"MailboxAdmin\" }";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://rest.ecgrid.io/v2/users"))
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
const url = 'https://rest.ecgrid.io/v2/users';

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'X-API-Key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ "loginName": "jsmith@example.com", "password": "Passw0rd!", "firstName": "John", "lastName": "Smith", "company": "Acme Corp", "email": "jsmith@example.com", "cellCarrier": "ATTCingular", "authLevel": "MailboxAdmin", "networkId": 1, "mailboxId": 101 }),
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
url = "https://rest.ecgrid.io/v2/users"

response = requests.post(
    url,
    json={ "loginName": "jsmith@example.com", "password": "Passw0rd!", "firstName": "John", "lastName": "Smith", "company": "Acme Corp", "email": "jsmith@example.com", "cellCarrier": "ATTCingular", "authLevel": "MailboxAdmin", "networkId": 1, "mailboxId": 101 },
    headers=headers,
)

response.raise_for_status()
print(response.json())
```

</TabItem>
</Tabs>

## See Also

- [Get User](./get-user) — retrieve user details after creation
- [Update User](./update-user) — modify a user's information
- [Set Role](./set-role) — change a user's AuthLevel after creation
- [Update Password](./update-password) — change a user's password
