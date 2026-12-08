---
title: MailboxName
sidebar_position: 11
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP MailboxName reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# MailboxName

Updates the display name of a mailbox.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/mailboxes/update-mailbox.md).

## Method Signature

```
bool MailboxName(string SessionID, int MailboxID, string Name)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `MailboxID` | int | Yes | Numeric identifier of the mailbox to rename |
| `Name` | string | Yes | New display name for the mailbox |

## Response

Returns `true` if the mailbox name was successfully updated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<MailboxNameResult>true</MailboxNameResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Rename a mailbox — requires NetworkAdmin authority
bool success = await client.MailboxNameAsync(
    sessionID,
    mailboxId: 100,
    name:      "Acme Corp — Production Mailbox");

if (success)
    Console.WriteLine("Mailbox 100 renamed.");
else
    Console.WriteLine("Failed to rename mailbox — check authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.MailboxName(sessionID, 100, "Acme Corp — Production Mailbox");
System.out.println("Renamed: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.MailboxNameAsync({
  SessionID: sessionId,
  MailboxID: 100,
  Name: 'Acme Corp — Production Mailbox',
});
console.log('Renamed:', result.MailboxNameResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.MailboxName(
    SessionID=session_id,
    MailboxID=100,
    Name='Acme Corp — Production Mailbox',
)
print('Renamed:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Mailbox](../../rest-api/mailboxes/update-mailbox.md) — `POST /v2/mailboxes/update` accepts a `Name` field for the same purpose.
