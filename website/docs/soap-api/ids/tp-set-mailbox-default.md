---
title: TPSetMailboxDefault
sidebar_position: 16
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPSetMailboxDefault reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPSetMailboxDefault

Sets an ECGrid trading partner ID as the default for its mailbox. The ID must be X12 ISA-compatible.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/update-config.md).

## Method Signature

```
bool TPSetMailboxDefault(string SessionID, int ECGridID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `ECGridID` | int | Yes | Trading partner ID to promote to default for its mailbox |

## Response

Returns `true` if the ID was set as the mailbox default, or `false` if the operation failed (e.g., the ID is not X12 ISA-compatible).

```xml
<!-- Example response XML -->
<TPSetMailboxDefaultResult>true</TPSetMailboxDefaultResult>
```

> 📝 **Default Rotation:** Each mailbox has exactly one default ID. Setting a new default automatically clears the flag on the previous default ID.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Promote trading partner 123456 to mailbox default
bool success = await client.TPSetMailboxDefaultAsync(
    sessionID,
    ecgridID: 123456);

Console.WriteLine(success
    ? "ID 123456 is now the mailbox default."
    : "Operation failed — ID must be X12 ISA-compatible.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.TPSetMailboxDefault(sessionID, 123456);
System.out.println("Set default: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPSetMailboxDefaultAsync({
  SessionID: sessionId,
  ECGridID: 123456,
});
console.log('Set default:', result.TPSetMailboxDefaultResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.TPSetMailboxDefault(
    SessionID=session_id,
    ECGridID=123456,
)
print('Set default:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Config](../../rest-api/ids/update-config.md) — set the `MailboxDefault` flag via `POST /v2/ids/update-config`.
