---
title: TPTerminate
sidebar_position: 12
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPTerminate reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPTerminate

Permanently terminates an ECGrid trading partner ID and closes it to all future EDI traffic.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/delete-id.md).

## Method Signature

```
bool TPTerminate(string SessionID, int ECGridID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `ECGridID` | int | Yes | Numeric identifier of the trading partner ID to terminate |

## Response

Returns `true` if the ID was successfully terminated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<TPTerminateResult>true</TPTerminateResult>
```

> 📝 **Irreversible:** Termination is permanent. A terminated ID cannot be reactivated with [`TPActivate`](./tp-activate.md) — it must be recreated with [`TPAdd`](./tp-add.md). Historical interchange and parcel data referencing the ID remain in the system for audit purposes but no new traffic will route to it. Use [`TPSuspend`](./tp-suspend.md) if you need a reversible hold instead.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Permanently terminate a trading partner ID — requires NetworkAdmin authority
// WARNING: This is irreversible. Consider TPSuspend for temporary holds.
bool success = await client.TPTerminateAsync(
    sessionID,
    ecgridID: 123456);

Console.WriteLine(success
    ? "Trading partner 123456 terminated."
    : "Termination failed — check authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

// WARNING: This is irreversible.
boolean result = port.TPTerminate(sessionID, 123456);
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
const [result] = await client.TPTerminateAsync({
  SessionID: sessionId,
  ECGridID: 123456,
});
console.log('Terminated:', result.TPTerminateResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

# WARNING: This is irreversible.
result = client.service.TPTerminate(
    SessionID=session_id,
    ECGridID=123456,
)
print('Terminated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Delete ID](../../rest-api/ids/delete-id.md) — `POST /v2/ids/delete` is the REST path for permanent removal.
