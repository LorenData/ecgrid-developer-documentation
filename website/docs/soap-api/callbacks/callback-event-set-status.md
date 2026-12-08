---
title: CallBackEventSetStatus
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP CallBackEventSetStatus reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# CallBackEventSetStatus

Sets the lifecycle status of a callback (webhook) event subscription.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/callbacks/update-callback.md).

## Method Signature

```
bool CallBackEventSetStatus(string SessionID, int CallBackEventID, Status Status)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxAdmin or higher authority |
| `CallBackEventID` | int | Yes | Numeric identifier of the callback event subscription to update |
| `Status` | Status | Yes | New lifecycle status to apply — see [Status](#enums) |

## Response

Returns `true` if the status change was accepted, or `false` if the operation failed (invalid ID, insufficient authority, or disallowed transition).

```xml
<!-- Example response XML -->
<CallBackEventSetStatusResult>true</CallBackEventSetStatusResult>
```

> 📝 **Status Transitions:** Setting a callback to `Suspended` pauses delivery without dropping pending queue items — they will resume when the callback is set back to `Active`. Setting a callback to `Terminated` is irreversible and will purge any pending queue items.

## ENUMs

### Status

| Value | Description |
|---|---|
| `Development` | Callback is being configured and will not fire against production events |
| `Active` | Callback is live; matching events will be delivered |
| `Preproduction` | Callback is staged for production cutover |
| `Suspended` | Callback is temporarily paused; events queue but do not deliver |
| `Terminated` | Callback is permanently closed |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Pause a callback during a scheduled maintenance window
bool paused = await client.CallBackEventSetStatusAsync(
    sessionID,
    callBackEventID: 4218,
    status: Status.Suspended);

if (paused)
    Console.WriteLine("Callback 4218 suspended.");

// Later — resume it
await client.CallBackEventSetStatusAsync(sessionID, 4218, Status.Active);
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.callBackEventSetStatus(sessionID, 4218, Status.SUSPENDED);
System.out.println("Suspended: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.CallBackEventSetStatusAsync({
  SessionID: sessionId,
  CallBackEventID: 4218,
  Status: 'Suspended',
});
console.log('Suspended:', result.CallBackEventSetStatusResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.CallBackEventSetStatus(
    SessionID=session_id,
    CallBackEventID=4218,
    Status='Suspended',
)
print('Suspended:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Callback](../../rest-api/callbacks/update-callback.md) — `POST /v2/callbacks/update` is the closest REST equivalent. The REST update accepts a `status` field alongside other callback properties so a single request can both change the status and edit configuration.
