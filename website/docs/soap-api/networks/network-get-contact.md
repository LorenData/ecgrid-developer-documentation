---
title: NetworkGetContact
sidebar_position: 10
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP NetworkGetContact reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# NetworkGetContact

Retrieves the user assigned to a specific contact role on a network.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/networks/get-contact.md).

## Method Signature

```
UserIDInfo NetworkGetContact(string SessionID, int NetworkID, NetworkContactType ContactType)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkUser or higher authority |
| `NetworkID` | int | Yes | Numeric identifier of the network |
| `ContactType` | NetworkContactType | Yes | Which contact role to retrieve (see enum below) |

## NetworkContactType Enum

| Value | Description |
|---|---|
| `Owner` | Primary network owner |
| `Errors` | Error notification contact |
| `Interconnects` | Interconnect / trading partner contact |
| `Notices` | General notices contact |
| `Reports` | Reporting contact |
| `Accounting` | Billing and accounting contact |
| `CustomerService` | Customer service contact |

## Response — UserIDInfo

| Field | Type | Description |
|---|---|---|
| `UserID` | int | Numeric user identifier |
| `LoginName` | string | User's login name |
| `FirstName` | string | First name |
| `LastName` | string | Last name |
| `Company` | string | Company name |
| `EMail` | string | Email address |
| `Phone` | string | Phone number |
| `CellPhone` | string | Mobile phone number |
| `CellCarrier` | CellCarrier | Mobile carrier enum |
| `TimeZoneOffset` | short | Time zone offset from UTC |
| `NetworkID` | int | Associated network identifier |
| `MailboxID` | int | Associated mailbox identifier |
| `AuthLevel` | AuthLevel | User authority level |
| `Created` | dateTime | Account creation timestamp |
| `Modified` | dateTime | Last modification timestamp |
| `LastLogin` | dateTime | Last successful login timestamp |
| `Status` | Status | Account status |
| `LockedOut` | boolean | Whether account is locked |
| `OpenSessions` | short | Number of currently open sessions |

```xml
<!-- Example response XML -->
<NetworkGetContactResult>
  <UserID>4210</UserID>
  <LoginName>jsmith</LoginName>
  <FirstName>Jane</FirstName>
  <LastName>Smith</LastName>
  <EMail>jsmith@example.com</EMail>
  <Phone>+1-555-0100</Phone>
  <NetworkID>500</NetworkID>
  <AuthLevel>NetworkAdmin</AuthLevel>
  <Status>Active</Status>
</NetworkGetContactResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Retrieve the Errors contact for a network
UserIDInfo contact = await client.NetworkGetContactAsync(
    sessionID,
    NetworkID: 500,
    ContactType: NetworkContactType.Errors);

Console.WriteLine($"Errors contact: {contact.FirstName} {contact.LastName} <{contact.EMail}>");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

UserIDInfo contact = port.NetworkGetContact(sessionID, 500, "Errors");
System.out.println("Errors contact: " + contact.getEMail());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.NetworkGetContactAsync({
  SessionID: sessionId,
  NetworkID: 500,
  ContactType: 'Errors',
});
console.log('Errors contact:', result.NetworkGetContactResult.EMail);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

contact = client.service.NetworkGetContact(
    SessionID=session_id,
    NetworkID=500,
    ContactType='Errors',
)
print('Errors contact:', contact.EMail)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Get Contact](../../rest-api/networks/get-contact.md) — `GET /v2/networks/{id}/contacts/{type}` is the REST path for this operation.
