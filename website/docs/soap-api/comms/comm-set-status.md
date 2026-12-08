---
title: CommSetStatus
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP CommSetStatus reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# CommSetStatus

Sets the lifecycle status of an AS2 (or other) comm channel connection.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/comms/update-config.md).

## Method Signature

```
bool CommSetStatus(string SessionID, int CommID, Status Status)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxAdmin or higher authority |
| `CommID` | int | Yes | Numeric identifier of the comm channel to update |
| `Status` | Status | Yes | New lifecycle status to apply — see [Status](#enums) |

## Response

Returns `true` if the status change was accepted, or `false` if the operation failed (invalid ID, insufficient authority, or disallowed transition).

```xml
<!-- Example response XML -->
<CommSetStatusResult>true</CommSetStatusResult>
```

> 📝 **Status Transitions:** Setting a comm to `Suspended` immediately stops inbound and outbound AS2 traffic on that connection — the partner will receive connection errors until status is restored to `Active`. Setting a comm to `Terminated` is irreversible; the connection record is retained for audit but no new traffic will route to it.

## ENUMs

### Status

| Value | Description |
|---|---|
| `Development` | Comm is being configured and does not carry production traffic |
| `Active` | Comm is live; EDI traffic flows normally |
| `Preproduction` | Comm is staged for production cutover |
| `Suspended` | Comm is temporarily halted |
| `Terminated` | Comm is permanently closed |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Suspend an AS2 connection during a partner-side certificate rotation
bool suspended = await client.CommSetStatusAsync(
    sessionID,
    commID: 2017,
    status: Status.Suspended);

if (suspended)
    Console.WriteLine("Comm 2017 suspended.");

// Restore it after the partner confirms their side is ready
await client.CommSetStatusAsync(sessionID, 2017, Status.Active);
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.commSetStatus(sessionID, 2017, Status.SUSPENDED);
System.out.println("Suspended: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.CommSetStatusAsync({
  SessionID: sessionId,
  CommID: 2017,
  Status: 'Suspended',
});
console.log('Suspended:', result.CommSetStatusResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.CommSetStatus(
    SessionID=session_id,
    CommID=2017,
    Status='Suspended',
)
print('Suspended:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Comm Config](../../rest-api/comms/update-config.md) — `POST /v2/comms/update-config` is the closest REST equivalent. The REST update accepts a `status` field alongside the rest of the comm configuration so a single request can both change the status and edit channel settings.
