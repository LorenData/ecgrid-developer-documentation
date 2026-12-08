---
title: MailboxSuspend
sidebar_position: 13
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP MailboxSuspend reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# MailboxSuspend

Suspends an active mailbox — halts outbound processing until the mailbox is reactivated.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/mailboxes/update-config.md).

## Method Signature

```
bool MailboxSuspend(string SessionID, int MailboxID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `MailboxID` | int | Yes | Numeric identifier of the active mailbox to suspend |

## Response

Returns `true` if the mailbox was successfully suspended, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<MailboxSuspendResult>true</MailboxSuspendResult>
```

> 📝 **Suspend Behavior:** Suspending a mailbox moves it to `Suspended` status. Outbound delivery is paused and inbound parcels accumulate in the queue until the mailbox is reactivated with [`MailboxActivate`](./mailbox-activate.md). Use suspend for temporary holds — for permanent removal use [`MailboxTerminate`](./mailbox-terminate.md).

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Suspend an active mailbox — requires NetworkAdmin authority
bool success = await client.MailboxSuspendAsync(
    sessionID,
    mailboxId: 100);

if (success)
    Console.WriteLine("Mailbox 100 suspended.");
else
    Console.WriteLine("Failed to suspend mailbox — check status and authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.MailboxSuspend(sessionID, 100);
System.out.println("Suspended: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.MailboxSuspendAsync({
  SessionID: sessionId,
  MailboxID: 100,
});
console.log('Suspended:', result.MailboxSuspendResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.MailboxSuspend(
    SessionID=session_id,
    MailboxID=100,
)
print('Suspended:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Mailbox Config](../../rest-api/mailboxes/update-config.md) — `POST /v2/mailboxes/update-config` carries the status transition in the REST API.
