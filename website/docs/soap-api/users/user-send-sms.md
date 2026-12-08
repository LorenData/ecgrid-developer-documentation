---
title: UserSendSMS
sidebar_position: 13
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP UserSendSMS reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# UserSendSMS

Sends an SMS text message to a user's mobile number using the carrier's email-to-SMS gateway recorded on the user profile.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/users/send-sms.md).

## Method Signature

```
bool UserSendSMS(string SessionID, int UserID, string Text)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `UserID` | int | Yes | Numeric identifier of the user to notify |
| `Text` | string | Yes | Message body. Keep under 140 characters to avoid carrier fragmentation. |

## Response

Returns `true` if the message was accepted for delivery by the carrier gateway, or `false` if the user has no `CellPhone` / `CellCarrier` configured or the send attempt failed.

```xml
<!-- Example response XML -->
<UserSendSMSResult>true</UserSendSMSResult>
```

> 📝 **Carrier gateway dependency:** SMS delivery is performed by relaying to the carrier's SMTP-to-SMS gateway using the `CellPhone` and `CellCarrier` fields on the user's [`UserIDInfo`](./user-info.md) record. If either is blank or the carrier is set to `Undefined`, the method returns `false`. Delivery success depends on the carrier's gateway and is not guaranteed by the ECGridOS platform. Use this feature for low-urgency notifications only.

## ENUMs

### CellCarrier

The user's `CellCarrier` field must be set to one of the values below before `UserSendSMS` can route a message. Update the user record via [`UserUpdate`](./user-update.md) to set it.

| Value | Description |
|---|---|
| `NoChange` | Sentinel value for update calls — not valid for sending |
| `Undefined` | No carrier set; SMS cannot be routed |
| `ATTCingular` | AT&T / Cingular |
| `Verizon` | Verizon Wireless |
| `TMobile` | T-Mobile |
| `SprintPCS` | Sprint PCS |
| `Nextel` | Nextel |
| `Alltel` | Alltel |
| `VirginMobile` | Virgin Mobile |
| `ATTPreCingular` | Legacy AT&T (pre-Cingular merger) |
| `ATT` | AT&T |
| `BoostMobile` | Boost Mobile |
| `USCellular` | U.S. Cellular |
| `MetroPCS` | MetroPCS |
| `Powertel` | Powertel |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Notify an on-call admin that a callback queue has stalled
bool sent = await client.UserSendSMSAsync(
    sessionID,
    userID: 5021,
    text:   "ECGrid alert: callback queue 42 stalled — investigate.");

if (!sent)
    Console.WriteLine("SMS not sent — verify user has CellPhone and CellCarrier set.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean sent = port.UserSendSMS(
    sessionID,
    5021,
    "ECGrid alert: callback queue 42 stalled — investigate.");
System.out.println("Sent: " + sent);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.UserSendSMSAsync({
  SessionID: sessionId,
  UserID: 5021,
  Text: 'ECGrid alert: callback queue 42 stalled — investigate.',
});
console.log('Sent:', result.UserSendSMSResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

sent = client.service.UserSendSMS(
    SessionID=session_id,
    UserID=5021,
    Text='ECGrid alert: callback queue 42 stalled — investigate.',
)
print('Sent:', sent)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Send SMS](../../rest-api/users/send-sms.md) — `POST /v2/users/send-sms` is the REST path for the same operation.
