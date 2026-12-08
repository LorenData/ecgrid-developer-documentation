---
title: UserActivate
sidebar_position: 11
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP UserActivate reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# UserActivate

Reactivates a previously suspended user account, restoring the user's ability to authenticate and access ECGridOS.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/users/update-user.md).

## Method Signature

```
bool UserActivate(string SessionID, int UserID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `UserID` | int | Yes | Numeric identifier of the user to activate |

## Response

Returns `true` if the user was successfully activated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<UserActivateResult>true</UserActivateResult>
```

> 📝 **Pair with UserSuspend:** `UserActivate` is the inverse of [`UserSuspend`](./user-suspend.md). Use it to restore access for an account that was temporarily held — for example, during an audit or after a prolonged leave. Terminated users (status `Terminated`) cannot be activated; they must be recreated with [`UserAdd`](./user-add.md).

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Reactivate a suspended user account — requires NetworkAdmin authority
bool success = await client.UserActivateAsync(
    sessionID,
    userID: 5021);

if (success)
    Console.WriteLine("User 5021 reactivated.");
else
    Console.WriteLine("Failed to activate user — check status and authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.UserActivate(sessionID, 5021);
System.out.println("Activated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.UserActivateAsync({
  SessionID: sessionId,
  UserID: 5021,
});
console.log('Activated:', result.UserActivateResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.UserActivate(
    SessionID=session_id,
    UserID=5021,
)
print('Activated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update User](../../rest-api/users/update-user.md) — set the user's `Status` field to `Active` via `POST /v2/users/update` to achieve the same effect in REST.
