---
title: MailboxUse
sidebar_position: 15
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP MailboxUse reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# MailboxUse

Sets the mailbox UseType to designate whether the mailbox handles test traffic, production traffic, or both.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/mailboxes/update-config.md).

## Method Signature

```
bool MailboxUse(string SessionID, int MailboxID, string UseType)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `MailboxID` | int | Yes | Numeric identifier of the mailbox to configure |
| `UseType` | string | Yes | Traffic designation — one of the `UseType` enum values (see below) |

## Response

Returns `true` if the UseType was successfully updated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<MailboxUseResult>true</MailboxUseResult>
```

## ENUMs

### UseType

| Value | Description |
|---|---|
| `Undefined` | No traffic designation has been set |
| `Test` | Mailbox handles only test (non-production) traffic |
| `Production` | Mailbox handles only production traffic |
| `TestAndProduction` | Mailbox handles both test and production traffic |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Flip a mailbox from Test to Production — requires NetworkAdmin authority
bool success = await client.MailboxUseAsync(
    sessionID,
    mailboxId: 100,
    useType:   "Production");

if (success)
    Console.WriteLine("Mailbox 100 is now Production.");
else
    Console.WriteLine("Failed to update UseType — check authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.MailboxUse(sessionID, 100, "Production");
System.out.println("UseType set: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.MailboxUseAsync({
  SessionID: sessionId,
  MailboxID: 100,
  UseType: 'Production',
});
console.log('UseType set:', result.MailboxUseResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.MailboxUse(
    SessionID=session_id,
    MailboxID=100,
    UseType='Production',
)
print('UseType set:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Mailbox Config](../../rest-api/mailboxes/update-config.md) — `POST /v2/mailboxes/update-config` carries the UseType field in the REST API.
