---
title: MailboxActivate
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP MailboxActivate reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# MailboxActivate

Reactivates a suspended mailbox and resumes EDI traffic.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/mailboxes/update-config.md).

## Method Signature

```
bool MailboxActivate(string SessionID, int MailboxID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `MailboxID` | int | Yes | Numeric identifier of the suspended mailbox to reactivate |

## Response

Returns `true` if the mailbox was successfully reactivated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<MailboxActivateResult>true</MailboxActivateResult>
```

> 📝 **Status Transition:** `MailboxActivate` moves a mailbox from `Suspended` status back to `Active` status. Outbound processing and inbound delivery resume immediately. The operation has no effect on a mailbox that is already `Active`; terminated mailboxes cannot be reactivated through this call.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Reactivate a previously suspended mailbox — requires NetworkAdmin authority
bool success = await client.MailboxActivateAsync(
    sessionID,
    mailboxId: 100);

if (success)
    Console.WriteLine("Mailbox 100 is active again.");
else
    Console.WriteLine("Failed to activate mailbox — check status and authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.MailboxActivate(sessionID, 100);
System.out.println("Activated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.MailboxActivateAsync({
  SessionID: sessionId,
  MailboxID: 100,
});
console.log('Activated:', result.MailboxActivateResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.MailboxActivate(
    SessionID=session_id,
    MailboxID=100,
)
print('Activated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Mailbox Config](../../rest-api/mailboxes/update-config.md) — `POST /v2/mailboxes/update-config` carries the status transition in the REST API.
