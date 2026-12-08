---
title: MailboxTerminate
sidebar_position: 14
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP MailboxTerminate reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# MailboxTerminate

Permanently terminates a mailbox and closes it to all future EDI traffic.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/mailboxes/delete-mailbox.md).

## Method Signature

```
bool MailboxTerminate(string SessionID, int MailboxID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `MailboxID` | int | Yes | Numeric identifier of the mailbox to terminate |

## Response

Returns `true` if the mailbox was successfully terminated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<MailboxTerminateResult>true</MailboxTerminateResult>
```

> 📝 **Irreversible:** Termination is permanent. A terminated mailbox cannot be reactivated with [`MailboxActivate`](./mailbox-activate.md) — it must be recreated from scratch. Interconnects, trading partner IDs, and historical parcel data remain in the system for audit purposes but no new traffic will route to the mailbox. Use [`MailboxSuspend`](./mailbox-suspend.md) if you need a temporary hold instead.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Permanently terminate a mailbox — requires NetworkAdmin authority
// WARNING: This is irreversible. Consider MailboxSuspend for temporary holds.
bool success = await client.MailboxTerminateAsync(
    sessionID,
    mailboxId: 100);

if (success)
    Console.WriteLine("Mailbox 100 terminated.");
else
    Console.WriteLine("Failed to terminate mailbox — check authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

// WARNING: This is irreversible.
boolean result = port.MailboxTerminate(sessionID, 100);
System.out.println("Terminated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

// WARNING: This is irreversible.
const [result] = await client.MailboxTerminateAsync({
  SessionID: sessionId,
  MailboxID: 100,
});
console.log('Terminated:', result.MailboxTerminateResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

# WARNING: This is irreversible.
result = client.service.MailboxTerminate(
    SessionID=session_id,
    MailboxID=100,
)
print('Terminated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Delete Mailbox](../../rest-api/mailboxes/delete-mailbox.md) — `POST /v2/mailboxes/delete` is the REST path for permanent removal.
