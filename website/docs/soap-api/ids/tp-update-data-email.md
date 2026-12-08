---
title: TPUpdateDataEMail
sidebar_position: 17
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP TPUpdateDataEMail reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# TPUpdateDataEMail

Updates the data delivery email address and payload configuration for a trading partner ID.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/ids/update-data-email.md).

## Method Signature

```
bool TPUpdateDataEMail(string SessionID, int ECGridID, EMailSystem EMailSystem, string DataEMail, EMailPayload PayloadPosition)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with NetworkAdmin or higher authority |
| `ECGridID` | int | Yes | Trading partner ID to update |
| `EMailSystem` | EMailSystem | Yes | Email transport — `smtp` or `x400` |
| `DataEMail` | string | Yes | Destination email address for EDI payload delivery |
| `PayloadPosition` | EMailPayload | Yes | Where the EDI payload is placed — `Body` or `Attachment` |

## Response

Returns `true` if the data email configuration was updated, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<TPUpdateDataEMailResult>true</TPUpdateDataEMailResult>
```

## ENUMs

### EMailSystem

| Value | Description |
|---|---|
| `smtp` | Standard SMTP email delivery |
| `x400` | X.400 message handling system |

### EMailPayload

| Value | Description |
|---|---|
| `Body` | EDI content placed in the email body |
| `Attachment` | EDI content delivered as a file attachment |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Route EDI data for trading partner 123456 to an SMTP attachment
bool success = await client.TPUpdateDataEMailAsync(
    sessionID,
    ecgridID:        123456,
    eMailSystem:     EMailSystem.smtp,
    dataEMail:       "edi-inbound@acmecorp.com",
    payloadPosition: EMailPayload.Attachment);

Console.WriteLine(success
    ? "Data email updated."
    : "Update failed — check authority level.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean result = port.TPUpdateDataEMail(
    sessionID,
    123456,
    EMailSystem.SMTP,
    "edi-inbound@acmecorp.com",
    EMailPayload.ATTACHMENT);
System.out.println("Updated: " + result);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.TPUpdateDataEMailAsync({
  SessionID: sessionId,
  ECGridID: 123456,
  EMailSystem: 'smtp',
  DataEMail: 'edi-inbound@acmecorp.com',
  PayloadPosition: 'Attachment',
});
console.log('Updated:', result.TPUpdateDataEMailResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

result = client.service.TPUpdateDataEMail(
    SessionID=session_id,
    ECGridID=123456,
    EMailSystem='smtp',
    DataEMail='edi-inbound@acmecorp.com',
    PayloadPosition='Attachment',
)
print('Updated:', result)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Data Email](../../rest-api/ids/update-data-email.md) — `POST /v2/ids/update-data-email`.
