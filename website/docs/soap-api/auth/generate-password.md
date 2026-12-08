---
title: GeneratePassword
sidebar_position: 11
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP GeneratePassword reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# GeneratePassword

Generates a random password of the requested length that satisfies ECGrid's complexity requirements.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/users/generate-password.md).

## Method Signature

```
string GeneratePassword(string SessionID, short Length)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()`. Any authenticated user (`General` or higher) may call this utility |
| `Length` | short | Yes | Desired password length. Must be long enough to accommodate at least one lowercase, one uppercase, one digit, and one non-alphanumeric character (minimum 8 recommended) |

## Response

Returns a randomly-generated password string that matches the pattern `^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$`.

```xml
<!-- Example response XML -->
<GeneratePasswordResult>K7#tRq9aMx!p</GeneratePasswordResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Generate a 12-character password that meets ECGrid complexity rules
string password = await client.GeneratePasswordAsync(
    sessionID,
    length: 12);

Console.WriteLine($"Generated password: {password}");

// Pair with ChangePassword to rotate credentials programmatically
await client.ChangePasswordAsync(sessionID, oldPassword: currentPwd, newPassword: password);
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

String password = port.GeneratePassword(sessionID, (short) 12);
System.out.println("Generated password: " + password);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.GeneratePasswordAsync({
  SessionID: sessionId,
  Length: 12,
});
console.log('Generated password:', result.GeneratePasswordResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

password = client.service.GeneratePassword(
    SessionID=session_id,
    Length=12,
)
print('Generated password:', password)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Generate Password](../../rest-api/users/generate-password.md) — `POST /v2/users/generate-password` provides the same utility for REST clients.
