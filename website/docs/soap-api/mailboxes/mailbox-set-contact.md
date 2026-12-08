---
title: MailboxSetContact
sidebar_position: 12
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP MailboxSetContact reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# MailboxSetContact

Assigns a user to a specific contact role (Owner, Errors, Interconnects, Notices, Reports, Accounting, or CustomerService) for a mailbox.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/mailboxes/update-config.md).

## Method Signature

```
bool MailboxSetContact(string SessionID, int MailboxID, int UserID, string ContactType)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `MailboxID` | int | Yes | Numeric identifier of the mailbox to configure |
| `UserID` | int | Yes | Numeric identifier of the user to assign to the contact role |
| `ContactType` | string | Yes | Contact role to assign — one of the `NetworkContactType` enum values (see below) |

## Response

Returns `true` if the contact assignment was successfully saved, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<MailboxSetContactResult>true</MailboxSetContactResult>
```

## ENUMs

### NetworkContactType

| Value | Description |
|---|---|
| `Owner` | Primary owner of the mailbox |
| `Errors` | Recipient of error notifications |
| `Interconnects` | Point of contact for interconnect/partner setup |
| `Notices` | Recipient of general service notices |
| `Reports` | Recipient of scheduled reports |
| `Accounting` | Billing and accounting contact |
| `CustomerService` | Customer service point of contact |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Assign user 42 as the Errors contact for mailbox 100 — requires NetworkAdmin authority
bool success = await client.MailboxSetContactAsync(
    sessionID,
    mailboxId:   100,
    userId:      42,
    contactType: "Errors");

if (success)
    Console.WriteLine("Errors contact set for mailbox 100.");
else
    Console.WriteLine("Failed to set contact — check user and mailbox IDs.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.MailboxSetContact(sessionID, 100, 42, "Errors");
System.out.println("Contact set: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.MailboxSetContactAsync({
  SessionID: sessionId,
  MailboxID: 100,
  UserID: 42,
  ContactType: 'Errors',
});
console.log('Contact set:', result.MailboxSetContactResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.MailboxSetContact(
    SessionID=session_id,
    MailboxID=100,
    UserID=42,
    ContactType='Errors',
)
print('Contact set:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Mailbox Config](../../rest-api/mailboxes/update-config.md) — `POST /v2/mailboxes/update-config` carries contact assignments in the REST API.
