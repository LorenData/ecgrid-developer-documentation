---
title: TPMoveMailbox
sidebar_position: 15
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPMoveMailbox reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPMoveMailbox

Moves a trading partner ID to a different mailbox on the same network.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/move-tp.md).

## Method Signature

```
int TPMoveMailbox(string SessionID, int ECGridID, int MailboxID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `ECGridID` | int | Yes | Trading partner ID to move |
| `MailboxID` | int | Yes | Destination mailbox ID (must be on the same network) |

## Response

Returns the `ECGridID` of the moved record on success, or `0` on failure.

```xml
<!-- Example response XML -->
<TPMoveMailboxResult>123456</TPMoveMailboxResult>
```

> 📝 **Same-Network Only:** Both the source and destination mailbox must belong to the same network. To move an ID between networks, terminate and recreate it in the target mailbox.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Move trading partner 123456 to mailbox 790
int movedId = await client.TPMoveMailboxAsync(
    sessionID,
    ecgridID: 123456,
    mailboxID: 790);

Console.WriteLine(movedId > 0
    ? $"Moved ID {movedId} to mailbox 790."
    : "Move failed — verify mailbox is on the same network.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

int movedId = port.TPMoveMailbox(sessionID, 123456, 790);
System.out.println("Moved: " + movedId);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPMoveMailboxAsync({
  SessionID: sessionId,
  ECGridID: 123456,
  MailboxID: 790,
});
console.log('Moved ID:', result.TPMoveMailboxResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

moved_id = client.service.TPMoveMailbox(
    SessionID=session_id,
    ECGridID=123456,
    MailboxID=790,
)
print('Moved ID:', moved_id)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Move TP](../../rest-api/ids/move-tp.md) — `POST /v2/ids/move`.
