---
title: ChangePassword
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ChangePassword reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ChangePassword

Changes the password of the currently-authenticated user account. The new password takes effect immediately.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/auth/change-password.md).

## Method Signature

```
bool ChangePassword(string SessionID, string OldPassword, string NewPassword)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()`. Any authenticated user (`General` or higher) may change their own password |
| `OldPassword` | string | Yes | The current password for the authenticated user — must match exactly |
| `NewPassword` | string | Yes | The replacement password. Must satisfy ECGrid complexity rules (see note below) |

## Response

Returns `true` if the password was changed successfully, or `false` if the old password was incorrect or the new password did not meet complexity requirements.

```xml
<!-- Example response XML -->
<ChangePasswordResult>true</ChangePasswordResult>
```

> 📝 **Password complexity:** The new password must match the pattern `^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$` — at least one lowercase letter, one uppercase letter, one digit, and one non-alphanumeric character. Use [`GeneratePassword`](./generate-password.md) to obtain a conforming random password programmatically. The change is applied immediately — existing active sessions remain valid, but the next `Login()` must use the new password.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Change the current user's password. New password must meet complexity rules.
bool success = await client.ChangePasswordAsync(
    sessionID,
    oldPassword: "OldP@ssw0rd!",
    newPassword: "NewStr0ng#Pass");

if (success)
    Console.WriteLine("Password changed.");
else
    Console.WriteLine("Password change failed — check old password and complexity rules.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.ChangePassword(sessionID, "OldP@ssw0rd!", "NewStr0ng#Pass");
System.out.println("Password changed: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.ChangePasswordAsync({
  SessionID: sessionId,
  OldPassword: 'OldP@ssw0rd!',
  NewPassword: 'NewStr0ng#Pass',
});
console.log('Password changed:', result.ChangePasswordResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.ChangePassword(
    SessionID=session_id,
    OldPassword='OldP@ssw0rd!',
    NewPassword='NewStr0ng#Pass',
)
print('Password changed:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Change Password](../../rest-api/auth/change-password.md) — `POST /v2/auth/change-password` is the REST path for self-service password updates.
