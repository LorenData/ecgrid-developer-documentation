---
title: TPGetMailboxDefault
sidebar_position: 14
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPGetMailboxDefault reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPGetMailboxDefault

Retrieves the trading partner ID currently marked as the default for the specified mailbox.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/get-mailbox-default.md).

## Method Signature

```
ECGridIDInfo TPGetMailboxDefault(string SessionID, int NetworkID, int MailboxID)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxUser or higher authority |
| `NetworkID` | int | Yes | Network identifier containing the mailbox |
| `MailboxID` | int | Yes | Mailbox whose default ID should be returned |

## Response Object — ECGridIDInfo

Returns the full `ECGridIDInfo` record for the default ID, or an empty record if no default is set.

| Field | Type | Description |
|---|---|---|
| `ECGridID` | int | Unique numeric identifier |
| `MailboxID` | int | Owning mailbox ID |
| `NetworkID` | int | Associated network ID |
| `Qualifier` | string | ISA qualifier |
| `ID` | string | ISA ID value |
| `Description` | string | Trading partner label |
| `Status` | Status | Lifecycle status |
| `MailboxDefault` | bool | Always `true` in this response |

```xml
<!-- Example response XML -->
<TPGetMailboxDefaultResult>
  <ECGridID>123456</ECGridID>
  <MailboxID>789</MailboxID>
  <NetworkID>42</NetworkID>
  <Qualifier>ZZ</Qualifier>
  <ID>ACMECORP      </ID>
  <Description>Acme Corporation</Description>
  <Status>Active</Status>
  <MailboxDefault>true</MailboxDefault>
</TPGetMailboxDefaultResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Fetch the default ID for a mailbox
ECGridIDInfo defaultId = await client.TPGetMailboxDefaultAsync(
    sessionID,
    networkID: 42,
    mailboxID: 789);

Console.WriteLine($"Default ID: {defaultId.Qualifier}:{defaultId.ID} ({defaultId.Description})");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

ECGridIDInfo defaultId = port.TPGetMailboxDefault(sessionID, 42, 789);
System.out.println("Default: " + defaultId.getQualifier() + ":" + defaultId.getID());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPGetMailboxDefaultAsync({
  SessionID: sessionId,
  NetworkID: 42,
  MailboxID: 789,
});
console.log('Default ID:', result.TPGetMailboxDefaultResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

default_id = client.service.TPGetMailboxDefault(
    SessionID=session_id,
    NetworkID=42,
    MailboxID=789,
)
print(f"Default: {default_id.Qualifier}:{default_id.ID}")
```

</TabItem>
</Tabs>

## REST Equivalent

See [Get Mailbox Default](../../rest-api/ids/get-mailbox-default.md) — `POST /v2/ids/get-mailbox-default`.
