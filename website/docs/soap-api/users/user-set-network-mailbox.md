---
title: UserSetNetworkMailbox
sidebar_position: 14
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP UserSetNetworkMailbox reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# UserSetNetworkMailbox

Changes a user's default network and mailbox context, controlling which resources the user sees on subsequent logins.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/users/set-network-mailbox.md).

## Method Signature

```
bool UserSetNetworkMailbox(string SessionID, int UserID, int NetworkID, int MailboxID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `UserID` | int | Yes | Numeric identifier of the user whose context is being changed |
| `NetworkID` | int | Yes | New default network for the user |
| `MailboxID` | int | Yes | New default mailbox within that network. Pass `0` to leave the mailbox unscoped. |

## Response

Returns `true` if the user's default context was updated, or `false` if the operation failed (for example, if the user lacks membership in the target network).

```xml
<!-- Example response XML -->
<UserSetNetworkMailboxResult>true</UserSetNetworkMailboxResult>
```

> 📝 **Session scope:** This change affects the user's default context for **future** sessions. Currently active sessions for this user continue to operate under the previous `NetworkID` / `MailboxID` until the user logs out and back in. Pair with [`UserReset`](./user-reset.md) to force-close existing sessions if the context change needs to take effect immediately.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Move a user to a different default mailbox on the same network
bool success = await client.UserSetNetworkMailboxAsync(
    sessionID,
    userID:    5021,
    networkID: 1,
    mailboxID: 205);

if (!success)
    Console.WriteLine("Failed — verify the user has access to the target mailbox.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.UserSetNetworkMailbox(sessionID, 5021, 1, 205);
System.out.println("Updated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.UserSetNetworkMailboxAsync({
  SessionID: sessionId,
  UserID: 5021,
  NetworkID: 1,
  MailboxID: 205,
});
console.log('Updated:', result.UserSetNetworkMailboxResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.UserSetNetworkMailbox(
    SessionID=session_id,
    UserID=5021,
    NetworkID=1,
    MailboxID=205,
)
print('Updated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Set Network / Mailbox](../../rest-api/users/set-network-mailbox.md) — `POST /v2/users/set-network-mailbox` is the REST path for the same operation.
