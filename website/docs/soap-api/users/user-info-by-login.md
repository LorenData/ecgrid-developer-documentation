---
title: UserInfobyLogin
sidebar_position: 12
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP UserInfobyLogin reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# UserInfobyLogin

Retrieves full detail for a user account by its login name, when the numeric UserID is not known.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/users/get-by-name.md).

## Method Signature

```
UserIDInfo UserInfobyLogin(string SessionID, string LoginName)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkUser or higher authority |
| `LoginName` | string | Yes | Login name of the user to look up (case-insensitive) |

## Response Object — UserIDInfo

| Field | Type | Description |
|---|---|---|
| `UserID` | int | Numeric identifier for the user |
| `LoginName` | string | Login name (unique across ECGridOS) |
| `FirstName` | string | User's first name |
| `LastName` | string | User's last name |
| `Company` | string | Company or organization name |
| `EMail` | string | Contact email address |
| `Phone` | string | Primary phone number |
| `CellPhone` | string | Mobile phone number (used by `UserSendSMS`) |
| `CellCarrier` | CellCarrier | Mobile carrier for SMS gateway routing |
| `TimeZoneOffset` | int | Offset from UTC in minutes |
| `NetworkID` | int | Default network context |
| `MailboxID` | int | Default mailbox context |
| `AuthLevel` | AuthLevel | Authority level (see [enums](../../appendix/enums.md)) |
| `Created` | dateTime | When the account was created |
| `Modified` | dateTime | Last modification timestamp |
| `LastLogin` | dateTime | Timestamp of most recent successful login |
| `Status` | Status | Account status (Active, Suspended, Terminated, etc.) |
| `LockedOut` | boolean | `true` if the account is currently locked out for failed logins |
| `OpenSessions` | int | Count of currently active session tokens |

```xml
<!-- Example response XML -->
<UserInfobyLoginResult>
  <UserID>5021</UserID>
  <LoginName>jdoe</LoginName>
  <FirstName>Jane</FirstName>
  <LastName>Doe</LastName>
  <Company>Acme Logistics</Company>
  <EMail>jane.doe@acme.example</EMail>
  <Phone>+1-555-010-2000</Phone>
  <CellPhone>+1-555-010-2001</CellPhone>
  <CellCarrier>Verizon</CellCarrier>
  <NetworkID>1</NetworkID>
  <MailboxID>101</MailboxID>
  <AuthLevel>NetworkUser</AuthLevel>
  <Status>Active</Status>
  <LockedOut>false</LockedOut>
  <OpenSessions>1</OpenSessions>
</UserInfobyLoginResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Look up a user by login name when you only know the login string
UserIDInfo user = await client.UserInfobyLoginAsync(
    sessionID,
    loginName: "jdoe");

Console.WriteLine($"{user.LoginName} — {user.FirstName} {user.LastName}");
Console.WriteLine($"UserID: {user.UserID}, AuthLevel: {user.AuthLevel}");
Console.WriteLine($"Locked out: {user.LockedOut}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

UserIDInfo user = port.UserInfobyLogin(sessionID, "jdoe");
System.out.println(user.getLoginName() + " — UserID: " + user.getUserID());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.UserInfobyLoginAsync({
  SessionID: sessionId,
  LoginName: 'jdoe',
});
console.log(result.UserInfobyLoginResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

user = client.service.UserInfobyLogin(
    SessionID=session_id,
    LoginName='jdoe',
)
print(f"{user.LoginName} — UserID: {user.UserID}")
```

</TabItem>
</Tabs>

## REST Equivalent

See [Get User by Name](../../rest-api/users/get-by-name.md) — `GET /v2/users/by-name/{loginName}` is the REST path for the same lookup.
