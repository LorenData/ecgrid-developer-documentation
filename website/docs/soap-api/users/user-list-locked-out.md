---
title: UserListLockedOut
sidebar_position: 15
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP UserListLockedOut reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# UserListLockedOut

Returns the list of users currently locked out of ECGridOS for repeated failed authentication attempts.

> ⚠️ **Established API:** No direct REST equivalent exists. The closest REST operation is [List Users](../../rest-api/users/list-users.md), which returns all users and can be filtered by `LockedOut` on the client.

## Method Signature

```
ArrayOfUserIDInfo UserListLockedOut(string SessionID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |

## Response Object — ArrayOfUserIDInfo

An array of [`UserIDInfo`](./user-info.md#response-object--useridinfo) records for every user currently locked out across the scope of the calling session. Each record includes `UserID`, `LoginName`, `FirstName`, `LastName`, `EMail`, `AuthLevel`, `Status`, and `LastLogin` — sufficient for a support agent to identify and contact the affected user.

```xml
<!-- Example response XML -->
<UserListLockedOutResult>
  <UserIDInfo>
    <UserID>5021</UserID>
    <LoginName>jdoe</LoginName>
    <FirstName>Jane</FirstName>
    <LastName>Doe</LastName>
    <EMail>jane.doe@acme.example</EMail>
    <AuthLevel>NetworkUser</AuthLevel>
    <Status>Active</Status>
    <LockedOut>true</LockedOut>
    <LastLogin>2026-12-05T14:22:18</LastLogin>
  </UserIDInfo>
  <UserIDInfo>
    <UserID>5048</UserID>
    <LoginName>bsmith</LoginName>
    <!-- ... -->
  </UserIDInfo>
</UserListLockedOutResult>
```

> 📝 **Support workflow:** This method surfaces accounts that have exceeded the platform's failed-login threshold and are blocked from signing in. It is typically consumed by support staff as the first step in a password-recovery or identity-verification workflow. After contacting the user and verifying identity, clear the lockout by invoking [`UserReset`](./user-reset.md).

## Variants

### UserListLockedOutEx

Returns locked-out users scoped to an explicit network and mailbox, rather than the calling session's default context. Use this when a support user has access to multiple networks and needs to audit a specific one.

```
ArrayOfUserIDInfo UserListLockedOutEx(string SessionID, int NetworkID, int MailboxID)
```

| Additional Parameter | Type | Description |
|---|---|---|
| `NetworkID` | int | Network to query for locked-out users. Pass `0` for all accessible networks. |
| `MailboxID` | int | Mailbox within that network. Pass `0` to return locked-out users across all mailboxes on the network. |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Pull every currently locked-out user across the admin's scope
UserIDInfo[] lockedOut = await client.UserListLockedOutAsync(sessionID);

foreach (var u in lockedOut)
{
    Console.WriteLine($"{u.UserID}  {u.LoginName,-20}  {u.EMail}");
}

// Scope to a specific network with the Ex variant
UserIDInfo[] scoped = await client.UserListLockedOutExAsync(
    sessionID,
    networkID: 1,
    mailboxID: 0);
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

ArrayOfUserIDInfo list = port.UserListLockedOut(sessionID);
for (UserIDInfo u : list.getUserIDInfo()) {
    System.out.println(u.getUserID() + "  " + u.getLoginName());
}
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.UserListLockedOutAsync({
  SessionID: sessionId,
});
for (const u of result.UserListLockedOutResult.UserIDInfo ?? []) {
  console.log(u.UserID, u.LoginName, u.EMail);
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

locked_out = client.service.UserListLockedOut(SessionID=session_id)
for u in locked_out.UserIDInfo or []:
    print(u.UserID, u.LoginName, u.EMail)
```

</TabItem>
</Tabs>

## REST Equivalent

No direct REST equivalent exists. The closest REST operation is [List Users](../../rest-api/users/list-users.md) — fetch the full user list via `GET /v2/users` and filter client-side on the `LockedOut` flag.
